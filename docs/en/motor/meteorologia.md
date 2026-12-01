# Dynamic weather

The weather changes during the game and affects aircraft, the runways in use, landing minima and the decisions
of the controller and the bots. It lives in `src/assets/scripts/client/weather/`: the pure logic in
`weatherLogic.js` (tested in `test/weather/weatherLogic.spec.js`) and its integration in
`WeatherController.js`, which the `RealismController` runs every game second. Rules and values:
[MET-001 to MET-011](../especificacion/meteorologia.md).

| Mode | Where it is the default | What it does |
|---|---|---|
| **Static** | Headless (bots, regression, training) | The airport's fixed wind, growing 2 % per 1000 ft (original behavior) |
| **Dynamic** | Browser | Layered wind that evolves, gusts, fog with LVP, moving thunderstorms, runway changes |

Dynamic weather has its own random generator (seed + 8800): turning it on or off does not change the traffic.
In headless it is enabled with `--weather dynamic` (or `reset(..., { weather: 'dynamic' })`); the bot
regression keeps using the static mode so that its results are comparable.

```mermaid
flowchart LR
    subgraph WC["WeatherController (every second)"]
        W["Surface wind<br/>random walk per minute + gusts"]
        P["Layered profile<br/>(MET-002)"]
        F["Fog<br/>visibility, ceiling, LVP"]
        C["Thunderstorms<br/>form, grow, move, die"]
    end
    W --> P --> AM["AirportModel.windProfile<br/>(aircraft physics)"]
    W --> RC{"Runways out of limits?"}
    RC -->|yes| SW["Configuration change<br/>+ spawn patterns (no burst)"]
    F --> MIN["Minima at the DH<br/>missed approach / diversion"]
    F --> LVP["LVP: final at 4 NM"]
    C --> CB["CB warning, deviation request,<br/>WEATHER_PENETRATION"]
    C --> BOT["Restricted zones for the bots"]
    WC --> METAR["metar / atis command"]
```

## Wind

- **Layered profile:** from the surface wind, speed increases and direction veers to the right with altitude
  (about 20° in the first 2000 ft, up to 45° aloft; about 55 kt at FL300 with 10 kt at the surface).
- **Evolution:** every minute the direction and speed change slightly, never drifting more than 40° and 10 kt
  from the initial wind. From 15 kt there are additional gusts of 5 to 15 kt.
- **Runway change:** if the wind takes the runways in use beyond their limits (tailwind 5 kt, crosswind 20 kt,
  with a 2 kt margin), the airport switches to the preferred configuration that complies. The spawn patterns
  are changed without a traffic burst: the new ones start being scheduled from that moment
  (`SpawnScheduler.switchSpawnPatterns`).

## Visibility and fog

- Fog episodes according to the airport's climatology (5 % per hour by default): visibility drops to
  150-800 m within a quarter of an hour, stays for 30 to 60 minutes and then lifts.
- **LVP** with RVR below 550 m or ceiling below 200 ft: the minimum separation on final rises to 4 NM.
- **Minima:** at the decision height, the aircraft needs an approach category that the runway and the aircraft
  can fly with that RVR (CAT I 550 m, CAT II 300 m, CAT IIIA 175 m, CAT IIIB 50 m). If there is none, missed
  approach; after two weather-related missed approaches, it diverts to its alternate (`DIVERSION`, -50).
- Category of each runway: optional `ilsCategory` field in the JSON (`["IIIB", "I"]`); without it, a runway with
  an ILS is CAT I. Commercial aircraft fly up to CAT IIIA; light aircraft, CAT I.

## Thunderstorms

- They form 15-40 NM from the airport (15 % per hour by default, at most four at a time), with a radius of 3 to
  6 NM and a top between FL300 and FL450. They move with the wind at 10 000 ft, grow over 15 minutes and live
  for 45 to 90.
- On the radar they are drawn as echoes (amber below intensity 3, red from 3 up) with their top.
- An aircraft that is about to enter, in less than 60 s, a cell of intensity 3 or more, below its top, requests a
  deviation and shows `CB` in red. If it enters: `WEATHER_PENETRATION` (-100).
- For the bots, each cell is one more restricted zone (with a 1 NM margin), so Bot A avoids them with the same
  logic as restricted zones.

## METAR

The `metar` (or `atis`) command shows the airport's METAR: wind with gusts, visibility (`FG`, `BR`), nearby
thunderstorms (`VCTS`), ceiling, temperature and QNH.

## Climatology per airport

Optional block in the airport JSON (checked by the [validator](../aeropuertos/validador.md)):

```json
"weather": {
    "climatology": {
        "fogPerHour": 0.08,
        "thunderstormsPerHour": 0.2,
        "temperature": 18
    }
}
```

## Bot observation

`airport.weather` adds `{ mode, visibility, ceiling, isLowVisibility, gust, cells }`, and the active cells are
added to `airport.restrictedAreas`. **It is not yet in the Bot B encoding** (features v7): it enters in version
8.
