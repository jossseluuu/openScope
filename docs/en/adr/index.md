# Architecture decisions (ADR)

Each decision that conditions the design is recorded in a short file using the
[MADR](https://adr.github.io/madr/) format: context, decision, alternatives and consequences. A decision is never
deleted: if it changes, another one that supersedes it is written and the old one is marked as *superseded*.

| ADR | Decision | Status |
|---|---|---|
| [0001](0001-docs-as-code.md) | Documentation as code in `docs/`, published with MkDocs and copied to the Wiki | accepted |
| [0002](0002-rulebook-lexicografico.md) | Rules with lexicographic priority (safety > separation > procedure > efficiency > environment) | accepted |
| [0003](0003-bot-b-python-puente-node.md) | Bot B trained in Python with a bridge to the Node simulator | accepted |
| [0004](0004-simulador-determinista.md) | Simulator deterministic per seed; random systems with their own generator | accepted |
| [0005](0005-validador-propio.md) | Own airport validator (JSON Schema + rules) instead of `@openscope/validator` | accepted |

Template for a new one: copy any of them and number it with the next free number.
