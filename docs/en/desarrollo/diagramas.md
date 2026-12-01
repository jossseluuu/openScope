# Diagrams

Diagrams are written in [Mermaid](https://mermaid.js.org/), inside ` ```mermaid ` code blocks. GitHub, MkDocs
Material and the Wiki render them directly, and they are reviewed in PRs like any other text. CI checks that
all of them can be rendered.

## Rules

- Allowed types: `flowchart` (structure and flows), `sequenceDiagram` (interaction over time),
  `stateDiagram-v2` (states), `classDiagram`/`erDiagram` (data models) and `gantt` (planning).
- In the nodes, use the real names of files, classes and methods (`AircraftController`, `BotA.decide`), so
  they can be searched for in the code.
- About 25 nodes at most; if it grows larger, split it into two diagrams.
- No fixed colors (`style`, `classDef` with colors): the light and dark themes render them well on their own.
- Text in the language of the page (English in `docs/en/`, Spanish in `docs/es/`); `<br/>` to split long
  lines inside a node.
- Each diagram goes in the page that explains what it represents, with a paragraph before it saying what is
  shown.

## Existing diagrams

| Diagram | Type | Page |
|---|---|---|
| Engine architecture | flowchart | [motor/arquitectura](../motor/arquitectura.md) |
| Simulation loop | sequenceDiagram | [motor/bucle](../motor/bucle.md) |
| Flight phases | stateDiagram-v2 | [motor/aeronaves](../motor/aeronaves.md) |
| Command chain | flowchart | [motor/comandos](../motor/comandos.md) |
| Validation of an airport | flowchart | [aeropuertos/validador](../aeropuertos/validador.md) |
| TCAS states | stateDiagram-v2 | [motor/stca-tcas](../motor/stca-tcas.md) |
| Encounter with coordinated RA | sequenceDiagram | [motor/stca-tcas](../motor/stca-tcas.md) |
| Dynamic weather flow | flowchart | [motor/meteorologia](../motor/meteorologia.md) |
| Voice: from microphone to command | sequenceDiagram | [guia-jugador/voz](../guia-jugador/voz.md) |
| Copilot: suggestions and delegation | sequenceDiagram | [guia-jugador/copiloto](../guia-jugador/copiloto.md) |
| Bot architecture | flowchart | [bots/arquitectura](../bots/arquitectura.md) |
| Bot A reasoning per cycle | flowchart | [bots/razonamiento](../bots/razonamiento.md) |
| Bot B training | flowchart | [bots/arquitectura](../bots/arquitectura.md) |
| CI/CD | flowchart | [desarrollo/ci](ci.md) |
| Documentation sources | flowchart | [desarrollo/documentar](documentar.md) |

## Check locally

```sh
npm run docs:mermaid
```

It extracts each Mermaid block from `docs/` and renders it with `@mermaid-js/mermaid-cli`; it fails with the
page and the error if any has broken syntax.
