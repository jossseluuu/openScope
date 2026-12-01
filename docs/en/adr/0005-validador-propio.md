# 0005. Own airport validator

- **Status:** accepted (2026-11-20)

## Context

`@openscope/validator` (2.4.1) uses a strict schema from the original openScope: it rejects LEMD and LEMG because of
fields specific to this fork (`runwayConfiguration`, `arrivalSpawn`), its script was broken and it was installed as
`latest`.

## Decision

An own validator on two levels: a JSON Schema (`assets/airports/schema/airport.schema.json`) that describes what
the engine reads, and consistency rules with an identifier (`tools/validate/rules.js`). Known defects
with no data available to fix them are recorded in `known-issues.json` with their reason.

## Consequences

- CI blocks a PR with an invalid airport.
- When it was created, five real data errors appeared and were fixed (RJAA, LTBA, EGNM, KIAD, EDDF).
- Disabled airports in the old format do not pass the schema until they are converted or redone.
