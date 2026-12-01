# Aircraft: life cycle and flight phases

Each aircraft is an `AircraftModel` (`aircraft/AircraftModel.js`). Its category (`arrival`, `departure` or
`overflight`) comes from the spawn pattern that created it. The phases are in `FLIGHT_PHASE`
(`constants/aircraftConstants.js`) and are changed by `updateFlightPhase()`.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> APRON: departure created on the apron
    APRON --> TAXI: taxi
    TAXI --> WAITING: reaches the holding point
    WAITING --> LINE_UP: lineup (optional, next in queue)
    WAITING --> TAKEOFF: takeoff
    LINE_UP --> TAKEOFF: takeoff
    WAITING --> REJECTED_TAKEOFF: abort
    LINE_UP --> REJECTED_TAKEOFF: abort
    TAKEOFF --> REJECTED_TAKEOFF: abort below V1
    REJECTED_TAKEOFF --> TAXI: vacates the runway and returns
    TAKEOFF --> CLIMB: airborne
    CLIMB --> CRUISE: reaches the cleared altitude
    CRUISE --> DESCENT: below the flight plan altitude
    [*] --> DESCENT: arrival created in the air
    DESCENT --> APPROACH: cleared and established on the localizer
    APPROACH --> LANDING: established on the final glidepath
    APPROACH --> DESCENT: missed approach (go-around), current heading and missed approach altitude
    LANDING --> [*]: ARRIVAL (+10)
    CLIMB --> [*]: leaves the airspace (DEPARTURE +10)
    DESCENT --> [*]: leaves all polygons (AIRSPACE_BUST -200)
```

## Notes

- **Emergency (squawk 7700):** it is not a phase. It is a state of arrivals (`EmergencyController`): it is
  drawn in red, has a deadline to land, rejects holds and descends expeditiously (rules
  [EMG-001 to EMG-004](../especificacion/operaciones.md)).
- **Rejected takeoff:** `abort` at the holding point, while lined up or during the takeoff roll below V1
  (0.9 × minimum speed). The aircraft brakes on the runway (`REJECTED_TAKEOFF`), taxis back and stays hidden
  until it is ready again ([DEP-002 to DEP-004](../especificacion/operaciones.md)).
- **Missed approach:** due to an unstabilized approach, an occupied runway at 200 ft or by order. The aircraft
  loses its approach clearance, keeps its heading, climbs to the missed approach altitude and returns to the
  `DESCENT` phase.
- **Holds:** they are managed by the FMS within the current phase. `FLIGHT_PHASE.HOLD` exists in the list but
  no code activates it (audit 2026-11-20).
- **Controllability:** an aircraft that leaves all airspace polygons (laterally or below the ground) stops
  being controllable and is removed.
- **Spawning:** every airborne aircraft passes `RealismController.checkSpawn` (separation margin and above the
  ground and the MVA) before appearing.
