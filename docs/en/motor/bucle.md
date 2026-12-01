# Simulation loop

On every frame (`requestAnimationFrame`) `App.update()` calls `updatePre()`, `updatePost()` and
`TimeKeeper.update()`. Game time advances according to `TimeKeeper` (with *timewarp* acceleration), so the
physics uses elapsed time, not the number of frames.

```mermaid
sequenceDiagram
    autonumber
    participant App as App.update()
    participant AC as AppController
    participant GC as GameController
    participant ARC as AircraftController
    participant AM as AircraftModel (each one)
    participant RC as RealismController
    participant BC as BotController
    participant AUD as AuditController
    participant CC as CanvasController
    participant TK as TimeKeeper

    App->>AC: updatePre()
    AC->>GC: update_pre()
    AC->>ARC: update()
    loop each aircraft
        ARC->>AM: update(): flight phase, target, physics, controllability
        ARC->>AM: updateWarning()
        ARC->>ARC: conflicts with the others (if not taxiing)
    end
    ARC->>RC: update(): separation, wake, runway, emergencies, automatic tower
    RC-->>GC: score events
    AC->>BC: update(): the active bot decides every 5 s and sends orders
    AC->>AUD: update(): samples the observation
    App->>AC: updatePost()
    AC->>CC: canvasUpdatePost(): draws the radar
    AC->>ARC: updateAircraftStrips()
    App->>TK: update(): advances the clock
```

## Physics of an aircraft

`AircraftModel.update()` does, in this order:

1. `updateFlightPhase()`: changes phase when the conditions are met (see [aircraft](aeronaves.md)).
2. `updateTarget()`: target heading, altitude and speed according to the autopilot (MCP) and the FMS.
3. `updatePhysics()`: turns, climbs or descends and accelerates toward the target with the type's
   performance, and moves the aircraft: true airspeed derived from indicated, plus the wind as a vector
   (`updateGroundSpeedPhysics`, rules [ATM-001 to ATM-003](../especificacion/unidades-atmosfera.md)).
4. Controllability: outside all airspace polygons it stops being controllable and is removed
   ([ASP-001](../especificacion/espacio-aereo-terreno.md)).

## Conflict detection

There are two levels:

- `AircraftConflict` (per pair, in `AircraftController`): current distance, warnings and violations for the
  interface.
- `RealismController`: checks every game second the rules of the regulatory profile (radar separation,
  final approach, wake, departure/arrival, parallels) and generates the score and *rulebook* events.

On top of both, the [safety nets](stca-tcas.md) (STCA, TCAS, MSAW, APW) predict and warn.
