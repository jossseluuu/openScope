# Automation levels

A common scale for the bots and the [copilot](../guia-jugador/copiloto.md): who decides and who executes at each level.

| Level | Name | Who decides | Who executes | Where it exists |
|:-:|---|---|---|---|
| 0 | Manual | Player | Player | Normal game |
| 1 | Alerts | Player; the system alerts | Player | Copilot ("alerts" level), STCA/TCAS (#3) |
| 2 | Explained suggestions | The system proposes and explains why | The player types the order | Copilot ("suggestions only") |
| 3 | Acceptable suggestions | The system proposes | The player accepts with a key | Copilot |
| 4 | Task delegation | The system, on the aircraft handed over | The system | Copilot (`delegate IBE123`) |
| 5 | Sector or phase delegation | The system, in Tower, Departures, Approach or Final | The system | Copilot (`delegate tower`), Bot C agents |
| 6 | Fully automatic | Bot A, B or C | The bot | `bot a`, `bot b`, `bot c` |

## Rules common to all levels

- The **safety shield** acts at any level with a system (3 to 6): no automatic order may
  bypass the action mask.
- Every automatic order is recorded with its **reason** in the audit.
- Automatic orders use the same [command chain](../motor/comandos.md) as the player.
- A TCAS RA (#3) overrides any order: no level may suggest or give a contrary order.

## Relationship with Bot C

Level 5 is exactly what Bot C's agents do with each sector: if the player delegates Tower, the
Tower agent handles those aircraft with the same competencies as in [Bot C](bot-c.md). Delegating all
sectors is equivalent to `bot c`.
