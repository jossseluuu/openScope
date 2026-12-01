# Bot A: expert rules and metaheuristics

Bot A is a programmed expert controller: every order comes from rules and
planning algorithms, and each one carries its reason. It needs no training.
The reference common to all bots is in
[bot-information.md](informacion.md).

## Contents

1. [How to use it](#how-to-use-it)
2. [What it does each cycle](#what-it-does-each-cycle)
3. [Control details](#control-details)
4. [Parameters and tuning](#parameters-and-tuning)
5. [Results](#results)
6. [Limitations](#limitations)
7. [File map](#file-map)

## How to use it

In the game, type `bot a`; with `bot off` you take control back.

Without a browser:

```sh
node tools/sim/run-bot.js --bot A --airport lemd --seed 1 --minutes 60
```

Options: `--wind 180/15`, `--traffic 1.5`, `--emergencies 0.05`,
`--params bots/params/botA_tuned.json` and `--verbose`, which prints every order with its reason.

## What it does each cycle

Every 5 s (`src/assets/scripts/client/bot/botA/BotA.js`) it does, in this order:

1. **Safety.** It applies the actions imposed by the safety shield.
2. **Conflicts (CD&R).** It predicts trajectories 2 minutes ahead. If
   two aircraft are going to lose separation, it chooses the lowest-cost maneuver:
   stop a climb or descent, change level, or a turn. Before giving it, it
   **checks that it works**: that it separates the pair and does not create a conflict with
   a third aircraft. If moving one aircraft is not enough, it **coordinates both** with
   complementary orders: one climbs and the other descends, one speeds up and the other slows down, or they turn
   away from each other. If nothing avoids it entirely, it gives whatever most delays the first loss
   of any pair, unless that puts it into a real loss with a third aircraft
   in under 60 s: then it does nothing, because it would create a new loss.
   It keeps the maneuver until resuming the route would no longer
   recreate the conflict. Lateral and vertical maneuvers are remembered
   separately, so that one does not erase the other.
   - It never gives as a resolution the level the aircraft already has cleared: that
     changes nothing.
   - The prediction looks every 2 s for the first 10 s and every 10 s afterwards: a
     climb or descent starts right away, and two aircraft at 2 NM lose
     separation in 3 s, before a coarser prediction would see it.
   - An altitude order is predicted the way the simulator flies it, direct to the
     level (HOLD mode). For climbs this is key: in VNAV, an "at or below"
     restriction on the STAR made it believe the aircraft was not climbing, and it climbed
     against traffic. For descents the prediction by the procedure is kept, as it
     measured better.
   - The prediction of aircraft climbing or descending by the procedure
     (`dvs` / `cvs`) reproduces the simulator's: they respect the next
     "at or above" and "at or below" restriction, and start descending at
     their top-of-descent point.
   - Two aircraft on the same final are spaced by the sequence. On **independent**
     parallel finals (centerlines 1035 m or more apart; 4300 ft with the FAA profile)
     nothing is required once both are established (ICAO Doc 4444 6.7.3.2,
     FAA 5-9-7). On **dependent** parallels, the diagonal minimum according to the
     distance between centerlines (1, 1.5 or 2 NM, FAA 5-9-6). Until established,
     3 NM or 1000 ft as for any other aircraft.
   - Before moving an aircraft in an emergency it tries all of the other
     aircraft's maneuvers.
3. **Departures (DMAN).**
   - It releases aircraft from the stand while there is room in the holding-point
     queue (maximum 4 per runway).
   - On each runway, the departure that has been waiting longest among
     those that can already go takes off first.
   - To be able to go, a departure needs a free runway, the wake time after
     the previous one, and no arrival that will need the runway. After another
     departure from the same runway: **1 minute only if the initial tracks
     diverge by 45° or more** (ICAO Doc 4444 5.8.2), 2 minutes otherwise, and 1 minute
     more if the one behind is 30 kt or more faster.
   - It does not clear takeoffs on an emergency's runway in the 4 minutes
     before its landing.
   - From parallel runways, it requires initial routes diverging by at least 15°.
   - It does not take off on a SID that, in its first 4 minutes, converges (less than
     3 NM + margin and less than 1000 ft) with that of a departure already airborne from
     another runway: it follows both routes with a simple acceleration and
     climb model (`botA/departureConvergence.js`). The initial divergence check
     does not see SIDs that separate at takeoff and cross later.
4. **Arrivals (AMAN).**
   - It estimates each aircraft's arrival time by following its route or its vector
     pattern.
   - It computes the landing sequence for each runway: wake separation,
     runway occupancy time and gaps for departures on mixed-mode runways.
   - It improves the order with **simulated annealing** under *Constrained Position
     Shifting*: each aircraft can advance or delay at most 2 positions.
     Heavies weigh more because they burn more fuel while waiting.
   - It distributes arrivals among parallel runways (`e 26R`) when the other one
     offers a gap clearly earlier and is on the aircraft's side. Only among parallels that
     allow simultaneous approaches: two runways too close together (24R/24L and
     25L/25R at KLAX, about 700 ft apart) require full radar minimum between the
     two finals, add no capacity and their arrivals cross.
   - **Emergencies first**: after optimizing, the aircraft in an emergency goes
     ahead of all except those already on the localizer or turning onto
     it. See [emergencias.md](../guia-jugador/emergencias.md#bot-a).
5. **Absorbing the delay** that the sequence requires:
   - **Reduces speed.** It finds by bisection the speed that matches the
     time.
   - **Sends to hold** if the delay is large. Each aircraft goes to a free level of the
     stack (separated by 1000 ft), they descend as the one below is freed
     and the lowest one leaves first. It only uses fixes more than 10 NM from the
     airspace boundary.
   - **Lengthens the downwind leg** when the aircraft is on vectors
     (the "trombone").
6. **Vectors to the ILS: joining at any point of the localizer.**
   - The join point is not fixed. Each cycle it tests every 0.5 NM, from the
     closest permitted join (`minimumJoinDistanceNm`, 8 NM, and never so
     close that there is no time to capture the glidepath from below) to the farthest
     of the pattern. It chooses the one that lands closest to the assigned time:
     **landing earlier is acceptable** (each second early counts only a
     quarter), landing later is what is avoided.
   - **Terrain is checked along the trajectory**, not around it: the
     join altitude is the greater of the pattern's and the minimum vectoring
     altitude on the base and on the intercept leg. A join is valid only if
     the aircraft can be level below the glidepath 2 NM earlier, descending
     progressively along the way. Previously, at LEMG, arrivals stayed
     at 7000 ft because of the terrain within 6 NM around and joined at 24 NM; now they
     join at about 12 NM.
   - Each candidate join is checked against **all** aircraft on the
     localizer: those already on final, at their real position, and those that
     will join ahead in the sequence or are already on base. Spacing to the threshold is
     simulated, including **compression**: the simulator
     keeps the cleared speed until 5 NM and then slows to landing speed at the
     stabilized gate, so the gap closes in the
     last miles. This caused wake losses such as "2.9 NM with a minimum of
     3 NM".
   - Joins for which the aircraft cannot descend in time are also discarded.
   - With heavy traffic the join moves farther out (the queue is lengthened). If there is no
     gap, the aircraft waits on the longest downwind.
   - **Shortening** (joining closer than the nominal join of `interceptDistanceNm`,
     10 NM) is risky. It is only done if the aircraft is more than
     `shortJoinPenaltySeconds` (60 s) late or if no longer join fits without
     moving those ahead or behind, and it requires `shortJoinBufferNm` (1 NM) more
     spacing.
   - It turns to base when what remains to the join is enough to descend to the
     intercept altitude, not at a fixed altitude.
   - An aircraft that is already near the centerline and flies toward the runway from beyond the
     join continues to the localizer: a downwind would make it turn around.
   - Aircraft arriving from farther out than the base point (for example
     from RUDBI or FAFEQ at LEMD north) do not turn around via the downwind:
     they go direct to the base point (inbound leg) and join where needed.
   - It works as a sequence that only moves forward: downwind or *inbound*,
     base, intercept and ILS clearance. On downwind and *inbound* the
     aircraft stays above the minimum vectoring altitude of the
     next 8 NM of its trajectory (2 NM on base and intercept), with a
     small margin on each side. Only without terrain data is the one for the 6 NM
     around used.
   - It intercepts below the glidepath, at 30°.
   - It gives the heading first and then the ILS clearance, because a later
     heading would cancel it.
   - If it ends up too high, overshoots the localizer, or on base there is no longer a gap where
     it is going to join, it breaks off the approach and returns to the downwind.
   - Only aircraft already committed (on base, intercepting or on final) are
     separated by this planning. On downwind or *inbound* they are also watched
     by conflict detection.
7. **On final, on base and on the intercept.** It maintains spacing with
   speed. It chooses the fastest speed (up to landing speed) with which the
   predicted spacing at the threshold, compression included, still meets
   the minimum.

## Control details

**Progressive descents (`dvs`) and vectors.** An aircraft that leaves the STAR on
vectors stays in VNAV mode: even if its cleared altitude matches the profile's, it
obeys the STAR restrictions and may stay level for minutes
(seen at LEMG: 8000 ft with 7000 cleared for two minutes). That is why a
vectored aircraft in VNAV is given an explicit profile level (never
above where it is) even if it matches the cleared one. In addition, each profile level is
kept above the **airspace floor along the whole
predicted trajectory** up to the localizer (with a 500 ft margin), not only on
the current heading: the downwind leg moves away from the airport toward
sectors with a higher floor, and previously the shield had to climb the aircraft
against traffic.

**Pattern inside the airspace (any airport).** At LEMD or EDDM
the TMA is huge, but at many airports the airspace is small on one
side of the final (EGNM: about 3 NM on one side and 12 on the other) or ends at 20 NM
(KDAB). That is why:
- For each runway and side, it computes how far the downwind, the base
  and the final fit with a 2 NM margin inside the airspace. The downwind is not
  lengthened beyond that, and far joins to the localizer are limited to it.
- The side of the final with more room is used if the other leaves at least 3 NM less.
- If on the downwind the track is going to leave the airspace in the
  next minute, it turns to base; if it is still too close for the base, it moves
  the downwind to the other side of the final (only once).
- **Ceiling**: arrivals do not climb above the airspace ceiling
  minus 500 ft, neither where they are nor on their track for the next 2 minutes
  (`airspaceCeiling`, `airspaceCeilingAhead` in the observation). The shield forbids it,
  descends the aircraft flying toward a lower ceiling, and conflict resolution
  only chooses permitted maneuvers.
- **Class B shelves**: where two overlapping sectors leave an altitude gap
  between them (of the active airports, only KLAX), each level is checked
  against the real sectors (`hasAltitudeGaps`, `isInsideAirspaceAt`).
  It is not applied elsewhere: it made LEMD and EDDM worse.

This was detected by `tools/sim/check-airports.js` when testing all airports.

**Level checking.** Every altitude requested by the sequence, the hold or
the vectors first goes through a check: the whole climb or descent is
predicted, not just the final level, and a level that another aircraft is leaving is only
occupied once it is actually free (if the one ahead were to level off, there would still be
separation). If the requested level is not safe, the aircraft stays at the
safe level closest to it and tries again in the next cycle. In a hold, an aircraft only descends to the level below when the one occupying it has
actually left. If a resolution moved it to another free level of the stack, it
stays there instead of returning to its level through traffic.

**Higher sector floor ahead.** The shield forces an arrival flying toward a
sector with a higher floor to climb. That climb also goes through the
level check. If the traffic above does not let it climb at all and
the terrain ahead is higher than the aircraft (the Guadarrama range at LEMD
south), it turns toward the airport. With only a higher floor it keeps its track:
turning it toward the airport traffic cost more (KLAX, EDDM).

**Approach breakoffs.** When the shield breaks off an approach, the aircraft
keeps the breakoff heading for 45 s and is then vectored into a new pattern,
instead of returning to the localizer right away. A lateral maneuver to
resolve a conflict ends early if the heading leads toward terrain
higher than the aircraft.

## Parameters and tuning

All margins and thresholds are **parameters** with their tuning range
(`botA/botAParameters.js`). `tune_bot_a` optimizes them with CMA-ES: see
[bot-training.md](entrenamiento.md#step-2-tune-bot-a-optional-1-3-hours).

- `bots/params/botA_tuned.json` is **out of date** with respect to the current code: the
  tuning has to be repeated before using it.
- Tuning does not affect Bot B: its imitation uses the default parameters.

## Results

Bot A with the default (untuned) parameters, 60-minute episodes with
each airport's normal traffic, seeds 1 to 3:

| | LEMD | EDDM |
|---|---|---|
| Collisions, runway incursions, terrain impacts, vectors below the minimum altitude | 0 | 0 |
| Arrivals leaving the airspace | 0 | 0 |
| Landings per hour | 20 | 20-22 |
| Takeoffs per hour | 21-25 | 25 |
| Go-arounds per hour | 0 | 0-2 |
| Losses of separation (radar and wake) per hour | 4-11 | 5-6 |

Before level checking and VNAV prediction, radar separation losses were 18-32 per hour at LEMD and 35-65 at
EDDM, with the same landings. The ones that remain are mostly aircraft converging on the downwind
or when leaving holds, and aircraft on parallel finals that are not staggered.

Sequencing parallel runways together with a stagger between
them was tried, and it made both things worse (more losses and fewer landings): vectors do not
deliver the aircraft with the precision that requires.

**ILS join at any point (October 2026).** Compared with the
previous version (fixed join at about 10 NM and lengthening only the downwind) over 18
60-minute episodes with seeds 4 to 9 (LEMD north, LEMD south with wind
180/15, and EDDM). The game score is used: −200 per radar loss and −100
per wake loss.

| | Before | Now |
|---|---|---|
| Landings | 244 | 255 |
| Radar losses | 131 | 100 |
| Wake losses | 4 | 5 |
| Total score | −21,235 | −16,950 |

It improves mainly LEMD south (+11 landings, 19 fewer radar losses). At EDDM
there are fewer losses but also 7 fewer landings, and at LEMD north there are 7
more landings with the same losses. A single episode varies by about ±1500
points, so changes are always evaluated with many seeds.

**Emergencies, airspace limits and departures (31 October 2026).**
24 60-minute episodes, seeds 4 to 9, at LEMD north, LEMD south (180/15),
EDDM and LEMG, without emergencies:

| | Before | Now |
|---|---|---|
| Total score | −16,910 | −14,240 |
| Landings | 304 | 316 |
| Takeoffs delivered | 395 | 392 |
| Losses of separation | 104 | 101 |
| Wake losses | 5 | 1 |
| Airspace exits | 11 | 3 |
| Level 0 infractions | 0 | 0 |

**Careful reading this table:** "Now" includes the new independent parallel
approaches rule, which stops penalizing legal situations. In an intermediate
version that rule alone was worth about 4400 points in these episodes, so
the score improvement is due to it more than to the bot. What is the bot's own:
more landings, fewer wake losses and fewer airspace exits. Losses of
separation barely change. On seeds 10 to 15 the final version gives
−20,680 (with no earlier reference to compare against).

With 10 % emergencies (much more than the game's 1 %): of 126 declared,
**68 landed on time and 18 missed the deadline** (79 % of those resolved); the
remaining 40 were still in flight at the end of the episode. There was 1 level 0 infraction.

The following were tried and **discarded** by measurement: staggering parallel finals by 1000 ft
(−16,530 vs. −12,755), giving the level before the heading to aircraft
in VNAV (−12,755 vs. −9635), and predicting resolutions in HOLD mode
(−15,335 vs. −9635). In November, with the rest of the bot changed, predicting
in HOLD **only the climbs** did improve things a lot (see below); for descents it is still
worse.

**Coordinated resolution (31 October 2026).** 30 60-minute episodes,
seeds 4 to 9, at LEMD north, LEMD south (180/15), EDDM, LEMG and KLAX, without emergencies.

| Version | LEMD | EDDM | LEMG | KLAX | Total | Landings |
|---|---|---|---|---|---|---|
| Base: moves one aircraft, may put it into a third | −9910 | −7080 | −210 | −22,425 | −39,625 | 456 |
| One aircraft, no third parties, does not act if nothing delays the loss | −7220 | −5135 | −370 | −28,880 | −41,605 | 482 |
| The above, always acting | −11,895 | −7755 | −210 | −24,470 | −44,330 | 468 |
| Coordinates both and does not act if nothing delays the loss | −7120 | −6875 | −370 | −32,210 | −46,575 | 481 |
| **Coordinates both and always acts (current)** | −10,825 | −5910 | −400 | −21,825 | **−38,960** | 469 |

The current version is the best total and the one the project chooses: it never gives up
avoiding a conflict. Its cost is **LEMD south**, which drops from −7240 to −11,360. LEMD north
improves from +20 to +535, and total losses of separation drop from 226 to 221.

LEMD south was investigated and two changes were tried, **discarded** by measurement:

| Change | Total | LEMD |
|---|---|---|
| Do not repeat an already cleared level | −46,500 | −14,805 |
| Do not resume a descent after 240 s if the conflict persists | −39,535 | −12,945 |
| Both | −46,950 | −12,815 |

Still unresolved: at LEMD south, an aircraft that resumes the descent after 240 s approaches the
one 1000 ft below and loses separation at about 930-949 ft, sometimes several times
in a row with the same pair.

**ILS join over terrain and losses of separation (17 November
2026).** Same protocol: 30 60-minute episodes, seeds 4 to 9, LEMD north,
LEMD south (180/15), EDDM, LEMG and KLAX, without emergencies.

| | LEMD north | LEMD south | EDDM | LEMG | KLAX | Total |
|---|---|---|---|---|---|---|
| Before (coordinated resolution) | 535 | −11,360 | −5910 | −400 | −21,825 | −38,960 |
| **Now** | 1750 | −2050 | 240 | 1100 | −4985 | **−3945** |

| | Before | Now |
|---|---|---|
| Radar losses of separation | 221 | 43 |
| Wake losses | 10 | 5 |
| Landings | 466 | 494 |
| Takeoffs delivered | 537 | 539 |
| Airspace exits | 1 | 1 |
| Vectors below the minimum altitude | 0 | 5 |
| Collisions (aircraft or terrain) | 0 | 0 |
| LEMG: minutes and NM per arrival | 27.6 / 106 | 24.0 / 96 |

Where the improvement comes from, in order of measurement: ILS join over the terrain
(−38,960 → −32,860); not distributing arrivals among parallels that are too close at
KLAX, not repeating levels and not putting anyone into a third aircraft (→ −20,090); predicting
more finely the first seconds and not resuming the STAR in holds (→ −14,085);
and above all **predicting altitude orders in HOLD mode** (→ −5145). The
vectors below the minimum altitude are at LEMD south (3), EDDM and KLAX.

The following were tried and **discarded** by measurement: a 30 s minimum on the downwind
after returning from base (losses 39 → 66), also turning toward the airport for
a higher floor without terrain (KLAX 17 → 28 losses), ending a vertical
resolution earlier if there is terrain ahead (better at LEMD south, worse at EDDM),
and checking each takeoff's initial climb against traffic (EDDM 6 → 3
losses, but 19 fewer takeoffs and KLAX worse).

**All airports** (`check-airports.js`, 20 minutes, seed 1): 58 with
enough traffic to train, all without failures with the November version.
20 minutes is too short to land, so it serves to detect failures, not
to measure performance.

**November 2026 improvements (30-episode protocol, with VEL-002 and safety
nets).** Measured separately and accepted together:

| | Baseline (26-11) | Now (28-11) |
|---|---:|---:|
| Score | −10,680 | −6250 |
| Landings | 505 | 519 |
| Takeoffs | 546 | 534 |
| Radar losses of separation | 59 | 46 |
| Wake losses | 8 | 10 |
| Airspace exits | 2 | 0 |
| Tier 0 (vectors below the MVA) | 2 | 6 |
| TCAS RAs | 18 | 11 |

- **Converging SIDs** (+660 by itself): see Departures (DMAN).
- **Descent by profile with "at or above" restrictions:** en route, only the
  "at or below" restrictions, or the "at or above" ones above the target
  level, prevent descending by the profile; and in VNAV the comparison is with the actual
  altitude, not the bottom of the procedure. At WSSS the STARs only have minimums:
  VNAV kept arrivals at 12,000 ft until 16 NM, the bot cleared them
  for the ILS far above the glidepath and they went around (WSSS 02: 6 go-arounds → 0,
  −750 → −130).
- **The shield no longer repeats** "descend to the ceiling" every cycle to an aircraft that already
  descends below the ceiling (KSEA: 39 repeated orders in 30 min → 1; neutral on
  score). The copilot also inherited this when delegating.
- The 6 tier 0 are momentary vectors below the MVA at LEMD south, an indirect
  consequence of different trajectories (a conflict takes the aircraft down to 4000 ft
  and the wind carries it toward the range). They are accepted for the overall improvement.

The following were discarded by measurement: predicting conflicts following the LNAV route instead of
a straight line (−38,040: the rest of the planner is calibrated with the
straight prediction and it stopped seeing arrivals leaving the airspace) and raising the
interval between parallel departures with the same initial track from
60 to 120 s (−12,510: fewer takeoffs and more losses).

## Limitations

- It still loses separation, although far less: about 1.4 times per hour on
  average in these five scenarios. Almost all at KLAX (holds at high levels,
  aircraft level against others descending on another runway's glidepath) and at LEMD
  south. At EDDM there remain departures climbing against vectored arrivals.
- At LEMD south there is still the occasional vector below the minimum altitude near the range.
- An aircraft can alternate between downwind and base several cycles in a row
  when the two "too high" criteria do not coincide.
- It does not use the `lineup` or `abort` orders: that is done by Tower in
  [Bot C](bot-c.md).
- Go-arounds follow the current heading, not the published procedure.

## File map

| Path | Contents |
|---|---|
| `src/assets/scripts/client/bot/botA/BotA.js` | Decision cycle and control of each aircraft |
| `src/assets/scripts/client/bot/botA/sequencing.js` | Landing sequence (simulated annealing) |
| `src/assets/scripts/client/bot/botA/arrivalPlanner.js` | Routes, pattern and descent profile |
| `src/assets/scripts/client/bot/botA/finalApproach.js` | Compression and spacing on final |
| `src/assets/scripts/client/bot/botA/conflictResolution.js` | Conflict detection and resolution |
| `src/assets/scripts/client/bot/botA/departureConvergence.js` | SIDs that converge after takeoff |
| `src/assets/scripts/client/bot/botA/botAParameters.js` | Parameters and tuning ranges |
| `bots/python/openscope_bots/tune_bot_a.py` | CMA-ES tuning |
| `bots/params/` | Tuned parameters |
