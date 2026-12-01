# How to train your own agent

Step-by-step guide to train Bot B (reinforcement learning), tune
Bot A and compare the two. Each bot has its own document: [Bot A](bot-a.md),
[Bot B](bot-b.md) and [Bot C](bot-c.md). The common reference is in
[bot-information.md](informacion.md).

## Contents

1. [What you are going to do](#what-you-are-going-to-do)
2. [Setup (one time only)](#setup-one-time-only)
3. [Step 1: quick test](#step-1-quick-test-5-minutes)
4. [Step 2: tune Bot A (optional)](#step-2-tune-bot-a-optional-1-3-hours)
5. [Step 3: train Bot B](#step-3-train-bot-b-9-10-hours)
6. [Step 4: compare A against B](#step-4-compare-a-against-b)
7. [Step 5: use Bot B in the game](#step-5-use-bot-b-in-the-game)
8. [How to follow the training](#how-to-follow-the-training)
9. [If something goes wrong](#if-something-goes-wrong)
10. [Customizing the training](#customizing-the-training)
11. [How it works inside](#how-it-works-inside)

## What you are going to do

```
Bot A (rules)  ──flies──►  data  ──imitation──►  neural network  ──PPO──►  trained Bot B  ──ONNX──►  game
                                   (+ DAgger)                     (curriculum)
```

1. **Bot A** controls thousands of situations and the network learns to imitate it
   (*behaviour cloning*). Then the network flies and Bot A corrects its mistakes
   (*DAgger*).
2. With **PPO** the network improves on its own, driven by reward, starting with light
   traffic at LEMD, LEMG and EDDM and ending with full traffic at **all the
   airports** that work without a browser, with variable wind and
   emergencies (squawk 7700, see [emergencias.md](../guia-jugador/emergencias.md)).
3. The model is exported to **ONNX** and you play with it in the browser by typing
   `bot b`.

The safety shield is active throughout the training: the network can never
choose an action that breaks a known safety or separation rule.

## Setup (one time only)

Everything is run from the project's `bots/python` folder, in a terminal
(PowerShell or Git Bash).

### 1. JavaScript dependencies

In the project root:

```sh
npm install --ignore-scripts
```

If `package-lock.json` changes, restore it with `git checkout -- package-lock.json`.

### 2. Python environment

The virtual environment `bots/python/.venv` is already created, with PyTorch 2.11 + CUDA
12.8 (needed for the RTX 5050), NumPy, Gymnasium and ONNX Runtime. To
recreate it on another machine:

```sh
cd bots/python
python -m venv .venv
.venv\Scripts\python -m pip install --upgrade pip
.venv\Scripts\python -m pip install torch --index-url https://download.pytorch.org/whl/cu128
.venv\Scripts\python -m pip install numpy gymnasium onnxruntime
```

Check that the GPU is visible:

```sh
.venv\Scripts\python -c "import torch; print(torch.cuda.is_available(), torch.cuda.get_device_name(0))"
```

It must print `True NVIDIA GeForce RTX 5050 Laptop GPU`.

> **Windows Smart App Control.** It is enabled on this machine. The first time it
> blocked a PyTorch DLL and then allowed it. If it happens again
> (`Una directiva de Control de aplicaciones bloqueó este archivo`), repeat the
> check command a few minutes later. If it keeps blocking, the
> recommended alternative is to train inside WSL2 (Ubuntu), which also
> uses the GPU. The `onnx` package is blocked, but it is not needed.

## Step 1: quick test (5 minutes)

Check that the whole chain works before launching anything long:

```sh
cd bots/python
.venv\Scripts\python -m openscope_bots.train --quick
```

It must finish with `done.` and leave the files in `bots/runs/quick-check/`.
The quick test uses LEMD and LEMG with 10 % emergencies.

## Step 1 bis: check all airports (10-15 minutes)

By default the training uses **all** airports (`"airports": "all"`).
The list comes from a prior check: Bot A flies 20 minutes at each
airport in the game and the ones that work and have traffic are kept.

```sh
node tools/sim/check-airports.js --write
```

- It writes `bots/configs/airports.json` (valid airports and those that failed,
  with the error). It is already generated: 58 airports, none failed.
- Repeat it if you add or change airports.
- Options: `--minutes 20`, `--seed 1`, `--emergencies 0.05`, `--jobs 7`,
  `--airports lemd,eddm`, `--include-disabled`.

## Step 2: tune Bot A (optional, 1-3 hours)

Use CMA-ES to search for the Bot A parameters that work best at LEMD and EDDM.
It does not affect Bot B: imitation always uses the default parameters.

```sh
.venv\Scripts\python -m openscope_bots.tune_bot_a --airports lemd lemg eddm --seeds 1 2 --minutes 45 --generations 30 --workers 8
```

`--airports all` uses all the checked airports (much slower: better
with `--seeds 1` and `--minutes 30`), and `--emergencies 0.05` also tunes the
emergency handling.

- Result: `bots/params/botA_tuned.json`, with the log in `botA_tuned.csv`.
- Each generation evaluates about 14 candidates × 4 episodes. With 8 processes
  it takes 2 to 4 minutes.
- You can stop at any time (Ctrl+C): the best result is already saved.

To watch Bot A with those parameters:

```sh
node tools/sim/run-bot.js --bot A --airport lemd --params bots/params/botA_tuned.json
```

## Step 3: train Bot B (9-10 hours)

```sh
.venv\Scripts\python -m openscope_bots.train --config ../configs/default.json
```

Or, from the project root in PowerShell, with the launcher that also prevents the machine from
sleeping, saves the log to `bots/runs/botB/entrenamiento-<date>.log` and, when finished, evaluates and
exports the best model to ONNX:

```powershell
.\bots\entrenar-botB.ps1             # everything, from imitation
.\bots\entrenar-botB.ps1 -Resume     # continue PPO
.\bots\entrenar-botB.ps1 -SkipCheck -MaxUpdates 100   # PPO test even if the gate is not passed
```

What happens, in order:

| Phase | What it does | Approximate time |
|---|---|---|
| Collection | Bot A flies 40,000 decisions at all airports | 20-30 min |
| Imitation | 10 epochs of cloning | 2-4 min |
| DAgger | 3 rounds of 10,000 decisions: the network flies and Bot A corrects | 30-40 min |
| PPO stage 1 | 100 updates, light traffic at LEMD, LEMG and EDDM, 2-5 % emergencies | ~45 min |
| PPO stage 2 | 300 updates, all airports, medium traffic, some wind, 3-10 % emergencies | ~2.5 h |
| PPO stage 3 | 600 updates, all airports, full traffic, variable wind, 1-8 % emergencies | ~5 h |

In total, **about 9-10 hours** (two nights with `--resume`). Measured before
extending to all airports: about 36 decisions per second with 8
simulators and about 30 s per update; the large airports (KJFK,
KATL, EGLL…) are somewhat slower.

> **Retraining is required (encoding version 8, 2026-11-26).** The network now sees the STCA, TCAS (TA/RA and
> the direction of the RA), MSAW and APW alerts of each aircraft, the nearest thunderstorm and the global
> weather (gusts, visibility, ceiling, LVP, dynamic mode, number of thunderstorms). A v7 model
> no longer loads in the game nor continues with `--resume`: it starts from imitation. The v7 models are
> in `bots/runs/botB/v7_anterior/`. PPO stages 2 and 3 fly with dynamic weather in 25 %
> and 50 % of the episodes (`dynamic_weather_probability` in `bots/configs/default.json`); the safety
> nets are always active, as in the game.

Everything is saved in `bots/runs/botB/`:

| File | Content |
|---|---|
| `config.json` | the configuration used |
| `imitation_dataset.npz` | Bot A's data (reused if you repeat) |
| `bc.pt`, `dagger_N.pt`, `imitation.pt` | the network after each imitation phase |
| `ppo_checkpoint.pt` | the latest PPO state (saved every 10 updates) |
| `best.pt` | **the best model according to the evaluation** (every 25 updates) |
| `ppo_log.csv` | one row per update |

### Learning from audited games too

Games exported with the audit panel (`audit` → **Export**) can be added to
imitation. Save the `.jsonl` files in `bots/audits/` and run:

```sh
.venv\Scripts\python -m openscope_bots.audit_data ../audits
.venv\Scripts\python -m openscope_bots.train --config ../configs/default.json --audit ../audits
```

Each aircraft at each step counts according to what happened to it afterwards: in full if everything went well, half
with a procedure violation, 0.1 if it lost separation and nothing if there was a safety
problem or it was lost. Files recorded with another version of the encoding are ignored.

### Stopping and continuing

You can stop with Ctrl+C whenever you like. To continue from the last
saved point:

```sh
.venv\Scripts\python -m openscope_bots.train --config ../configs/default.json --stage ppo --resume
```

This way you can train one night and continue the next.

## Step 4: compare A against B

Both fly exactly the same episodes (same seeds, airports and
wind):

```sh
.venv\Scripts\python -m openscope_bots.evaluate --model ../runs/botB/best.pt --bot-a-params ../params/botA_tuned.json --airports lemd lemg eddm --seeds 101 102 103 --minutes 60 --emergencies 0.05
```

`--airports all` compares at all the checked airports. The final table
includes the emergencies landed in time by each bot.

It prints a table and saves it in `bots/runs/evaluation/` (Markdown and JSON). The comparison is
in priority order: safety, then separation, then
procedure and finally efficiency (landings, takeoffs, go-arounds,
commands).

To see a single Bot B episode in detail:

```sh
.venv\Scripts\python -m openscope_bots.run --bot B --model ../runs/botB/best.pt --airport eddm --seed 7
```

## Step 5: use Bot B in the game

1. Export the model:

   ```sh
   .venv\Scripts\python -m openscope_bots.export_onnx --model ../runs/botB/best.pt
   ```

   It writes `assets/bots/botB.onnx` and `assets/bots/botB.json`, and checks that
   ONNX gives the same results as PyTorch.
2. Rebuild the game from the project root: `npx gulp build`.
3. Open the game, choose LEMD or EDDM and type in the command bar:

   ```
   bot b
   ```

   The game downloads ONNX Runtime Web from cdn.jsdelivr.net the first time, so
   it needs internet. `bot off` gives you control back.

## How to follow the training

`bots/runs/botB/ppo_log.csv` can be opened with Excel. Important columns:

| Column | What it indicates | What to expect |
|---|---|---|
| `episode_return` | total reward per episode | rises over time |
| `landings` | landings per episode | rises |
| `tier0` | safety violations per episode | falls towards 0 |
| `tier1` | losses of separation per episode | falls |
| `entropy` | how much the network explores | falls gradually; if it drops to almost 0 very early, the network has got "stuck" |
| `clip_fraction` | size of the changes in each update | normally 0.05-0.3 |

On the console you will also see `evaluation at update N: cost X` every 25
updates. The lower, the better; `best.pt` keeps the best.

## If something goes wrong

| Symptom | Probable cause | Solution |
|---|---|---|
| `torch.cuda.is_available()` is `False` | PyTorch was installed without CUDA | reinstall with the `cu128` index (setup, step 2) |
| `Una directiva de Control de aplicaciones bloqueó...` | Windows Smart App Control | see the note in the setup |
| `simulator process exited` | `npm install` is missing or Node is not on the PATH | `npm install --ignore-scripts` in the root |
| It is very slow | few simulators in parallel | raise `envs` in the configuration (maximum ~12 with 16 threads) |
| `CUDA out of memory` | network or batches too large | lower `model.width` to 96 or raise `ppo.minibatches` to 8 |
| `episode_return` does not rise | reward or curriculum poorly tuned | try `ppo.entropy` 0.02, or more updates in stage 1 |
| The game says `trained with a different version` | the bots' code changed after training | export again; if the encoding changed, retrain |

## Customizing the training

Copy `bots/configs/default.json` under another name, change it and pass it with
`--config`. The sections are:

- `name`: folder inside `bots/runs/`.
- `envs`: parallel simulators.
- `env`: type of episodes (`airports` as a list or `"all"`, `traffic_scale` and
  `emergency_rate` as `[minimum, maximum]`, `episode_minutes`,
  `decision_seconds`, `random_wind_probability`, `max_wind_kt`,
  `reward_weights`).
- `model`: size of the network (`width`, `heads`, `layers`).
- `imitation`: amount of Bot A data, epochs and DAgger rounds.
- `ppo`: PPO hyperparameters.
- `curriculum`: stages in order, each with its number of updates and the
  changes over `env`.
- `evaluation`: episodes used to choose `best.pt` (`airports`, `seeds`,
  `minutes`, `emergency_rate`). By default LEMD, LEMG, EDDM, EGLL, KJFK and RJTT
  with 5 % emergencies.

### Reward weights

In `env.reward_weights` you can change any of these values:

| Weight | Default | When it applies |
|---|---|---|
| `tier0` | -10 | each safety violation |
| `tier1` | -3 | each loss of separation |
| `tier2` | -0.5 | each procedure violation |
| `goAround` | -1 | each go-around |
| `arrival` / `departure` | +1 | each landing / departure handed over |
| `aircraftCollision` | -10 | collision between aircraft |
| `airspaceBust` | -5 | arrival that leaves the airspace |
| `notClearedOnRoute` | -1 | departure that leaves without a route |
| `localizerAboveGlideslope` | -0.3 | intercept above the glideslope |
| `emergencyLanding` | +3 | emergency landed before its deadline |
| `emergencyMissed` | -6 | an emergency's deadline missed (instead of counting as tier 1) |
| `emergencyTime` | -0.002 | per second and emergency in the air (landing it earlier is always better) |
| `timePenalty` | -0.0005 | per second and aircraft under control (encourages resolving quickly) |
| `commandPenalty` | -0.002 | per command (encourages not overloading the frequency) |

### Training for another airport

Any airport in `assets/airports/airportLoadList.json` works. Put its ICAO
code in lowercase in `env.airports` and in `evaluation.airports`, or
`"all"` for all the checked ones. A network trained at several airports
generalizes better than one trained at a single airport: that is why the default configuration
uses all of them.

## How it works inside

- **Observation.** Up to 48 aircraft, sorted with those in an emergency
  first, then the controllable ones and then by distance, each with 53
  features: flight type, phase, position, altitude, heading, speed,
  clearances, wake category, minimum altitude, position relative to its
  runway, next fix, runway occupancy, distance to the airspace boundary,
  emergency (yes/no, time remaining, returning departure)… 6 global
  features are added: wind, traffic, time and number of emergencies. Code: `src/assets/scripts/client/bot/rl/featureEncoder.js`.
- **Actions.** One per aircraft and decision (every 10 s), among 64: nothing, 14 heading
  changes, 23 altitudes, 17 speeds, direct to the next fix, follow the
  procedure, ILS, parallel runway, hold, leave hold, go-around,
  taxi and takeoff. Code: `src/assets/scripts/client/bot/actionSpace.js`.
- **Safety shield.** It removes unsafe actions (taking off with the runway
  occupied or without wake separation, descending below the minimum altitude…) and imposes
  go-arounds or approach breaks when two aircraft come together on final.
  Code: `src/assets/scripts/client/bot/safetyShield.js`.
- **Network.** A 3-layer *transformer* in which each aircraft "attends" to the others,
  with one head that scores each aircraft's actions and another that estimates the
  value. It has about 480,000 parameters. Code: `bots/python/openscope_bots/model.py`.
- **PPO.** Joint policy factorized per aircraft: the probability of a
  decision is the product of those of each aircraft. It uses GAE (γ 0.99, λ 0.95) and
  *clipping* 0.2. Code: `bots/python/openscope_bots/ppo.py`.
