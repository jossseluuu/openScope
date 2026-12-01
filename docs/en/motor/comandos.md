# Command chain

A command from the player, a bot or (in the future) voice goes through the same chain. The bots have no
shortcuts: they can only give the orders a human controller would give.

```mermaid
flowchart LR
    J["Player<br/>(command line)"] --> IC[InputController]
    V["Voice / natural language<br/>(task #1)"] -.-> IC
    B["Bot A/B/C<br/>(BotController)"] --> API["BotApi.issueCommand"]
    IC --> CP["CommandParser<br/>alias → canonical command<br/>argument validation"]
    API --> CP
    CP --> ACMD["AircraftCommander.runCommands<br/>one method per command"]
    ACMD --> P["Pilot<br/>accepts or rejects, readback"]
    P --> MCP["ModeController (MCP)<br/>heading, altitude, speed"]
    P --> FMS["Fms<br/>route, SID/STAR, holds"]
    MCP --> AM[AircraftModel]
    FMS --> AM
    P -->|response| LOG["Radio log<br/>+ speech synthesis"]
    IC -->|AUDIT_EVENT.COMMAND_ISSUED| AUD[AuditController]
    API -->|AUDIT_EVENT.COMMAND_ISSUED| AUD
```

| Step | File | What it does |
|---|---|---|
| Input | `InputController.js` | Reads the line, identifies the aircraft by callsign |
| Parsing | `commands/parsers/CommandParser.js` | Splits commands and arguments; converts aliases (`fh`, `dm`…) into the canonical name from `aircraftCommandMap.js`; validates |
| Execution | `aircraft/AircraftCommander.js` | One method per command (heading, altitude, ILS, takeoff…) |
| Pilot | `aircraft/Pilot/Pilot.js` | Decides whether it can comply (e.g. does not accept a hold during an emergency) and generates the readback |
| Guidance | `aircraft/ModeControl/`, `aircraft/FlightManagementSystem/` | Autopilot modes and route |

Every accepted or rejected order is recorded in the audit (`AUDIT_EVENT.COMMAND_ISSUED`) with its origin
(`player`, `bot A`…), which feeds the `/bot-audit` page and the training data for Bot B.

The command reference is in [commands](../guia-jugador/comandos.md),
[aircraft commands](../guia-jugador/comandos-aeronave.md) and [radar commands](../guia-jugador/comandos-radar.md).
