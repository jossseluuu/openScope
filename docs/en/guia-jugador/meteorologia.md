# Weather

In the options, *Weather*: **Dynamic** (default) or **Static** (fixed wind, like the original openScope).

## What changes with dynamic weather

- **The wind changes** gradually, stronger and veered with altitude. In strong wind there are **gusts**.
- **Runway changes:** if the wind takes the runways out of limits, the airport changes configuration; you will see
  it in the log. Arrivals already airborne keep their route: reassign them the new runway.
- **Fog:** visibility can drop to a few hundred metres. With **LVP** (low visibility procedures; RVR below 550 m)
  leave at least **4 NM** between arrivals on final. If visibility is below the runway minima, the aircraft will go
  around at the decision height; after two, it will go to its alternate (-50).
- **Thunderstorms:** they appear as amber or red echoes with their top (`CB FL380`). Do not put aircraft into the
  red ones below their top: the pilot will request a deviation (`CB` in red above the block) and, if it enters, -100.

## Commands

| Command | What it does |
|---|---|
| `metar` or `atis` | Shows the airport's current METAR and warns if LVP are in force |

Technical details: [dynamic weather](../motor/meteorologia.md).
