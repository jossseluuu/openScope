# Contributing

Thanks for your interest in improving the simulator! This repository is an independent fork of
[openScope](https://github.com/openscope/openscope) (see [NOTICE](NOTICE)) with its own, simpler process:
**you don't need to join any organization or ask for access** — fork, branch, pull request.

By taking part you agree to follow the [code of conduct](.github/CODE_OF_CONDUCT.md). Security problems are
never reported in public: see the [security policy](.github/SECURITY.md).

## Contents

- [Ways to contribute](#ways-to-contribute)
- [Branches](#branches)
- [Workflow](#workflow)
- [Checks before a pull request](#checks-before-a-pull-request)
- [Conventions](#conventions)
- [Documentation in two languages](#documentation-in-two-languages)
- [What to include by type of change](#what-to-include-by-type-of-change)
- [Issues and labels](#issues-and-labels)
- [Releases](#releases)
- [License of contributions](#license-of-contributions)

## Ways to contribute

- **Report a bug or propose a feature** with the [issue templates](https://github.com/jossseluuu/openScope/issues/new/choose).
- **Add or update an airport** from the current AIP.
- **Improve the bots** (Bot A rules, Bot B training, Bot C agents) with measured results.
- **Improve the documentation** in English or Spanish, or translate between them.
- **Test** the simulator and report what feels wrong to a controller.

## Branches

| Branch | Purpose |
|---|---|
| `main` | Released, verified code only. It publishes GitHub Pages. Nobody pushes to it directly. |
| `develop` | Integration branch. **Every pull request targets `develop`.** |
| `<type>/<short-name>` | Your work, created from `develop`. |

Branch names start with the type of change: `feature/`, `fix/`, `airport/`, `bots/`, `docs/`, `refactor/`,
`ci/`, `experiment/`. For example `airport/lebl-sids`, `fix/shield-repeated-orders`, `bots/bot-a-departures`.

## Workflow

1. Fork `jossseluuu/openScope` and clone your fork.
2. Create your branch from `develop`:
   ```bash
   git checkout develop && git pull
   git checkout -b fix/short-description
   ```
3. Make your changes. Keep each pull request to a single topic: the smaller it is, the sooner it is reviewed.
4. Run the [checks](#checks-before-a-pull-request).
5. Open the pull request **against `develop`** and fill in the template. CI (`Tests`, `Build`, `CodeQL`) must be
   green.
6. The maintainer reviews it; once approved it is merged into `develop`.
7. `develop` is merged into `main` only for a [release](#releases), after every check passes.

## Checks before a pull request

| Check | Command | When |
|---|---|---|
| Unit tests | `npm test` | Always |
| Lint | `npx eslint <files>` (no new errors on the changed lines) | Always |
| Assets | `npm run validate:assets` | Airports, aircraft, airlines |
| Headless flight | `npm run test:headless` | Airports, engine, bots |
| Bot regression | `npm run test:bots` (full protocol: `node tools/sim/regression.js --bot A`) | Engine, bots |
| Generated docs | `npm run docs:check` | Rules, schemas, bot actions or parameters |
| Docs site | `mkdocs build --strict` (needs `pip install -r docs/requirements.txt`) | Documentation |
| Browser | `npm run build && npm run test:e2e` | Interface, templates |

## Conventions

- **Code style:** ESLint configuration of the repository; JSDoc on public methods.
- **Language:** code, comments, commit messages, issues and pull requests in **English** (Spanish is accepted in
  issues and discussions).
- **Commit messages:** one sentence saying what changes and, if it isn't obvious, why. Start with the area when
  it helps:

  ```text
  Bot A: no takeoff on a SID that converges with another airborne departure.
  LEMG: runway 13 STARs updated to AIRAC 2612.
  ```
- **Rule identifiers:** cite the specification sheet ids (`SEP-002`, `WAK-003`...) in the code and tests that
  implement a rule.

## Documentation in two languages

The documentation lives in [`docs/en/`](docs/en/index.md) (English) and [`docs/es/`](docs/es/index.md)
(Spanish), with **the same tree**: a page has the same relative path in both folders.

- A change to a page updates **both** languages in the same pull request. If you can only write one, say so in
  the pull request and open a `type: docs` issue for the translation.
- Generated pages (specification sheet, schema reference, bot command matrix and parameters) are produced in
  both languages by `npm run docs:generate`. Their English text lives in `docs/en/especificacion/reglas.en.yaml`
  and `docs/en/referencia/schema-descriptions.en.yaml`; the script fails if a translation is missing.
- How to write and structure pages: [writing documentation](https://jossseluuu.github.io/openScope/docs/desarrollo/documentar/).

## What to include by type of change

- **Airports:** data from the current AIP, with the source and AIRAC cycle in the pull request; airport guide in
  both languages. See [build an airport from the AIP](https://jossseluuu.github.io/openScope/docs/aeropuertos/crear-aeropuerto/).
- **Engine and bots:** before/after results of the 30-episode protocol in the pull request template. If the
  bots' observation or actions change, bump the feature version and add the `bot-b: retrain` label.
- **Rules and constants:** an entry in the specification sheet (`docs/es/especificacion/reglas.yaml` and its
  English text).
- **Any user-visible change:** an entry under the unreleased version in [CHANGELOG.md](CHANGELOG.md).

## Issues and labels

Every issue starts from a template, which sets its labels:

| Group | Labels |
|---|---|
| Type | `type: bug`, `type: feature`, `type: airport`, `type: regression`, `type: experiment`, `type: research`, `type: decision`, `type: refactor`, `type: task`, `type: docs` |
| Area | `area: engine`, `area: bots`, `area: airports`, `area: weather`, `area: ui`, `area: ci`, `area: docs` |
| Status | `status: pending` → `status: accepted` → `status: in progress`; `status: needs info`, `status: blocked`, `status: wontfix` |
| Priority | `priority: P0` … `priority: P3` |

Labels are defined in [.github/labels.yml](.github/labels.yml) and synced automatically.

## Releases

Releases are made by the maintainer:

1. Every check is green on `develop`.
2. Set the version in `package.json` and `CITATION.cff`, and the date of the version in `CHANGELOG.md`.
3. Merge `develop` into `main` (pull request). GitHub Pages is published when `Tests` passes on `main`.
4. Tag the merge commit: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin vX.Y.Z`. The `Release` workflow
   creates the GitHub release with the build and the changelog section.

Versions follow [semantic versioning](https://semver.org/).

## License of contributions

Contributions are accepted under the **Apache License 2.0** ([LICENSE](LICENSE), section 5). Code that comes
from the original openScope keeps its MIT license ([LICENSE-MIT](LICENSE-MIT)); see [NOTICE](NOTICE). Do not
remove or change the copyright notices of openScope or of this fork.
