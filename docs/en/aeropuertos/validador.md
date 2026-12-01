# Airport validator

Checks every `assets/airports/<icao>.json` file before it reaches the simulator. It runs locally and on
every pull request (the **Asset validation** job of `test.yml`); an error blocks the PR. The same job
validates aircraft and airlines (see below).

```sh
npm run validate:airports                 # all active airports
node tools/validate/validate-airports.js lemd lemg   # only some
node tools/validate/validate-airports.js --all       # also the disabled ones
node tools/validate/validate-airports.js --json      # report for other tools
node tools/validate/validate-airports.js --quiet     # errors only
```

```mermaid
flowchart LR
    F[icao.json] --> S{JSON Schema<br/>structure}
    S -->|fails| E1[SCHEMA errors<br/>with the JSON path]
    S -->|passes| R[Rules AP-001…AP-019<br/>consistency]
    R --> K{In<br/>known-issues.json?}
    K -->|yes| C[known<br/>does not fail]
    K -->|no| G{Severity}
    G -->|error| E2[Fails: exit code 1]
    G -->|warning| W[Reported]
```

## Two levels

1. **Schema** (`assets/airports/schema/airport.schema.json`, JSON Schema draft 2019-09): structure and
   types as the engine reads them. It rejects properties the engine does not read (for example a typo such as
   `lenght`), badly written coordinates, incomplete map lines or airlines without a weight. If the schema
   fails, the rules do not run.
2. **Rules** (`tools/validate/rules.js`): consistency between parts of the file and with the rest of the assets.

## Rules

| ID | Severity | What it checks |
|---|---|---|
| AP-001 | error | The file name matches the ICAO code and the airport is in `airportLoadList.json` |
| AP-002 | error | Reciprocal runway pairs (18 apart, L↔R, C↔C) and thresholds in different places |
| AP-003 | error | Every fix used in SIDs, STARs and airways exists in `fixes` |
| AP-004 | error | The runways cited (defaults, configurations, taxi, procedures) exist |
| AP-005 | error | Each name in a spawn route is a fix, a procedure, an airway or an airport (with optional runway) |
| AP-006 | error | The airlines and fleets in the spawn patterns exist, with exact capitalisation |
| AP-007 | error / warning | Floor of each sector below its ceiling (if equal: warning, zero-thickness sector) |
| AP-008 | warning | Airspace and restricted-area polygons do not cross themselves |
| AP-009 | error | The maps in `defaultMaps` exist |
| AP-010 | error | `terrain/<icao>.geojson` exists when `has_terrain` is `true` |
| AP-011 | warning | Spanish airports (`LE**`) use staggered arrivals (`arrivalSpawn`) |
| AP-012 | warning | The `icao` of each SID and STAR matches its key |
| AP-013 | warning | The heading between thresholds matches the runway name (±15°, corrected for declination) |
| AP-014 | warning | The runway configurations cited in the spawn patterns exist |
| AP-015 | warning | An arrival that spawns inside the airspace does so between the floor and ceiling of some sector at that point |
| AP-016 | warning | STAR altitude restrictions are not below the floor of the sectors at that point |
| AP-018 | error | In spawn routes, the entry and exit of each SID and STAR exist in the procedure (what `ProcedureModel` checks when creating the aircraft) |
| AP-019 | error | The contours in `terrain/<icao>.geojson` are every 1000 ft: the engine rounds each elevation to the nearest thousand |
| AP-017 | warning | No STAR leg crosses a restricted area below its ceiling (one warning per area, with the STARs affected) |

Rules AP-015 to AP-017 work with geometry: point in polygon and segment crossing on a local flat
projection, sufficient at the scale of a TMA. For AP-016 and AP-017, `A70+` and `A70` count
as 7000 ft and so does `A70-` (the procedure expects about 7000 ft); a leg with both ends
above the ceiling of the area does not count.

Coordinates are interpreted with the engine's own `parseCoordinate`, so the validator reads the data
the same way the game does.

## Aircraft and airlines

```sh
npm run validate:fleet        # assets/aircraft and assets/airlines
npm run validate:assets       # airports (errors only) + aircraft and airlines
```

Schemas in `tools/validate/schema/` (not in `assets/`, because the build merges all the JSON files in those
folders into `aircraft.json` and `airlines.json`). Rules:

| ID | Severity | What it checks |
|---|---|---|
| AC-001 | error | The file name matches the type's `icao` |
| AC-002 | error | Speeds in order: `min` ≤ `landing` ≤ `cruise` ≤ `max` |
| AL-001 | error | The file name matches the airline's `icao` |
| AL-002 | error | Every type in each fleet exists in `assets/aircraft` |
| AL-003 | warning | No callsign format starts with 0 (the engine discards it) |

When it was created, `ttw.json` turned up with `callsignFormats` as text (`"###"`) instead of a list: the engine
would have taken each character as a format. Fixed.

## Check on load (in the browser)

`src/assets/scripts/client/airport/airportJsonCheck.js` performs a lightweight check, without ajv, before
building the airport: runways, airspace, maps (including the old format), `defaultMaps` and airline
weights. If it fails, the game stays on the current airport and writes the reason to the log
instead of breaking halfway through the switch. A test checks that all active airports pass it.

## Old map format

`tools/validate/convert-old-maps.js` converts `"maps": { "base": [...] }` into `"maps": [{ "name", "lines" }]`
+ `defaultMaps`. Without `--write` it only reports; with `--write` it rewrites the files and runs the validator.

```sh
node tools/validate/convert-old-maps.js            # the 36 disabled airports with the old format
node tools/validate/convert-old-maps.js egll --write
```

Tested with EGLL and KDFW: the maps come out fine, but those airports have **more** old-format
problems (SIDs without `exitPoints`, STARs without `draw`, spawn altitudes and speeds in another format), and the
rewrite changes tens of thousands of lines. That is why it has not been applied in bulk: it is used when rebuilding or
recovering a specific airport.

## Generated reference

`npm run docs:generate` writes `docs/referencia/esquema-*.md` from the three schemas, and
`npm run docs:check` (in CI) fails if they are not up to date.

## Known issues

`tools/validate/known-issues.json` lists real defects that cannot be fixed without reliable data (for
example, a fix with no published coordinates, entered by hand). They show up as `known` and do not make
validation fail. Each entry carries the reason; it is deleted as soon as the data is corrected.

## Adding a rule

1. Add an object to `RULES` in `tools/validate/rules.js` with `id` (the next free `AP-xxx`),
   `severity`, `description` in Spanish and `check(airport, context)`, which returns `[{ path, message }]`.
   A problem can carry its own `severity` if the severity depends on the case.
2. Add a test in `test/tools/validateAirports.spec.js` that deliberately breaks LEMD and expects the rule.
3. Run `npm run validate:airports`. If the new rule gives errors on existing airports, fix
   the data or, if there is no reliable data, record it in `known-issues.json` with its reason.
4. Add the row to the table on this page and run `npm run docs:generate` if you changed a schema.

## Status (2026-11-28)

- 73 active airports (VHHH rebuilt and activated): 0 errors.
- AP-019 came from the collision with terrain by Bot A at LFPG with wind 090/10: `build_lfpg.py` added a
  500 ft contour to draw the hills, the engine rounded it to 1000 ft and an aircraft at 990 ft over
  150 m hills counted as an impact. LFPG is left with no contours (its terrain does not reach 1000 ft), like EHAM.

## Status (2026-11-26)

- 72 active airports: 0 errors. The new geometric rules warn about 45 cases, almost all STARs
  that cross restricted areas (EIDW, OMDB, OMAA, LHBP...). At LFPG they uncovered a real error: arrivals
  via ENORI, KOVAK and ROMGO spawned at 15,000 ft, above the TMA parts at that point (ceiling
  FL115) and outside the FL115-FL195 layer. They now spawn at 10,000-11,000 ft (also in `build_lfpg.py`).
- AP-018 came from an EHAM failure that was only visible when flying: 12 departure routes left their SID via the
  fix in the name (KUDAD) when the SID ends at another (WOODY), and the engine threw an exception when creating
  the aircraft. Fixed in `eham.json` and in `tools/aip/airport_builder.py`.

## Status (2026-11-20)

- 66 active airports: 0 errors, 10 with warnings.
- Fixed when the validator was created:
  - **RJAA:** coordinate of fix `_NRE045021` (`E140d40d06.00` → `E140d40m06.00`).
  - **LTBA:** 16 map coordinates with degrees and minutes swapped.
  - **EGNM:** a map polyline written as 121 loose points, converted into 120 segments.
  - **KIAD:** the airline `n/fastGA` had no weight and never appeared; it now has weight 1.
  - **EDDF:** fix `tau` in lowercase in STAR KERA4M (`TAU`).
- 38 of the 40 disabled airports use the old map format (no `defaultMaps`, `maps` as an
  object) and do not pass the schema.
