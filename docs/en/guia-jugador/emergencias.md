# Emergencies (squawk 7700)

Every now and then a flight declares an emergency. It appears in **red** on the
screen and you must land it **with priority over the rest of the traffic**
before a generous deadline. It works the same whether a person, Bot A or
Bot B is in control, in the browser and in the headless simulator.

## Contents

- [When they happen](#when-they-happen)
- [Types and deadlines](#types-and-deadlines)
- [How they look](#how-they-look)
- [What the pilot does](#what-the-pilot-does)
- [What the controller must do](#what-the-controller-must-do)
- [Scoring](#scoring)
- [Commands and options](#commands-and-options)
- [How the bots handle them](#how-the-bots-handle-them)
- [In the simulator and in training](#in-the-simulator-and-in-training)
- [Reference regulations](#reference-regulations)
- [Files](#files)

## When they happen

Each flight has a probability of declaring an emergency, chosen in
**Settings → Emergencies (squawk 7700)**:

| Option | Probability per flight | Purpose |
|---|---|---|
| Off | 0 % | no emergencies |
| Rare (default) | 1 % | realistic: with about 45 movements per hour at LEMD, roughly one every two hours |
| Occasional | 3 % | more practice without overloading you |
| Frequent | 10 % | intensive training |

It is decided when the flight comes under our control:

- **Arrivals**: they declare between 1 and 12 minutes after entering our
  airspace, as long as they are not already about to land (cleared for the
  ILS less than 12 NM from the threshold, or in the landing phase).
- **Departures** and overflights **never** declare emergencies. The
  `emergency` command does not work on them either.

## Types and deadlines

The deadline to land is the **greater** of two values: the minimum for the
type of emergency, or the time a straight-in approach from the aircraft's
position takes (distance to the threshold at 200 kt, plus 4 minutes of
circuit) **plus 10 minutes**. This way, an aircraft that declares far away
always has plenty of time.

| Type | Pilot message | Minimum deadline | Relative frequency |
|---|---|---|---|
| `MEDICAL` | medical emergency on board | 25 min | 4 |
| `ENGINE_FAILURE` | engine failure | 20 min | 3 |
| `HYDRAULIC_FAILURE` | hydraulic failure | 25 min | 2 |
| `PRESSURIZATION` | loss of cabin pressure | 20 min | 2 |
| `SMOKE` | smoke in the cabin | 15 min | 1 |
| `FUEL` | MAYDAY fuel | 18 min | 2 |

## How they look

- The **radar blip**, its **history trail** and a **double ring** (1.5 and
  2 NM) around the aircraft in red.
- The **data block** and its leader line in red (with a red fill in the
  *Classic* theme), and the second line ends in `EM`: `120 25 EM`.
- The **flight progress strip** with a red background.
- In the radio log, in red:
  `Madrid Approach, IBE3141 MAYDAY MAYDAY MAYDAY, engine failure, squawking 7700, request priority landing`
  and `IBE3141 is in EMERGENCY: land it within 20 min`.

## What the pilot does

- Sets the transponder to **7700** and keeps it: if asked for another code,
  it replies `unable, we are in an emergency, squawking 7700`.
- **Does not accept holds**: `unable to hold, we are in an emergency, ...`. If
  it was already in a hold, the controller must take it out (`xh`) and give it
  vectors.
- Everything else (vectors, descents, ILS clearance) is given by the controller.

The controller **cannot assign** the emergency codes 7500, 7600 and 7700
with `sq`.

## What the controller must do

What a real controller would do (ICAO Doc 4444, chapter 15):

1. **Priority in the landing sequence**: the emergency goes ahead of everyone
   who is not yet on the localizer or turning towards it. The others are
   readjusted behind it (speed, longer downwind leg, holds).
2. **Direct vectors**: if it is on a STAR, take it off it when vectors shorten
   the track; join it to the localizer as close in as separation with the
   traffic already on final allows.
3. **Fast descent**: `a 50 ex` (expedite) when a large descent is needed.
4. **Clear runway**: do not clear departures on the emergency's runway in the
   minutes before its landing.
5. **Separation is still mandatory**: the aircraft in emergency has priority,
   but losing separation with it counts all the same. Normally the other
   aircraft are the ones moved, not the emergency.

## Scoring

| Event | Points | When |
|---|---|---|
| `EMERGENCY_DECLARED` | 0 | when declared (only counted, for reports) |
| `EMERGENCY_LANDING` | **+50** | touchdown before the deadline, on top of the +10 for the landing |
| `EMERGENCY_DEADLINE_MISSED` | **−300** | the deadline expires with the aircraft airborne, or it leaves the airspace |

A missed deadline is also a violation of the Rulebook,
`EMERGENCY_DEADLINE`, **tier 1** (like separation): it is never worth losing
separation to land an emergency, but no efficiency gain makes up for leaving
it in the air. A loss of separation is worth −200; a missed deadline, −300.

## Commands and options

| Command | What it does |
|---|---|
| `emergency` (or `mayday`) | a random airborne aircraft under our control declares an emergency now (for practice) |
| `emergency IBE3141` | that aircraft declares an emergency now, if it can |
| `IBE3141 a 50 ex` | expedited descent |
| `IBE3141 xh` | exit the hold |

Game option: **Settings → Emergencies (squawk 7700)** (see above).

## How the bots handle them

The bots see `squawk` and `emergency` on each aircraft in the observation:

```json
"emergency": {
    "type": "ENGINE_FAILURE",
    "description": "engine failure",
    "declaredAt": 1834,
    "deadline": 3034,
    "remainingSeconds": 812
}
```

and the list of ongoing emergencies in `realism.emergencies`.

### Action mask (for both bots)

- `HOLD` is forbidden for an aircraft in emergency.
- Altitude actions that descend 1000 ft or more are sent with `ex`
  (expedited descent), and conflict prediction then uses the maximum vertical
  speed.

### Bot A

- **Sequencing (AMAN)**: after optimising the sequence, the emergency is placed
  behind only those aircraft already committed (on the localizer or on the
  intercept leg) that land before it could; the rest move behind and absorb the
  delay.
- **Route**: if it is on the STAR and vectors shorten the track by 3 NM or
  more, it takes it off the STAR with a heading towards the turn to base (if
  farther out) or towards the downwind leg.
- **Localizer join**: it chooses the join that lands soonest, without
  penalising shortened approaches, and yields only to aircraft already on the
  localizer or turning towards it. Aircraft on base that are in its way go back
  to the downwind leg.
- **Speed**: 220 kt until base (instead of 210) and it never slows down to
  absorb delay.
- **Holds**: it never sends it to hold; if it was in one, it takes it out (`xh`).
- **Parallel runway**: it may change it to the parallel runway closer to the
  airport (12 NM instead of 35), more often and for a smaller gain (20 s).
- **Departures**: it does not clear departures on that runway during the 4
  minutes before its expected landing time.
- **Conflicts**: it tries every way of moving the other aircraft before moving
  the emergency.

### Bot B

- The input features include `emergency` and `emergency_remaining` (remaining
  time / 30 min) on each aircraft, and `emergency_count` among the global
  ones. Aircraft in emergency always come first in the list of aircraft the
  network sees.
- The **reward** adds +3 for each emergency landed in time, −6 for each missed
  deadline (instead of counting it as tier 1) and −0.002 per second and
  emergency in the air, so that landing it sooner is always better.
- It learns Bot A's handling by imitation and improves it with PPO. A model
  trained with version 2 no longer loads: it must be trained again (see
  [bot-training.md](../bots/entrenamiento.md)).

## In the simulator and in training

- `node tools/sim/run-bot.js --bot A --airport lemd --emergencies 0.1`: the
  probability per flight (default 0.01; `0` disables them). The summary
  includes `emergencies: { declared, landedInTime, missed }`.
- `HeadlessSimulator#reset(icao, seed, { emergencyRate })`, and in the Python
  bridge `reset(..., emergencyRate=...)` / `rl_reset(..., emergencyRate=...)`.
- In Bot B's configuration, `env.emergency_rate` is a `[minimum, maximum]`
  interval from which each episode's probability is drawn.
- Emergencies use **their own random generator**, seeded with the episode seed:
  with the same seed they repeat identically, and enabling or disabling them
  does not change the rest of the traffic.

## Results

Bot A with 10 % emergencies, 24 episodes of 60 minutes at LEMD north, LEMD
south, EDDM and LEMG: of 126 declared, 68 landed in time, 18 missed the
deadline and 40 were still airborne when the episode ended. That measurement
includes departures in emergency, which no longer exist. The causes of missed
deadlines that were found and fixed were continuous parallel runway changes and
circuits that were too high.
Bot B has not been trained yet, so there are no results for it.

## Reference regulations

- ICAO Doc 4444 (PANS-ATM) 15.1.1 to 15.1.3: aircraft in emergency, priority
  and assistance.
- ICAO Doc 8168 and Annex 10 vol. IV: emergency code 7700, radio failure code
  7600 and unlawful interference code 7500.
- FAA JO 7110.65, 10-2-5: priority for aircraft in emergency.

## Files

| File | What it contains |
|---|---|
| `src/assets/scripts/client/realism/EmergencyController.js` | probabilities, types, deadlines, declaration, scoring |
| `src/assets/scripts/client/realism/Rulebook.js` | `EMERGENCY_DEADLINE` rule |
| `src/assets/scripts/client/game/GameController.js` | events and points |
| `src/assets/scripts/client/aircraft/AircraftCommander.js` | refusal of holds and squawk changes |
| `src/assets/scripts/client/canvas/CanvasController.js`, `constants/themes/*` | red drawing |
| `src/assets/scripts/client/aircraft/StripView/StripViewModel.js`, `style/landmark/_stripView.less` | red strip |
| `src/assets/scripts/client/bot/actionSpace.js` | mask and expedited descent |
| `src/assets/scripts/client/bot/botA/BotA.js` | Bot A handling |
| `src/assets/scripts/client/bot/rl/featureEncoder.js`, `rewardFunction.js` | Bot B |
| `test/realism/EmergencyController.spec.js`, `test/bot/emergency.spec.js` | tests |
