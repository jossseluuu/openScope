# Continuous integration and deployment (GitHub Actions)

The workflows live in `.github/workflows/`. Day-to-day work goes to `develop` through pull requests; `main` only
receives verified releases, and every push to `main` that passes the tests is published on GitHub Pages.

```mermaid
flowchart LR
    PR[Pull request to develop or main] --> T
    PUSH[Push to develop or main] --> T
    PR --> B[build.yml<br/>build + artifact]
    PR --> Q[codeql.yml<br/>security analysis]
    subgraph T[test.yml]
        L[lint of the changed lines]
        U[unit tests<br/>Node 22 and 24]
        V[asset validation]
        D[docs EN + ES]
        H[headless<br/>5 airports]
        P[Python tests]
        E[browser<br/>Playwright]
    end
    T -->|green on main| DEP[pages.yml<br/>publishes to GitHub Pages]
    TAG[Tag vX.Y.Z] --> R[release.yml<br/>GitHub release]
    CRON[Every night 03:00 UTC] --> N[nightly.yml<br/>all airports<br/>+ regression of bots A and C]
    N -->|gets worse| ISSUE[Automatic issue]
```

| Workflow | Name in Actions | When | What it does |
|---|---|---|---|
| `test.yml` | Tests | Pull requests and pushes to `develop` and `main`, or manually | Lint on the changed lines, unit tests with coverage (Node 22 and 24), asset validation, generated docs + Mermaid + strict MkDocs build (EN + ES), headless simulator on 5 airports, Python tests, browser test |
| `build.yml` | Build | Pull requests and pushes to `develop` and `main`, or manually | Production build of the simulator, uploaded as an artifact for 7 days |
| `codeql.yml` | CodeQL | Pull requests and pushes to `develop` and `main`, every Monday | Security analysis of the JavaScript and Python code (Security → Code scanning) |
| `pages.yml` | Deploy GitHub Pages | When **Tests** finishes successfully on a push to `main`, or manually | Builds the simulator and the bilingual docs and publishes them at <https://jossseluuu.github.io/openScope/> |
| `release.yml` | Release | When a `v*` tag is pushed | Creates the GitHub release with the build (ZIP) and the CHANGELOG section of that version |
| `nightly.yml` | Nightly | Every night at 03:00 UTC, or manually | Flies all active airports and runs the full regression of bots A and C. If a bot gets worse, it opens an issue (just one while it remains open) |
| `wiki-sync.yml` | Sync wiki | Pushes to `main` that change the docs | Regenerates the GitHub Wiki from `docs/en/` |
| `labels.yml` | Sync labels | When `.github/labels.yml` changes | Creates, renames (`from_name`) or updates the repository labels; never deletes |

`.github/dependabot.yml` proposes weekly updates of the GitHub Actions (pull requests to `develop`). For npm and
pip it only warns about vulnerabilities: the engine's dependencies are old and are updated by hand.

## Details

- **Lint:** only the changed lines are checked (`lint-diff`), because the inherited code has old errors. In a
  PR it is compared with the base branch; in a push, with the previous commit.
- **Line endings:** the repository stores files with LF. On Windows, Git may convert them to CRLF in the
  working copy, and then ESLint locally reports `linebreak-style` errors that do not appear in CI. Locally:
  `npx eslint --rule 'linebreak-style: off' <files>`.
- **Coverage:** the report (`coverage/`) is uploaded as an artifact of the Node 24 job and kept for 14 days.
- **Python in CI:** PyTorch is installed CPU-only; locally the CUDA version is used (see
  `bots/python/requirements.txt`).
- **Analytics:** `pages.yml` passes the repository variable `GA_MEASUREMENT_ID` to the build. Empty, the
  published game has no analytics and no cookie banner (see [analytics events](eventos.md)).
- **Concurrency:** a new push to the same branch cancels the previous run of the same workflow.

## Branch protection (manual configuration on GitHub)

In *Settings → Rules → Rulesets → New branch ruleset*, one ruleset for `main` and another for `develop`:

1. Require a pull request before merging (for `main`, from `develop` only).
2. Require these status checks to pass: `Lint (changed lines)`, `Unit tests (Node 22)`, `Unit tests (Node 24)`,
   `Asset validation (airports, aircraft, airlines)`, `Documentation (EN + ES)`,
   `Headless simulator (5 airports, 20 min)`, `Python tests (bots)`, `Browser tests (Playwright, Chromium)`
   and `Build simulator`.
3. Block force pushes and deletions.

## Run the same thing locally

```sh
npm run lint-diff -- HEAD~1..HEAD
npm test
npm run validate:assets
npm run docs:check
npm run test:headless
npm run test:py
npm run build && npm run test:e2e
```

See also [Testing](testing.md).
