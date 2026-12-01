# Bot information

Reference for the openScope air traffic controller bot system: what they are, how they
are enabled, how they work and what state they are in. To train your own agent,
see the guide [bot-training.md](entrenamiento.md).

## Contents

1. [What it is](#what-it-is)
2. [Status](#status)
3. [How to enable the bots](#how-to-enable-the-bots)
4. [Architecture](#architecture)
5. [The bots](#the-bots)
6. [Safety shield](#safety-shield)
7. [Actions](#actions)
8. [The observation](#the-observation-what-a-bot-sees)
9. [Rules, priorities and scoring](#rules-priorities-and-scoring)
10. [Use from programs (Python and JavaScript)](#use-from-programs)
11. [File map](#file-map)
12. [Known limitations](#known-limitations)

## What it is

Three programs that act as air traffic controllers and manage **all** the traffic of
an airport:

- **Arrivals:** sequencing, holds, vectors and ILS.
- **Departures:** clearance, taxi, takeoff and departure.
- **Conflicts** among all of them.
- **Emergencies** (squawk 7700): priority, direct vectors and a clear runway.
  See [emergencias.md](../guia-jugador/emergencias.md).

| | [Bot A](bot-a.md) | [Bot B](bot-b.md) | [Bot C](bot-c.md) |
|---|---|---|---|
| Approach | Expert rules + metaheuristic optimization | Reinforcement learning (PPO) | Specialist agents with independent supervisors |
| How it decides | Plans sequences and resolves conflicts with algorithms | Neural network trained on millions of decisions | One responsible agent per aircraft; for now using Bot A's planning |
| Where it runs | JavaScript: browser and simulator | Trains in Python/PyTorch; plays in the browser with ONNX | JavaScript: browser and simulator |
| Explainable | Yes: every command carries its reason | Not directly | Yes: every command is audited and judged |
| Needs training | No; its parameters can be tuned with CMA-ES | Yes: about 9-10 hours on the GPU | No, for now |

All three are subject to the same rules (ICAO, EASA/RECAT-EU, FAA) and to the same
**safety shield**. They can only give the commands a human controller would give,
with the same syntax and through the same path.

Reference airports: **LEMD** (Madrid-Barajas), **LEMG** (Málaga) and
**EDDM** (Munich). They work at any airport: `tools/sim/check-airports.js`
tests them all and writes the list used by training
(`bots/configs/airports.json`).

## Status

| Phase | Content | Status |
|---|---|---|
| 1 | Browserless simulator, Bot API, bridge to Python | ✅ |
| 2 | Advanced realism, Rulebook and metrics | ✅ |
| 3 | Bot A: AMAN/DMAN, vectors, holds, conflicts | ✅ |
| 4 | Bot A tuning with CMA-ES | ✅ implemented; running it is optional |
| 5 | Gymnasium environment, Bot A imitation and DAgger | ✅ |
| 6 | PPO with curriculum, shield and A versus B comparison | ✅ implemented; **still needs training** |
| 7 | Bots in the browser game (`bot a`, `bot b`, `bot c`, `bot off`) | ✅ (`bot b` needs a trained model) |

## How to enable the bots

### In the browser game

Type in the command bar (the same one where you give clearances):

| Command | Effect |
|---|---|
| `bot a` | Bot A takes control of all the traffic |
| `bot b` | Bot B takes control (loads `assets/bots/botB.onnx`) |
| `bot c` | Bot C takes control, with its supervisors (see [bot-c.md](bot-c.md)) |
| `bot off` | You take control back |

- The bot's commands appear in the log as `[bot A] IBE1234 fh r 270 - ...`,
  with the pilot's reply.
- Only one bot is active at a time. You can switch from one to another without turning it off.
- The bot decides every 5 s of game time, so it works at any
  speed-up (`tw 2`, `tw 5`…).
- For Bot B you first need to export a trained model
  ([bot-training.md](entrenamiento.md), step 5) and an internet connection the first
  time, to download ONNX Runtime Web.

### Audit panel

Open **`http://localhost:3003/bot-audit`** in another tab (or type `audit` in the game's command
bar, which opens it). The page receives the data of the game open in another tab
of the same site, without going through the server, and updates every second. It records the whole
game, whether you, Bot A or Bot B are playing:

| Tab | What it shows |
|---|---|
| Aeronaves (Aircraft) | all live traffic: type and wake, phase, altitude and cleared altitude, IAS/GS and cleared, heading, distance, next point (and distance), runway, route, minimum altitude (MVA or sector floor) and status (uncontrolled, approach cleared, holding, violations in the last minute, below minimums) |
| Decisiones (Decisions) | each command (from the player or a bot), its reason and its consequence after 3 minutes: ok, landed, departed, procedure, separation, safety or lost, with the state before and after |
| Puntuación (Score) | each score change with the time, the rule, the aircraft and the detail, and the total by reason |
| Spawns | each aircraft created, those deferred by the safety check and the reason |
| Resumen (Summary) | score, landings, takeoffs, movements per hour, go-arounds, violations by rule |

**Export** downloads everything to a `.jsonl` file (generated by the game tab). That file can also be used to train
Bot B: at each step it stores what Bot B sees and Bot A's action (the real one if Bot A was in control;
otherwise that of a "shadow" Bot A that decides without acting), with the consequence for each aircraft.
Save it in `bots/audits/` and train with `--audit ../audits` (see [bot-training.md](entrenamiento.md)).

### Spawn safety check

Before creating an aircraft in flight, the game checks that it is more than 8 NM away (radar minimum
of 3 NM + 5 NM margin) or more than 2000 ft apart (1000 ft + 1000 ft) from any other aircraft in
flight, and that it does not end up below the sector floor or the minimum vectoring altitude (if
it would, it is raised). If this is not met, it retries every 30 s, up to 10 times.

### In the simulator (without a browser)

From the project root, after `npm install --ignore-scripts`:

```sh
node tools/sim/run-bot.js --bot A --airport lemd --minutes 60 --seed 1
```

| Option | Use |
|---|---|
| `--airport eddm` | another airport |
| `--seed 7` | another seed (different traffic, reproducible) |
| `--wind 180/15` | wind of 180° at 15 kt (at LEMD it activates the south configuration) |
| `--traffic 1.5` | 50% more traffic |
| `--params bots/params/botA_tuned.json` | parameters tuned by CMA-ES |
| `--verbose` | shows each command with its reason |

Bot B is run from Python (in `bots/python`):

```sh
.venv\Scripts\python -m openscope_bots.run --bot B --model ../runs/botB/best.pt --airport lemd
```

## Architecture

```
       ┌──────────────────────── openScope engine ───────────────────────┐
       │ aircraft · routes · physics · realism (runway, separation, wake, │
       │ terrain, go-arounds) · Rulebook · metrics                         │
       └──────────────▲──────────────────────────────┬────────────────────┘
                      │ commands ("fh 270 a 50")      │ observation
       ┌──────────────┴────────────── Bot API ────────▼────────────────────┐
       │ action catalogue · safety shield · feature encoder                 │
       └───────▲───────────────────────▲────────────────────────▲──────────┘
               │                       │                        │
        Bot A (JS)              BotController             RlEnvironment
   AMAN · DMAN · CD&R         (browser game)          (simulator, for Python)
   vectors · holds            bot a / bot b / off      Gymnasium · PPO · ONNX
```

The action catalogue, the shield, the feature encoder and the reward
are written once, in JavaScript. This way Bot A, the training and the
browser use exactly the same logic.

## The bots

Each bot has its own document:

- **[Bot A](bot-a.md):** expert rules and metaheuristics, with its results.
- **[Bot B](bot-b.md):** reinforcement learning.
- **[Bot C](bot-c.md):** specialist agents and supervisors.

## Safety shield

`src/assets/scripts/client/bot/safetyShield.js`, common to all bots:

- **Forbids:**
  - taking off with the runway occupied, without the wake or time separation from
    the previous departure, or with an arrival too close;
  - assigning an altitude below the minimum vectoring altitude where the aircraft is
    or along its trajectory over the next 2 minutes (or below 1500 ft above the
    airport where there is no terrain data);
  - climbing an arrival above the airspace ceiling;
  - sending an aircraft in an emergency to hold.
- **Imposes:** if two aircraft on the same final are below the minimum, the
  one behind goes around (when less than 6 NM out) or breaks off the approach with a
  45° turn (when further away).

Bot B cannot bypass it: forbidden actions receive zero probability.

## Actions

One per aircraft and decision, 66 in total (`src/assets/scripts/client/bot/actionSpace.js`):

| Group | Actions | Command they generate |
|---|---|---|
| Nothing | 1 | — |
| Heading | ±5, 10, 20, 30, 45, 60, 90° from the assigned heading | `fh l 250` / `fh r 300` |
| Altitude | 2000 to 24000 ft, every 1000 | `a 50` (`a 50 ex` if an aircraft in an emergency descends 1000 ft or more) |
| Speed | 140 to 300 kt, every 10 | `sp 210` |
| Direct | to the next fix on the route | `pd FAFEQ` |
| Procedure | descend via the STAR / climb via the SID | `dvs` / `cvs` |
| ILS | ILS clearance to its runway | `i 32L` |
| Parallel runway | wait for the other parallel runway | `e 32R` |
| Hold | at the next fix / leave it | `hold ADUXO` / `xh` |
| Go-around | | `ga` |
| Taxi | clearance, taxi and climb via the SID | `caf taxi 36L cvs` |
| Takeoff | | `cto` |
| Line up | the next in the queue enters the runway and waits | `lineup` |
| Cancel takeoff | holding, lined up, or rolling below V1 | `abort` |

For the full command reference, see [aircraft-commands.md](../guia-jugador/comandos-aeronave.md).

## The observation: what a bot sees

Units: nautical miles, feet, knots and degrees. Positions are relative to the
airport reference point (x east, y north).

### Airport (`airport`)

- `icao`, `elevation`, `wind`, `regulatoryProfile`, `runwayConfiguration`,
  `arrivalRunway`, `departureRunway`.
- `airspace`: polygons with floor and ceiling.
- `runways`: for each threshold, `name`, `heading`, `threshold`, `elevation`,
  `length`, `ils`, `queue` and `minimumAltitudeOnFinal` (minimum altitude at 10 NM
  on final).

### Realism (`realism`)

Regulations and separation minima, runway configuration, occupancy of each
runway, last takeoff from each runway, accumulated violations and metrics
(landings, takeoffs, movements per hour, go-arounds, time without
separation, miles and time of the arrivals, departure waiting time, fuel
and CO₂).

### Each aircraft

| Group | Fields |
|---|---|
| Identity | `callsign`, `category`, `type`, `origin`, `destination` |
| Wake | `weightClass`, `recatEu`, `wakeFaa`, `wakeCategory` |
| State | `flightPhase`, `x`, `y`, `altitude`, `heading`, `groundTrack`, `speed`, `groundSpeed`, `trend`, `distance` |
| Situation | `isControllable`, `isOnGround`, `isTaxiing`, `taxiRemainingSeconds`, `isEstablishedOnCourse`, `hasApproachClearance`, `hasDepartureClearance`, `isHoldAssigned`, `conflicts` |
| Performance | `speedLimits` (minimum, landing, maximum) and `ceiling` |
| Route | `route`, `nextWaypoint`, `waypoints` (position, restrictions, heading of the vector legs), `arrivalRunway`, `departureRunway` |
| Current clearance | `clearance` (modes and values of altitude, heading and speed, and `expedite`) |
| Emergency | `squawk` and `emergency` (`type`, `description`, `declaredAt`, `deadline`, `remainingSeconds`), or `null` |
| Terrain | `minimumVectoringAltitude` (where it is) and `minimumVectoringAltitudeAhead` (the highest along its trajectory over the next 2 minutes) |
| Airspace | `airspaceFloor`, `airspaceFloorAhead`, `airspaceFloorAround`, `airspaceCeiling`, `airspaceCeilingAhead` |

In the simulator each observation also includes `violations` (rules
broken since the previous one), `scoreEvents` and `radio`.

## Rules, priorities and scoring

The full set of rules is in [realism.md](../motor/realismo.md). The priorities are
**lexicographic**: a lower tier always takes precedence.

| Tier | Rules |
|---|---|
| 0 Safety | runway incursion, terrain impact, vectors below the minimum altitude, collision |
| 1 Separation | radar, final approach, wake on arrivals and departures, arrival-departure, an emergency's deadline |
| 2 Procedure | runway wind limits, departure without route, intercepting above the glideslope |
| 3 Efficiency | go-arounds, landings, departures, delays, miles flown |
| 4 Environment and workload | fuel, CO₂ and number of commands |

The same order is used for:
- Bot B's reward;
- the cost that Bot A's tuning minimizes (`bots/python/openscope_bots/fitness.py`);
- the comparison between the bots.

## Use from programs

### Python (`bots/python/openscope_sim`)

```python
from openscope_sim import SimulatorClient

with SimulatorClient() as sim:
    obs = sim.reset("lemd", seed=1, wind=(180, 15), traffic_scale=1.2)
    obs, results = sim.step(5, [("IBE3141", "fh 270 a 70 sp 210")])
    summary = sim.run_bot_episode(bot="A", airport="eddm", seed=3, minutes=60)["summary"]
```

For RL there are `rl_spec()`, `rl_reset(...)` and `rl_step(actions)`, or directly
the Gymnasium environment `openscope_bots.env.OpenScopeEnv`.

### JavaScript

```js
const { BOTS, runEpisode } = require('./tools/sim/botRunner');

const { summary } = runEpisode({ bot: BOTS.A({}), airport: 'lemd', seed: 1, minutes: 60 });
```

## File map

| Path | Content |
|---|---|
| `src/assets/scripts/client/bot/BotApi.js` | interface: observation and commands |
| `src/assets/scripts/client/bot/BotController.js` | `bot a` / `bot b` / `bot c` / `bot off` in the game |
| `src/assets/scripts/client/bot/actionSpace.js` | action catalogue |
| `src/assets/scripts/client/bot/safetyShield.js` | safety shield |
| `src/assets/scripts/client/bot/botRules.js` | takeoff, spacing and minimum altitude rules |
| `src/assets/scripts/client/bot/botGeometry.js` | geometry: final, headings, airspace |
| `src/assets/scripts/client/bot/botA/` | Bot A: sequencing, arrival planner, conflicts, parameters |
| `src/assets/scripts/client/bot/botC/` | Bot C: agents and supervision, see [bot-c.md](bot-c.md) |
| `src/assets/scripts/client/bot/rl/` | feature encoder, reward and Bot B's execution in the browser |
| `src/assets/scripts/client/realism/` | realism and Rulebook |
| `src/assets/scripts/headless/` | browserless simulator and RL environment |
| `tools/sim/` | `run-bot.js`, `demo.js`, `check-airports.js`, server for Python |
| `bots/python/openscope_sim/` | Python client of the simulator |
| `bots/python/openscope_bots/` | A tuning, B training, evaluation and export |
| `bots/configs/default.json` | training configuration |
| `bots/configs/airports.json` | airports verified for training (`check-airports.js --write`) |
| `src/assets/scripts/client/realism/EmergencyController.js` | emergencies |
| `bots/params/` | tuned parameters of Bot A |
| `bots/runs/` | training results (not stored in git) |
| `assets/bots/` | Bot B's model for the game |
| `test/bot/`, `test/realism/`, `bots/python/tests/` | tests |

## Known limitations

- Each bot's own limitations are in [bot-a.md](bot-a.md#limitations),
  [bot-b.md](bot-b.md#limitations) and [bot-c.md](bot-c.md#limitations).
- Emergencies do not change the aircraft's performance: they are priority and deadline.
- Taxiing along taxiways is not simulated: it is a waiting time per runway.
- Go-arounds follow the current heading, not the published procedure.
- Minimum vectoring altitudes are computed from approximate
  terrain; they only exist at airports with terrain data.
- The runway configuration is chosen when the airport loads; the wind does not
  change during the game.
- `bot b` in the browser downloads ONNX Runtime Web from the internet the first time.
- Fuel is an estimate for comparing strategies, not real data.
