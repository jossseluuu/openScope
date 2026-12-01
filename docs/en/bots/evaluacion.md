# Bot evaluation

## Protocol

A change to a bot or to the engine is accepted only if it does not worsen the **total score** of this protocol:

- seeds 4 to 9;
- scenarios: LEMD north, LEMD south (wind 180/15), EDDM, LEMG and KLAX;
- 60 game minutes per episode, emergencies disabled;
- 30 episodes in total.

Judge by the score and not by the landings: one loss of separation (-200) wipes out about 20 movements
(+10 each). A single episode is not enough: it varies by ±1500 points from one seed to another.

```sh
node tools/sim/regression.js --bot A            # compares against bots/baselines/botA.json
node tools/sim/regression.js --bot A --quick    # 10 episodes (seeds 4-5), about 3 minutes
```

The simulator is deterministic: with the same code and the same seed the result is identical, so the
regression detects any change in behaviour. The GitHub Actions nightly runs it every night for
Bots A and C and opens an issue if they get worse. Details in [testing](../desarrollo/testing.md#bot-regression).

## Baselines (2026-11-28)

With the safety nets (STCA, TCAS, MSAW, APW) and the realistic level-off VEL-002 active:

| Bot | Score | Landings | Takeoffs | Losses of separation | Wake losses | Airspace violations | Tier 0 | TCAS RA |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A | -6250 | 519 | 534 | 46 | 10 | 0 | 6 | 11 |
| C | -8420 | 519 | 544 | 52 | 8 | 4 | 3 | 15 |

Bot A improvements of 2026-11-28 (Bot C inherits them too): no takeoff on a SID that merges with that of
another departure in the air, profile descent even when lower "at or above" restrictions remain, and the shield no
longer repeats the command to descend to the ceiling. Details and what was rejected in [bot-a.md](bot-a.md#results). The 6 tier 0
for Bot A are momentary vectors below the MVA at LEMD south; they were accepted for the overall improvement (the score already
deducts them).

Earlier baselines: 2026-11-26 (commit 34fd9866) A -10680 and C -9885; 2026-11-20 (commit 773063d0) A -3945 and
C -5980. The drop on 26-11 was not a bug: with `LEVEL_OFF_BAND_FT: 0` and `--safety-nets off` Bot A goes back to
exactly -3945. About -6300 points came from VEL-002 (aircraft level off at 1500 ft/min in the last
1000 ft, as in reality) and about -400 from the safety nets.

## Bot B

Bot B is also evaluated with a **gate** before PPO (`check_against_bot_a`): in 6 episodes of 30 minutes
(LEMD, LEMG, EDDM; traffic 0.5) it must land at least 80 % of what Bot A lands, with no more tier 0 and with at most
one extra tier 1 per episode. Final comparisons use 18 episodes because 6 give too much noise. Latest
result (2026-11-18/19): imitation lands 12 of 22 (55 %), so it does not pass yet.

## Measuring a change

1. Freeze a copy of the code per experiment if you are going to compare several variants at once (the
   `run-bot` processes read the sources live).
2. Run the full regression and compare with the baseline.
3. If it improves and is accepted, update the baseline (`--write-baseline`) in the same commit and put the table in the PR.
4. If it gets worse, note it in the list of rejected ideas ([limitations](limitaciones.md)) with the measured number.
