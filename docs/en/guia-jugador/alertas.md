# Collision alerts

The radar warns of conflicts before they happen, and the aircraft carry their own collision avoidance system.
They are switched on or off in the options: *Safety nets (STCA, TCAS, MSAW, APW)*.

## What you will see

| Label above the block | Colour | Meaning | What to do |
|---|---|---|---|
| `STCA` | amber | Two aircraft will lose separation in less than 2 minutes | Plan now: change level, heading or speed |
| `STCA` | red | They will lose it in less than 1 minute (or already have) | Act now |
| `TA` | amber | The aircraft's TCAS sees traffic nearby (traffic advisory) | Pass traffic information or separate |
| `RA` | red | The TCAS commands climb, descend or level off | **Do not give altitude instructions** until it reports "clear of conflict" |
| `MSAW` | red | It will go below the minimum altitude in 30 s | Make the aircraft climb |
| `APW` | red | It will enter a restricted area in 60 s | Turn or change level |

## The RA overrides the controller

With an RA, the crew follows the TCAS (ICAO Doc 4444 15.7.3):

1. It reports "TCAS RA, climb" (or *descend*, *level off*).
2. It climbs or descends at 1500 ft/min for as long as necessary.
3. It rejects any altitude instruction with "unable, TCAS RA".
4. When finished it reports "clear of conflict, returning to …" and goes back to the last cleared altitude.

## Scoring

- An RA costs **-150** points (once per encounter): it means separation had already failed.
- Giving an altitude instruction **contrary** to an RA costs **-300**.
- STCA, MSAW and APW do not score: they warn. What scores is the loss of separation, going below the minimum
  altitude or entering the restricted area.

Technical details: [safety nets](../motor/stca-tcas.md).
