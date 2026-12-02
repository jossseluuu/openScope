<p align="center">
  <img src="docs/en/images/brand/banner.jpg" alt="openScope fork: a radar scope over an airport with aircraft and their data tags" width="100%">
</p>

<h1 align="center">
  openScope — Air Traffic Control (ATC) Simulator with AI Controllers and more Features
</h1>

[![License: Apache-2.0 and MIT](https://img.shields.io/badge/license-Apache--2.0%20AND%20MIT-blue.svg)](NOTICE)
[![Docs: English/Spanish](https://img.shields.io/badge/docs-EN%20%7C%20ES-informational.svg)](https://jossseluuu.github.io/openScope/docs/)
[![Fork of openScope](https://img.shields.io/badge/fork%20of-openscope%2Fopenscope-lightgrey.svg)](https://github.com/openscope/openscope)

**[▶ Play in the browser](https://jossseluuu.github.io/openScope/)** ·
**[📖 Documentation](https://jossseluuu.github.io/openScope/docs/)** ·
**[📖 Documentación en español](https://jossseluuu.github.io/openScope/docs/es/)** ·
**[📝 Changelog](CHANGELOG.md)**

openScope is an HTML5 Air Traffic Control (ATC) Simulator where **AI controllers run an entire airport** (arrivals, approach, landing, taxi, takeoff and departure) using only the instructions a human controller can give, under real ICAO, EASA and FAA rules. Airports are also built from the real and current AIP.

> [!NOTE]
> This is an **independent fork of [openScope](https://github.com/openscope/openscope)**,originally created by Jon Ross and maintained by the openScope community. It is an independent project and is not endorsed by the upstream authors. See [NOTICE](NOTICE) for attribution and licensing details.

---
## ✨ What makes this fork different?

While keeping the core browser experience of openScope, this fork introduces a **full aviation realism engine**, **three distinct AI architectures**, and a **fast Python Gymnasium environment** for training and benchmarking:

* **🤖 Zero-Cheat AI Controllers:** Bots interact exclusively through standard player ATC commands — no hidden state manipulation or physics shortcuts.
* **🛫 Real-World Aviation & Safety Nets:** Per-airport regulatory profiles (**EASA/RECAT-EU**, **FAA**, **ICAO**), wake turbulence separation, parallel ILS approaches, minimum vectoring altitudes (MVA), squawk `7700` emergencies, and active safety nets (**STCA**, **TCAS II TA/RA**, **MSAW**, **APW**).
* **🌦️ Dynamic Weather & Operations:** Layered wind with gusts triggering runway configuration changes, fog/Low Visibility Procedures (LVP), moving thunderstorm cells, and live `metar` / `atis` commands.
* **🗺️ AIP-Accurate Airports:** Rebuilt from scratch using current Aeronautical Information Publications (AIP) for **LEMD** (Madrid), **LEMG** (Málaga), **LEPA** (Palma), **LEBL** (Barcelona), **LEBB** (Bilbao), **LFPG** (Paris-CDG), **EHAM** (Amsterdam), **WSSS** (Singapore), and **VHHH** (Hong Kong) — plus **70+ classic openScope airports**.
* **🎙️ Voice, Natural Language & Copilot:** Delegate individual flights or entire sectors to the AI, or issue commands via voice/plain text in **English and Spanish**.
* **🔍 Full Live Observability:** Built-in real-time audit dashboard (`audit`) breaking down every aircraft state, bot decision, supervisor intervention, and score event.

---

## 👀 In Action

| Autonomous Radar Control (LEMD) | Real-Time Decision & Score Audit (`audit`) |
| :---: | :---: |
| ![Bot A controlling Madrid-Barajas](docs/en/images/screenshots/lemd-bot-a.png) | ![Live bot audit page](docs/en/images/screenshots/bot-audit.png) |
| *Bot A managing Madrid-Barajas (LEMD) in north configuration; issued clearances appear in the bottom-left log.* | *Live audit view inspecting active traffic, AI reasoning, safety supervision, and scoring breakdown.* |

## Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [The AI Controllers and Research Environment](#-the-ai-controllers-and-research-environment)
- [Getting Started](#-getting-started)
- [Documentation](#-documentation)
- [Repository Structure](#-repository-structure)
- [Contributing](#-contributing)
- [Security, Conduct and Privacy](#-security-conduct-and-privacy)
- [Citing](#️-citing)
- [Credits and License](#️-credits-and-license)

## ✅ Features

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

## 🧑‍💻 Screenshots

| Bot A at Madrid-Barajas | Live Bot Audit |
|---|---|
| ![Bot A controlling LEMD](docs/en/images/screenshots/lemd-bot-a.png) | ![Bot audit page](docs/en/images/screenshots/bot-audit.png) |
| The radar scope with Bot A in control. | The audit page (`audit` command): aircraft, decisions, supervision, score and spawns. |

## 🧠 The AI Controllers and Research Environment

In the game, type `bot a`, `bot b` or `bot c` in the command bar to hand control to a bot, and `bot off` to take
it back. Type `audit` to open the audit page.

| Controller | Architecture | Key Characteristics | Deep Dive |
| :--- | :--- | :--- | :--- |
| **Bot A** | **Expert Rules + Metaheuristics** | Deterministic domain heuristics tuned via **CMA-ES** optimization. High reliability across complex airspaces. | [Bot A Docs →](https://jossseluuu.github.io/openScope/docs/bots/bot-a/) |
| **Bot B** | **Deep Reinforcement Learning** | Trained with **PPO** (with imitation learning warm-start) and exported to **ONNX** for client-side browser inference. | [Bot B Docs →](https://jossseluuu.github.io/openScope/docs/bots/bot-b/) |
| **Bot C** | **Multi-Agent + Supervisors** | Specialized sub-agents (*Inbound, ILS, Tower, Departures, Separator*) governed by safety supervisors auditing every command. | [Bot C Docs →](https://jossseluuu.github.io/openScope/docs/bots/bot-c/) |

### Headless Simulator & Benchmarking
* **Gymnasium-Compatible Python API:** Run deterministic simulations faster than real time (`bots/` & `tools/`) to train RL policies or test heuristic parameters.
* **Standardized Benchmark:** All controllers are evaluated under a fixed **30-episode protocol** scored on throughput, safety violations, and efficiency ([Evaluation Protocol](https://jossseluuu.github.io/openScope/docs/bots/evaluacion/)).

## 🚀 Getting Started

### Option 1: Play Immediately (No Installation)
Open **[jossseluuu.github.io/openScope](https://jossseluuu.github.io/openScope/)** in any browser.
* New to ATC? Launch the interactive tutorial from the main menu and keep the [Command Reference](https://jossseluuu.github.io/openScope/docs/guia-jugador/comandos/) handy.

### Option 2: Run Locally
**Prerequisites:** [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) **v22+**

```bash
git clone [https://github.com/jossseluuu/openScope.git](https://github.com/jossseluuu/openScope.git)
cd openScope
npm install
npm run build
npm start                      # Opens at http://localhost:3003
npm test                       # Run unit tests (AVA) with code coverage
npm run test:headless          # Benchmark Bot A across 5 reference airports in headless mode
npm run test:bots              # Run quick bot regression tests against stored baselines
npm run test:e2e               # Run browser end-to-end tests with Playwright (requires npm run build)
npm run validate:assets        # Validate airport, aircraft, and airline JSON schemas
npm run docs:generate          # Regenerate bilingual (EN + ES) specification documentation
```

## 📄 Documentation

Full bilingual documentation is available in **English** (<https://jossseluuu.github.io/openScope/docs/>) and **Spanish** (<https://jossseluuu.github.io/openScope/docs/es/>) (switchable from any page):

| Goal | Guide |
|---|---|
| Learn to play & control traffic | [Command Reference](https://jossseluuu.github.io/openScope/docs/guia-jugador/comandos/) · [Scoring System](https://jossseluuu.github.io/openScope/docs/guia-jugador/puntuacion/) |
| Explore Simulation Internals | [Engine Architecture](https://jossseluuu.github.io/openScope/docs/motor/arquitectura/) · [Technical Specification](https://jossseluuu.github.io/openScope/docs/especificacion/)|
| Study or Train the AI Bots | [Bots Overview](https://jossseluuu.github.io/openScope/docs/bots/) |
| Create or Update an Airport | [Building Airports from AIP](https://jossseluuu.github.io/openScope/docs/aeropuertos/crear-aeropuerto/) |
| Contribute to Codebase | [Testing Guide](https://jossseluuu.github.io/openScope/docs/desarrollo/testing/) · [CI/CD Pipelines](https://jossseluuu.github.io/openScope/docs/desarrollo/ci/) |

## 📁 Repository Structure

```text
openScope/
├── assets/          # Airport definitions (AIP), aircraft performance, airlines & terrain
├── bots/            # Python RL training, evaluation harnesses, baselines & ONNX models
├── docs/            # Bilingual MkDocs documentation (docs/en & docs/es)
├── src/             # Simulator client engine, UI templates, styles & local server
├── test/            # Unit tests (AVA) and browser E2E suites (Playwright)
├── tools/           # Headless simulator runner, build scripts, asset validators & doc generators
└── .github/         # CI/CD workflows, issue/PR templates, security & community policies
```

---

## 👥 Contributing

Contributions are welcome — whether it's code, airports, documentation, AI improvements, translations, or testing!
1. Fork the repository and create a branch from develop.
2. Review [CONTRIBUTING.md](CONTRIBUTING.md) for coding conventions and validation checks.
3. Open a Pull Request against develop (or report bugs/ideas via [Issue Templates](https://github.com/jossseluuu/openScope/issues/new/choose)).

## 🔐 Security, Conduct and Privacy

- **Security:** Please report vulnerabilities privately, see the [security policy](.github/SECURITY.md).
- **Code of Conduct:** Participation is governed by [Code of Conduct](.github/CODE_OF_CONDUCT.md).
- **Privacy:** No personal data is collected. Optional Google Analytics 4 is loaded strictly after explicit cookie consent ([privacy and cookies](https://jossseluuu.github.io/openScope/docs/guia-jugador/privacidad/)).

## ✏️ Citing

If you use this simulator, its realism layer, or the AI controllers in academic research or another work, please cite it using GitHub's **"Cite this repository"** button or [CITATION.cff](CITATION.cff).

## ©️ Credits and License

openScope was originally created by Jon Ross (2014) and maintained by Erik Quinn, Nate Geslin, and many other contributors. Their foundational work and full git history are preserved in this repository.
Their work is the foundation of this project, and its full history is kept in this repository.

- Upstream openScope Code: **MIT License** — [LICENSE-MIT](LICENSE-MIT).
- Fork Additions & New Modules: **Apache License 2.0** — [LICENSE](LICENSE).
- Full Attribution & Third-Party Notices: [NOTICE](NOTICE).
