# Reasoning model

How each bot decides in a cycle (every 5 game seconds).

## Bot A: one cycle

`BotA.decide(observation)` builds a **context** (aircraft by callsign, landing sequences,
predictions) and runs through the tasks in a fixed order. **Each aircraft receives at most one order per cycle**: the
first task that gives it a valid order wins, and the following ones no longer touch it. That is why the task order
is their priority.

```mermaid
flowchart TD
    O["Observation (BotApi)"] --> CTX["Context:<br/>predictions, sequences,<br/>order memory"]
    CTX --> S1["1. Safety<br/>required shield actions"]
    S1 --> S2["2. Conflicts (CD&R)<br/>120 s prediction, lowest-cost maneuver,<br/>checked with what-if; coordinated if needed"]
    S2 --> S3["3. Restricted areas<br/>deviate before entering"]
    S3 --> S4["4. Departure sequence (DMAN)<br/>taxi, takeoff, runway separation"]
    S4 --> S5["5. Departure climb<br/>level by level, checked against traffic"]
    S5 --> S6["6. Arrivals (AMAN)<br/>sequence, speed, holds,<br/>vectors and ILS join"]
    S6 --> V{"Does the action pass<br/>the shield mask?"}
    V -->|yes| D["Decision<br/>+ readable reason"]
    V -->|no| X[Discarded]
```

### What it checks before giving an order

- **Shield mask:** if the action is not allowed for that aircraft at that moment, it is not given.
- **Checked altitudes** (`addChecked`): a climb or descent from the plans stops short if it would conflict with
  traffic; the reason says so ("stopped short for traffic").
- **What-if** in conflict resolution: the maneuver is simulated and given only if it separates the pair without creating
  a conflict with a third aircraft. If moving one is not enough, both are coordinated with complementary orders.
- **Memory:** it remembers when it gave each order to each aircraft (to avoid repeating and to maintain a resolution
  until resuming no longer recreates the conflict).

### Prediction

Conflict resolution predicts each trajectory the way the simulator flies it: climbs to the cleared
altitude in HOLD mode (direct to the level) and descents by the procedure in VNAV (respecting
restrictions and the top-of-descent point). Steps are 2 s for the first 10 s and 10 s afterwards. The
detail is in [Bot A: what it does each cycle](bot-a.md#what-it-does-each-cycle).

## Bot C: agents

Bot C uses the same planner and the same order, but each aircraft has an **owner** (Tower below
3000 ft AGL or on the ground; Entries en route; ILS on vectors and final; Departures in climb) and each agent can only
give the actions within its competence. In addition:

- Tower can line up (`lineup`) the next departure and **cancel a takeoff** (`abort`) when an
  arrival is too close or there is an emergency;
- one **supervisor** per agent and a global one evaluate each order with an independent prediction and record the
  cause of each incident, without intervening.

## Bot B: neural network

Bot B does not follow rules: an attention network scores the 66 actions for each aircraft from the
encoded observation (including the order history, to know whether an aircraft has just been turned). The
highest-scoring allowed action is chosen, with a bias calibrated toward "do nothing" so that it does not talk more
than Bot A. The shield corrects whatever the network chooses if a required action demands it.
