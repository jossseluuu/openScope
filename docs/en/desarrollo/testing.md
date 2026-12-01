# Testing

The project is checked in layers, from fastest to slowest. All of them run locally with a single command and
the same ones run in GitHub Actions (see [CI/CD](ci.md)).

| Layer | Command | What it checks | Approx. duration | Where it runs in CI |
|---|---|---|---|---|
| Unit | `npm run test:unit` | Functions and models of the engine, bots and audit (AVA) | 1 min | Every PR and push |
| Unit + coverage | `npm test` | The same, with an nyc coverage report in `coverage/` | 1 min | Every PR and push |
| Airports | `npm run validate:airports` | Schema and consistency rules of each active airport (see [validator](../aeropuertos/validador.md)) | 5 s | Every PR and push |
| Aircraft and airlines | `npm run validate:fleet` | Schema of each type and airline, and that fleets use types that exist | 2 s | Every PR and push |
| Browser (E2E) | `npm run test:e2e` | Loads the build in Chromium, waits for traffic, switches to LEMG with `airport lemg` and checks that the console has no errors | 10 s (plus the build) | Every PR and push |
| Headless | `npm run test:headless` | Bot A flies 20 min at LEMD, LEMG, EDDM, KLAX and EGCC without the simulator failing | 30 s | Every PR and push |
| Python | `npm run test:py` | Training tools, simulator client and ONNX export | 25 s | Every PR and push |
| Quick bot regression | `npm run test:bots` | Bot A in 10 episodes compared with its baseline | 3 min | — (local only) |
| Full bot regression | `node tools/sim/regression.js --bot A` | Protocol of 30 episodes compared with the baseline | 10 min (7 cores) | Nightly, bots A and C |
| All airports | `node tools/sim/check-airports.js --strict` | Each active airport flies 20 min in headless | 5-10 min | Nightly |

## Requirements

- Node.js 22 or later (the reference version is in `.nvmrc`: 24).
- `npm install` at the root.
- For `test:py`: Python 3.11 with the dependencies from `bots/python/requirements.txt`. On Windows, with the
  project venv: `cd bots/python && .venv\Scripts\python -m unittest discover -s tests`.

## Reference state (2026-11-20)

- 1491 unit tests passing (1475 for the engine and the bots + 16 for the validator), 17 skipped and 14 pending (`todo`), on Node 24.21.
- Coverage: 67.8 % of statements, 54.9 % of branches, 69.8 % of functions, 67.5 % of lines.
- 15 Python tests passing.
- Bot baselines (full protocol, see below):

  | Bot | Score | Landings | Takeoffs | Separation losses | Wake losses | Tier 0 |
  |---|---:|---:|---:|---:|---:|---:|
  | A | -6250 | 519 | 534 | 46 | 10 | 6 |
  | C | -8420 | 519 | 544 | 52 | 8 | 3 |

  Updated on 2026-11-28 (Bot A improvements; see [evaluation](../bots/evaluacion.md#baselines-2026-11-28)).
  Unit tests that day: 1659 passing.

## Browser (Playwright)

```sh
npm run build                  # the test uses public/
npx playwright install chromium   # only the first time
npm run test:e2e
```

`playwright.config.js` starts the `public/` server on port 3003 (or `E2E_PORT`) and reuses one that is already
open. The tests are in `test/e2e/*.e2e.js` (not `*.spec.js`, so AVA does not pick them up). Screenshots and
traces are left in `test-results/`, which in CI is uploaded as the `e2e` artifact.

In CI the `e2e` job runs on `ubuntu-24.04`, not on `ubuntu-latest`: Playwright 1.50.1 does not install Chromium
on Ubuntu 26.04. To move to `ubuntu-latest`, `@playwright/test` must be upgraded to a version that supports it
and, locally, `npx playwright install chromium` must be run again.

## Unit tests (AVA)

- The files are named `*.spec.js` and live in `test/`, with the same folder structure as
  `src/assets/scripts/client/`.
- AVA loads Babel and a simulated browser environment (`test/testHelpers/`).
- For a single file: `npx ava test/bot/sequencing.spec.js`. To filter by name:
  `npx ava --match "*emergency*"`.
- The example observations for the bots are in `test/bot/_observationFixture.js`.

Minimal example:

```js
import ava from 'ava';
import { isExpeditedDescent } from '../../src/assets/scripts/client/bot/actionSpace';

ava('only an aircraft in emergency descends expeditiously', (t) => {
    t.true(isExpeditedDescent({ emergency: true, altitude: 9000 }, 5000));
    t.false(isExpeditedDescent({ emergency: false, altitude: 9000 }, 5000));
});
```

## Headless simulator

`tools/sim/check-airports.js` launches Bot A at each airport, each in its own process. With `--strict` it
exits with code 1 if any airport fails to run (error on load or an exception during the game). It does not
judge how well the bot plays; that is what the regression is for.

## Bot regression

`tools/sim/regression.js` runs the **evaluation protocol**: seeds 4-9 × LEMD north, LEMD south (wind 180/15),
EDDM, LEMG and KLAX, 60 minutes, no emergencies (30 episodes). It adds up the results and compares them with
`bots/baselines/bot<A|C>.json`.

- The headless simulator is **deterministic**: with the same code and the same seed, the result repeats
  exactly. That is why any difference indicates a real change in behavior.
- It fails if the total score drops by more than 2 % of the absolute value of the baseline (`--tolerance`), or
  if tier 0 (safety) events increase.
- The score rules: a loss of separation (-200) wipes out about 20 movements.

### Updating a baseline

Only when a change to the bot or the engine has been measured and accepted:

```sh
node tools/sim/regression.js --bot A --write-baseline
node tools/sim/regression.js --bot C --write-baseline
node tools/sim/regression.js --bot A --quick --write-baseline
```

Commit the JSON files in `bots/baselines/` together with the change that justifies them, and put the
before/after table in the PR description.

## Adding tests to a new feature

- Every new module must come with tests (goal: at least 80 % of lines covered).
- If it adds a domain rule, the test cites its identifier from the specification sheet
  (for example `// SEP-002`).
- If it changes the behavior of aircraft or bots, run the regression and update the baseline if the change is
  accepted.
