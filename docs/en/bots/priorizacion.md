# Task prioritization

## The principle: lexicographic order

Rules are grouped into levels ([ADR 0002](../adr/0002-rulebook-lexicografico.md),
[SCO-001](../especificacion/puntuacion.md)). A higher level always prevails: no amount of efficiency
makes up for a loss of separation.

| Level | Name | Example rules | Typical penalty |
|:-:|---|---|---|
| 0 | Safety | Runway incursion, collision with terrain, below the minimum altitude | -500 / -1000 / -150 |
| 1 | Separation | Loss of radar separation, separation on final, wake, departure with a close arrival, emergency past deadline | -200 / -100 / -300 |
| 2 | Procedure | Runway outside wind limits, unjustified takeoff cancellation | -5 to -75 / -50 |
| 3 | Efficiency | Go-arounds, holds, miles flown | -50 |
| 4 | Environment and workload | Fuel, CO₂, number of orders | (metrics, no points) |

## How it translates into the bots

1. **Task order in the cycle** ([reasoning](razonamiento.md)): safety, conflicts, restricted
   areas, departures, climbs, arrivals. Since each aircraft receives at most one order per cycle, a
   higher-priority task occupies the aircraft before a lower-priority one.
2. **Choice of maneuver** in a conflict: among those that separate, the lowest-cost one (first stop a
   climb or descent, then another level, then a turn); before moving an aircraft in an emergency, all
   of the other aircraft's maneuvers are tried.
3. **Landing sequence:** in order of arrival (*first come, first served*), with a maximum shift
   of 2 positions to improve the total, and emergencies ahead of everything not yet on the localizer.
4. **Departures:** the runway is reserved for an emergency that is going to land; between departures, wake separation
   and 45° divergence for the one-minute interval.

## What wins when two objectives collide

| Conflict | Winner | Why |
|---|---|---|
| Landing earlier vs. maintaining separation | Separation | Level 1 vs. level 3 |
| Emergency vs. separation with a third aircraft | Separation, but the other aircraft is moved first | Both are level 1; the emergency has priority in the sequence |
| Departing on time vs. an arrival at 2 NM | Wait | Departure/arrival separation ([SEP-007](../especificacion/separacion.md)) |
| Noise (preferential runway) vs. tailwind | Change configuration | Wind limit ([DEP-001](../especificacion/operaciones.md)) |
| Saving miles vs. respecting an airspace floor | Floor | Leaving the airspace is AIRSPACE_BUST (-200) |
