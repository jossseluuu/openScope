# Copilot

An assistant that works with you instead of replacing you: it warns, proposes instructions explaining why and, if you
want, takes charge of specific aircraft or whole sectors. Internally it uses the planner of [Bot C](../bots/bot-c.md):
each aircraft has a responsible agent (Tower, Entries, ILS, Departures…) with its own competences.

## Levels

In the options, *Copilot*, or with the command `copilot <level>`:

| Level | Command | What it does | Gives instructions? |
|---|---|---|---|
| Off | `copilot off` | Nothing (except what is delegated) | Only for what is delegated |
| Alerts | `copilot alerts` | Warns of STCA, TCAS RA, MSAW, APW and emergencies (once each) | No |
| Suggestions | `copilot suggest` | Proposes explained instructions: agent, urgency and reason. You type them | No |
| Acceptable suggestions | `copilot accept` | The same; **F4** accepts the first suggestion and **F6** dismisses it | When accepted |

A suggestion expires after 30 seconds and disappears if you give an instruction to that aircraft yourself.

## Delegation

It works at any level:

| Command | What it delegates |
|---|---|
| `delegate IBE1234` (`delegar`) | That aircraft |
| `delegate tower` / `torre` | Everything on the ground or less than 3000 ft above the airport |
| `delegate departures` / `salidas` | Departures above 3000 ft |
| `delegate arrivals` / `llegadas` | En-route arrivals |
| `delegate final` / `ils` | Arrivals on vectors and on final |
| `delegate approach` / `aproximacion` | Arrivals, final, coordination and separation |
| `delegate all` / `todo` | Everything: equivalent to `bot c` |
| `recover <same as above>` (`recuperar`) | Takes it back; `recover all` takes everything back |

If you give an instruction to an aircraft you delegated by callsign, it becomes yours again. A delegated sector stays
delegated until you take it back.

```mermaid
sequenceDiagram
    participant J as Controller
    participant C as CopilotController
    participant P as Bot C planner
    participant S as Simulator
    J->>C: delegate tower · copilot accept
    loop every 5 s
        C->>P: observation
        P-->>C: decisions with agent and reason
        C->>S: instructions for what is delegated (Tower)
        C-->>J: explained suggestions for the rest
    end
    J->>C: F4
    C->>S: suggested instruction
    J->>S: own instruction to IBE1234 (delegated)
    S-->>C: the aircraft returns to the controller
```

## Rules

- The copilot **does not act while a bot is running the airport** (`bot a`, `bot b`, `bot c`).
- All its instructions go through the safety shield and are recorded in the audit with origin `copilot`.
- It never suggests or gives altitude instructions to an aircraft in a TCAS RA.
- See the full scale in [automation levels](../bots/automatizacion.md).
