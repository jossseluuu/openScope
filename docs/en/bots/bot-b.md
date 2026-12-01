# Bot B: reinforcement learning

Bot B is a neural network that controls the traffic. It first learns by imitating
Bot A and then improves on its own, driven by reward. **It is not trained yet**:
`bot b` does not work until [bot-training.md](entrenamiento.md) is completed. The
reference common to all bots is in [bot-information.md](informacion.md).

## Contents

1. [How to use it](#how-to-use-it)
2. [The network](#the-network)
3. [What it sees and what it can do](#what-it-sees-and-what-it-can-do)
4. [How it learns](#how-it-learns)
5. [Reward](#reward)
6. [Safety](#safety)
7. [Model compatibility](#model-compatibility)
8. [Limitations](#limitations)
9. [File map](#file-map)

## How to use it

The full process, with commands and timings, is in
[bot-training.md](entrenamiento.md). In short:

1. Train with `openscope_bots.train`.
2. Compare against Bot A with `openscope_bots.evaluate`.
3. Export with `openscope_bots.export_onnx` and rebuild the game.
4. Type `bot b` in the game; `bot off` gives you control back.

## The network

- A 3-layer *transformer* over the list of aircraft, with one policy head per
  aircraft and one value head: about 480,000 parameters.
- It decides one action for each aircraft every 10 s.
- In the browser it runs with ONNX Runtime Web, which is downloaded from the
  internet the first time.

## What it sees and what it can do

- **Input:** up to 48 aircraft × 55 features, plus 6 global features (version 6 of
  the encoding). Aircraft in an emergency come first.
- **Output:** one of the 66 actions in the catalogue per aircraft, including `lineup` and
  `abort`. The details are in
  [the observation](informacion.md#the-observation-what-a-bot-sees) and in
  [actions](informacion.md#actions).

## How it learns

| Phase | What it does |
|---|---|
| **Imitation** | Copies 40,000 decisions from Bot A, with its default parameters |
| **DAgger** | The network flies and Bot A corrects its mistakes, in 3 rounds |
| **PPO, stage 1** | Light traffic at LEMD, LEMG and EDDM |
| **PPO, stage 2** | All airports, medium traffic, some wind and frequent emergencies |
| **PPO, stage 3** | All airports, full traffic, variable wind and emergencies |

The airports come from `bots/configs/airports.json`; the configuration comes from
`bots/configs/default.json`. It can also learn from audited games exported
from the panel, see [bot-training.md](entrenamiento.md#learning-from-audited-games-too).

## Reward

It is built from the Rulebook, weighted by tier
(`bot/rl/rewardFunction.js`):

| Event | Reward |
|---|---|
| Tier 0, safety | −10 |
| Collision between aircraft | −10 |
| Emergency deadline missed | −6 |
| Leaving the airspace or entering a restricted zone | −5 |
| Tier 1, separation | −3 |
| Go-around, or departing without being on route | −1 |
| Tier 2, procedure (includes cancelling a takeoff without justification) | −0.5 |
| Intercepting above the glideslope | −0.3 |
| Landing or departure | +1 |
| Emergency landed in time | +3 |
| Per second and emergency in the air | −0.002 |
| Per second and aircraft under control | −0.0005 |
| Per command given | −0.002 |

## Safety

The [safety shield](informacion.md#safety-shield) is also active
during training: the network only chooses among the permitted actions, and the
shield imposes the ones needed to avoid an imminent violation.

## Model compatibility

A model only works with the encoding and the action catalogue it was trained
with. If the observation, the features or the actions change, it has to be trained
again from imitation: `--resume` does not work and the game rejects the model.

## Limitations

- Untrained, there are no results of its own to compare with Bots A and C.
- Its decisions do not explain themselves, and it has no supervisors like Bot C: the
  available explanation is the audit panel.
- It only behaves well where it learned: a large change in rules or traffic requires
  retraining it.

## File map

| Path | Content |
|---|---|
| `src/assets/scripts/client/bot/rl/featureEncoder.js` | Per-aircraft and global features |
| `src/assets/scripts/client/bot/rl/rewardFunction.js` | Reward |
| `src/assets/scripts/client/bot/rl/BotBRuntime.js` | Execution in the browser |
| `src/assets/scripts/headless/RlEnvironment.js` | Training environment in the simulator |
| `bots/python/openscope_bots/env.py` | Gymnasium environment |
| `bots/python/openscope_bots/model.py` | The network |
| `bots/python/openscope_bots/imitation.py` | Imitation and DAgger |
| `bots/python/openscope_bots/ppo.py` | PPO and curriculum |
| `bots/python/openscope_bots/train.py` | Full training |
| `bots/python/openscope_bots/evaluate.py` | A versus B comparison |
| `bots/python/openscope_bots/export_onnx.py` | Export to the game |
| `bots/configs/default.json` | Training configuration |
| `bots/runs/` | Training results (not stored in git) |
| `assets/bots/` | Model for the game |
