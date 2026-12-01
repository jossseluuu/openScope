# Engine architecture

The simulator is a browser application (ES2015+ JavaScript compiled with Babel and Browserify) that can also
run without an interface in Node (*headless*) for the bots and the tests. The code is in
`src/assets/scripts/client/`; the data (airports, aircraft, airlines) in `assets/`.

## Main components

```mermaid
flowchart TB
    App["App.js<br/>requestAnimationFrame loop"] --> AC["AppController.js<br/>creates and coordinates the controllers"]

    subgraph Datos["Data (singletons)"]
        APC["AirportController<br/>current airport"]
        NAV["NavigationLibrary<br/>fixes, SID, STAR, airways"]
        SPC["SpawnPatternCollection"]
        SCH["SpawnScheduler<br/>generates traffic"]
        GC["GameController<br/>score and options"]
    end

    subgraph Simulación["Simulation"]
        ARC["AircraftController<br/>aircraft list and conflicts"]
        AM["AircraftModel<br/>physics, flight phase"]
        RC["RealismController<br/>separation, wake, emergencies"]
        ARC --> AM
        ARC --> RC
    end

    subgraph Control
        IC["InputController<br/>command line and mouse"]
        BC["BotController<br/>Bot A / B / C"]
        AUD["AuditController<br/>decision log"]
    end

    subgraph Presentación["Presentation"]
        CC["CanvasController<br/>radar"]
        UI["UiController, StripView,<br/>AirportGuide, Changelog"]
        AB["AuditBroadcaster →<br/>/bot-audit page"]
    end

    AC --> Datos
    AC --> Simulación
    AC --> Control
    AC --> Presentación
    IC -->|commands| ARC
    BC -->|BotApi: observation and orders| ARC
    AUD --> AB
    SCH -->|new aircraft| ARC
    RC -->|score events| GC
```

| Component | File | Responsibility |
|---|---|---|
| `App` | `App.js` | Loads the data, creates `AppController` and starts the per-frame loop |
| `AppController` | `AppController.js` | Creates the controllers and decides the update order; switches airport |
| `AirportController` | `airport/AirportController.js` | Current airport: runways, airspace, wind, terrain |
| `NavigationLibrary` | `navigationLibrary/NavigationLibrary.js` | The airport's fixes, procedures (SID/STAR) and airways |
| `SpawnScheduler` | `trafficGenerator/SpawnScheduler.js` | Creates aircraft according to the spawn patterns (and `arrivalSpawn`) |
| `AircraftController` | `aircraft/AircraftController.js` | Aircraft list, pairwise conflicts and realism |
| `AircraftModel` | `aircraft/AircraftModel.js` | One aircraft: flight phase, targets, physics, controllability |
| `RealismController` | `realism/RealismController.js` | Operational rules: separation, wake, runway, emergencies, automatic tower |
| `GameController` | `game/GameController.js` | Score (`GAME_EVENTS_POINT_VALUES`), game options |
| `InputController` | `InputController.js` | Player commands and mouse |
| `BotController` | `bot/BotController.js` | Runs the active bot and sends its orders as normal commands |
| `AuditController` | `audit/AuditController.js` | Records orders, score and steps to train Bot B |
| `CanvasController` | `canvas/CanvasController.js` | Draws the radar |

## Headless

`src/assets/scripts/headless/` contains `HeadlessSimulator` (the same engine without drawing) and
`RlEnvironment` (the reinforcement learning environment). `tools/sim/bootstrap.js` prepares Node: it installs a
seeded `Math.random` (the game is **deterministic**: same seed, same result), compiles with Babel on the fly
and simulates the minimal DOM. The Python bots talk to this simulator through a bridge
(`bots/python/openscope_sim/`).

See also: [simulation loop](bucle.md), [aircraft](aeronaves.md),
[command chain](comandos.md), [bot architecture](../bots/arquitectura.md).
