Changes of this fork, newest first. Versions follow [semantic versioning](https://semver.org/). For openScope's
release history up to v6.29.0 (October 2022), see the
[ORIGINAL CHANGELOG](https://github.com/openscope/openscope/blob/develop/CHANGELOG.md).

# 7.0.0 (December 1, 2026)
First release of the independent fork. It covers the work from October to December 2026: AI controllers, a
realism layer, airports rebuilt from the current AIP, bilingual documentation and a new project setup.

### New Features
- **AI controllers:** Bot A (expert rules and metaheuristics, tuned with CMA-ES), Bot B (reinforcement learning with PPO, feature encoding v8, pending retraining, ONNX in the browser) and Bot C (specialist agents with supervisors). Commands `bot a`, `bot b`, `bot c`, `bot off`.
- **Bot A (Nov 28):** no takeoff on a SID that converges with another departure already airborne, and descends along the profile even when lower "at or above" restrictions remain. 30-episode protocol: -10 680 → -6250 (Bot C: -9885 → -8420).
- **Airports from the current AIP:** LEMD, LEMG, LEPA, LEBL, LEBB and LFPG; EHAM, WSSS and VHHH rebuilt from scratch (VHHH with its procedures transcribed from the charts, which are images).
- **Minimum vectoring altitudes** published per airport (`minimumVectoringAltitudes`, TER-003): they replace the terrain-derived MVA wherever the AIP has a minimum altitude chart. VHHH is the first airport to use them.
- **Emergencies** (squawk 7700) with their own deadline and scoring.
- **Safety nets:** STCA, TCAS II (TA/RA), MSAW and APW.
- **Dynamic weather:** layered wind with gusts and runway changes, fog and low visibility procedures, moving thunderstorms; `metar` and `atis` commands.
- **Voice commands** (Web Speech API, English and Spanish) and typed natural language with confirmation.
- **Copilot** with levels (warnings, suggestions, acceptable actions) and delegation by sector.
- **Audit page** (`audit` command): aircraft, bot decisions, supervision, score ledger and spawns, exportable for training.
- **Headless simulator:** deterministic, faster than real time, driven from Python as a Gymnasium-style environment.
- **Cookie consent:** optional Google Analytics 4 loads only after the visitor accepts; the choice can be changed from "Cookie settings". openScope's Universal Analytics IDs were removed.

### Bugfixes
- EHAM: aircraft on the ground were below the CTR (airport at -11 ft): they could not be controlled and every landing counted as leaving the airspace. A floor of 0 now means the surface (ASP-003).
- EHAM: 12 departure routes used an exit that their SID does not have, and the engine failed when creating the aircraft.
- LFPG: arrivals via ENORI, KOVAK and ROMGO spawned above the airspace at that fix.
- LFPG: south-east arrivals (MOU, PIBAT) left the FL115-FL195 layer right after spawning; the layer now covers their route up to OKIPA (5 airspace exits per hour → 1).
- LFPG: the 500 ft terrain contour was rounded to 1000 ft by the engine, so an aircraft at 990 ft over 150 m hills counted as a terrain impact. New validator rule AP-019.
- WSSS: arrivals went around on 02C because VNAV kept them high until the end of the STAR (it only has "at or above" restrictions).
- Data fixed by the validator in RJAA, LTBA, EGNM, KIAD, EDDF and the TTW airline.
- Bot shield: it repeated the order to descend to the ceiling every 5 s to an aircraft that was already descending. The copilot inherited it when delegating.
- Engine error messages and in-game links pointed to the documentation of the original project; they now point to this fork's documentation.

### Enhancements & Refactors
- Own validators for airports (schema + rules AP-001 to AP-019), aircraft and airlines; a lightweight check when an airport loads in the browser; a converter for the old video map format.
- Tests: 1659 unit tests (AVA), headless simulator, bot regression against a baseline, Python and browser (Playwright).

### Documentation
- **Bilingual documentation:** every page in English (`docs/en/`, site root) and Spanish (`docs/es/`, under `/es/`) with a language selector; generated pages (specification sheet, schema reference, bot command matrix and parameters) produced in both languages, and CI fails if a translation is missing.
- Specification sheet with identified rules, format reference generated from the schemas, Mermaid diagrams and ADRs.
- Privacy and cookies page.

### Project
- **Independent fork identity:** `NOTICE` (English and Spanish) with origin and attribution; dual licensing — Apache-2.0 for the fork's code (`LICENSE`), MIT for the code from openScope (`LICENSE-MIT`).
- `CONTRIBUTING.md` with the fork's process (fork + pull request to `develop`; `main` only for releases), `.github/SECURITY.md`, `.github/CODE_OF_CONDUCT.md`, `.github/CODEOWNERS` and `CITATION.cff`.
- `.github` reorganised: ten numbered issue templates, pull request template, English label scheme, workflows `Build`, `Tests`, `CodeQL`, `Deploy GitHub Pages`, `Release`, `Nightly`, `Sync wiki` and `Sync labels`.
- Brand images: logo (also the documentation favicon), README banner and GitHub social preview, in `docs/en/images/brand/`.
