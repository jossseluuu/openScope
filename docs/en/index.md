# openScope (fork): documentation

HTML5 air traffic control simulator, an independent fork of [openScope](https://github.com/openscope/openscope) ([origin and license](https://github.com/jossseluuu/openScope/blob/main/NOTICE)),
with three main additions:

- **Automatic controllers (bots)** that run a whole airport (arrivals, approach, landing,
  taxi, takeoff and departure) using only the instructions available to a human controller: Bot A (expert rules and
  metaheuristics), Bot B (reinforcement learning) and Bot C (specialist agents with supervisors).
- **Operational realism** with regulatory profiles per airport (EASA/RECAT-EU, FAA, ICAO), emergencies and a
  score aligned with real priorities: safety > separation > procedures > efficiency.
- **Updated Spanish airports** with real AIRAC data (LEMD, LEMG).

[Play in the browser](https://jossseluuu.github.io/openScope/){ .md-button .md-button--primary }
[Code on GitHub](https://github.com/jossseluuu/openScope){ .md-button }

## Where to start

| I want to… | Page |
|---|---|
| Play and learn the commands | [Commands](guia-jugador/comandos.md), [aircraft commands](guia-jugador/comandos-aeronave.md) |
| Understand the score | [Score](guia-jugador/puntuacion.md), [scoring rules](especificacion/puntuacion.md) |
| See how the engine works | [Architecture](motor/arquitectura.md), [loop](motor/bucle.md), [aircraft](motor/aeronaves.md) |
| Look up a constant or a rule | [Specification sheet](especificacion/index.md) |
| Understand the bots | [Bots](bots/index.md), [reasoning model](bots/razonamiento.md), [command matrix](bots/matriz-comandos.md) |
| Create or fix an airport | [Format](aeropuertos/formato-aeropuerto.md), [validator](aeropuertos/validador.md) |
| Contribute | [Testing](desarrollo/testing.md), [CI/CD](desarrollo/ci.md), [how to document](desarrollo/documentar.md) |

## Project status

Pending work is tracked in the GitHub *issues* (there are templates for bugs, enhancements, airports,
bot regressions and documentation) and published changes in `CHANGELOG.md`. Architecture decisions
are recorded in [Decisions (ADR)](adr/index.md).

!!! note "Language"
    The documentation is available in English and Spanish: use the language selector at the top of the page.
