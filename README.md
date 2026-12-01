<p align="center">
  <img src="docs/en/images/brand/banner.jpg" alt="openScope fork: a radar scope over an airport with aircraft and their data tags" width="100%">
</p>

<h1 align="center">
  <img src="docs/en/images/brand/logo.png" alt="" width="40" align="center">
  openScope (fork) — air traffic control simulator with AI controllers
</h1>

[![Tests](https://github.com/jossseluuu/openScope/actions/workflows/test.yml/badge.svg?branch=develop)](https://github.com/jossseluuu/openScope/actions/workflows/test.yml)
[![Build](https://github.com/jossseluuu/openScope/actions/workflows/build.yml/badge.svg?branch=develop)](https://github.com/jossseluuu/openScope/actions/workflows/build.yml)
[![Pages](https://github.com/jossseluuu/openScope/actions/workflows/pages.yml/badge.svg)](https://jossseluuu.github.io/openScope/)
[![CodeQL](https://github.com/jossseluuu/openScope/actions/workflows/codeql.yml/badge.svg?branch=develop)](https://github.com/jossseluuu/openScope/actions/workflows/codeql.yml)
[![License: Apache-2.0 AND MIT](https://img.shields.io/badge/license-Apache--2.0%20AND%20MIT-blue.svg)](NOTICE)
[![Docs: EN | ES](https://img.shields.io/badge/docs-EN%20%7C%20ES-informational.svg)](https://jossseluuu.github.io/openScope/docs/)
[![Fork of openScope](https://img.shields.io/badge/fork%20of-openscope%2Fopenscope-lightgrey.svg)](https://github.com/openscope/openscope)

**[▶ Play in the browser](https://jossseluuu.github.io/openScope/)** ·
**[📖 Documentation](https://jossseluuu.github.io/openScope/docs/)** ·
**[📖 Documentación en español](https://jossseluuu.github.io/openScope/docs/es/)** ·
**[📝 Changelog](CHANGELOG.md)**

An HTML5 air traffic control simulator where **AI controllers run an entire airport** — arrivals, approach,
landing, taxi, takeoff and departure — using only the instructions a human controller can give, under real
ICAO, EASA and FAA separation rules. Airports are built from the current AIP.

> [!NOTE]
> This is an **independent fork of [openScope](https://github.com/openscope/openscope)**, created by Jon Ross and
> the openScope community. It is not the official project and its authors do not endorse it. Origin and
> licensing: [NOTICE](NOTICE).

![Bot A controlling Madrid-Barajas (LEMD) in north configuration](docs/en/images/screenshots/lemd-bot-a.png)
<sub>Bot A in control of Madrid-Barajas (LEMD), north configuration. Its instructions appear in the log at the bottom left.</sub>

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [The bots](#the-bots)
- [Documentation](#documentation)
- [Project layout](#project-layout)
- [Contributing](#contributing)
- [Security, conduct and privacy](#security-conduct-and-privacy)
- [Citing](#citing)
- [Credits and license](#credits-and-license)

## Features

- **Three AI controllers** that only use the player's commands — no shortcuts:
  - **Bot A**: expert rules and metaheuristics, tuned with CMA-ES.
  - **Bot B**: reinforcement learning (PPO), exported to ONNX to run in the browser.
  - **Bot C**: specialist agents (inbound, ILS, tower, departures, separation) with supervisors that audit
    every instruction.
- **Realism layer**: per-airport regulatory profiles (EASA/RECAT-EU, FAA, ICAO), radar and wake turbulence
  separation, parallel approaches, terrain and minimum vectoring altitudes, squawk 7700 emergencies.
- **Safety nets**: STCA, TCAS II (TA/RA), MSAW and APW.
- **Dynamic weather**: layered wind with gusts and runway changes, fog and low visibility procedures, moving
  thunderstorms, `metar` and `atis` commands.
- **Airports from the current AIP**: Madrid-Barajas (LEMD), Málaga (LEMG), Palma (LEPA), Barcelona (LEBL),
  Bilbao (LEBB), Paris-CDG (LFPG), plus EHAM, WSSS and VHHH rebuilt from scratch — and 70+ airports inherited
  from openScope.
- **Copilot, voice and natural language**: delegate aircraft or whole sectors, speak commands (English and
  Spanish) or type them in plain language.
- **Headless simulator**: deterministic and faster than real time, driven from Python as a Gymnasium-style
  environment for training and evaluation.
- **Auditable**: a live audit page shows every aircraft, every bot decision and every point of the score.

## Screenshots

| Bot A at Madrid-Barajas | Live bot audit |
|---|---|
| ![Bot A controlling LEMD](docs/en/images/screenshots/lemd-bot-a.png) | ![Bot audit page](docs/en/images/screenshots/bot-audit.png) |
| The radar scope with Bot A in control. | The audit page (`audit` command): aircraft, decisions, supervision, score and spawns. |

## Getting started

**Just play:** open <https://jossseluuu.github.io/openScope/>. New to ATC? Start the tutorial from the menu and
read the [command reference](https://jossseluuu.github.io/openScope/docs/guia-jugador/comandos/).

**Run it locally** — requirements: [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) 22 or later.

```bash
git clone https://github.com/jossseluuu/openScope.git
cd openScope
npm install
npm run build
npm run start      # http://localhost:3003
```

Useful scripts:

| Command | What it does |
|---|---|
| `npm test` | Unit tests (AVA) with coverage |
| `npm run test:headless` | Flies Bot A at 5 reference airports in the headless simulator |
| `npm run test:bots` | Quick bot regression against the baselines |
| `npm run test:e2e` | Browser test (Playwright, needs `npm run build`) |
| `npm run validate:assets` | Validates airports, aircraft and airlines |
| `npm run docs:generate` | Regenerates the generated documentation pages (EN + ES) |

More tools: [tools/README.md](tools/README.md).

## The bots

In the game, type `bot a`, `bot b` or `bot c` in the command bar to hand control to a bot, and `bot off` to take
it back. Type `audit` to open the audit page.

| Bot | Approach | Read more |
|---|---|---|
| Bot A | Expert rules + metaheuristics (CMA-ES tuning) | [bot-a](https://jossseluuu.github.io/openScope/docs/bots/bot-a/) |
| Bot B | Reinforcement learning (PPO, imitation warm start), ONNX in the browser | [bot-b](https://jossseluuu.github.io/openScope/docs/bots/bot-b/) |
| Bot C | Specialist agents with supervisors | [bot-c](https://jossseluuu.github.io/openScope/docs/bots/bot-c/) |

They are evaluated with a fixed 30-episode protocol and judged by the total score
([evaluation](https://jossseluuu.github.io/openScope/docs/bots/evaluacion/)).

## Documentation

The documentation is published in **English** (<https://jossseluuu.github.io/openScope/docs/>) and **Spanish**
(<https://jossseluuu.github.io/openScope/docs/es/>), with a language selector on every page. Its sources are
[`docs/en/`](docs/en/index.md) and [`docs/es/`](docs/es/index.md), with the same tree in both languages.

| I want to… | Page |
|---|---|
| Play and learn the commands | [Commands](https://jossseluuu.github.io/openScope/docs/guia-jugador/comandos/), [scoring](https://jossseluuu.github.io/openScope/docs/guia-jugador/puntuacion/) |
| Understand the engine | [Architecture](https://jossseluuu.github.io/openScope/docs/motor/arquitectura/) |
| Look up a constant or a rule | [Specification sheet](https://jossseluuu.github.io/openScope/docs/especificacion/) |
| Understand the bots | [Bots](https://jossseluuu.github.io/openScope/docs/bots/) |
| Build or fix an airport | [Build an airport from the AIP](https://jossseluuu.github.io/openScope/docs/aeropuertos/crear-aeropuerto/) |
| Contribute | [Testing](https://jossseluuu.github.io/openScope/docs/desarrollo/testing/), [CI/CD](https://jossseluuu.github.io/openScope/docs/desarrollo/ci/) |

## Project layout

```text
assets/          airports, aircraft and airlines (JSON) and terrain
bots/            Python side of the bots (training, evaluation), baselines and models
docs/en, docs/es documentation (MkDocs), same tree in both languages
src/             simulator source (client engine, templates, styles, local server)
test/            unit tests (AVA) and browser tests (Playwright)
tools/           build tasks, headless simulator, validators, documentation generators
.github/         issue and PR templates, workflows, labels, security policy, code of conduct
```

## Contributing

Contributions are welcome — code, airports, documentation, translations or testing. The workflow is a GitHub
fork and a pull request against **`develop`**; no access request is needed. Read
[CONTRIBUTING.md](CONTRIBUTING.md) for the process, checks and conventions, and open issues with the
[templates](https://github.com/jossseluuu/openScope/issues/new/choose).

## Security, conduct and privacy

- **Security:** report vulnerabilities privately, see the [security policy](.github/SECURITY.md).
- **Conduct:** everyone taking part follows the [code of conduct](.github/CODE_OF_CONDUCT.md).
- **Privacy:** the game collects no personal data. Optional Google Analytics 4 is loaded only after the visitor
  accepts cookies ([privacy and cookies](https://jossseluuu.github.io/openScope/docs/guia-jugador/privacidad/)).

## Citing

If you use this simulator or its bots in academic work, please cite it: GitHub's **"Cite this repository"**
button uses [CITATION.cff](CITATION.cff).

## Credits and license

openScope was created by Jon Ross in 2014 and maintained by Erik Quinn, Nate Geslin and many other contributors.
Their work is the foundation of this project, and its full history is kept in this repository.

- Code that comes from openScope: **MIT License** — [LICENSE-MIT](LICENSE-MIT).
- Changes and new code of this fork: **Apache License 2.0** — [LICENSE](LICENSE).
- Details, origin and attribution: [NOTICE](NOTICE).
