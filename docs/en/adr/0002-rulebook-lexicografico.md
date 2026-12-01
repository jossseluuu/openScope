# 0002. Rules with lexicographic priority

- **Status:** accepted (2026-10-26)

## Context

The bots need a criterion for deciding between conflicting objectives (landing sooner versus keeping
separation, noise versus capacity). A weighted sum lets a loss of separation be offset by
a lot of efficiency, which is not acceptable in real control.

## Decision

Rules are grouped into tiers (`RULE_TIER` in `realism/Rulebook.js`): 0 safety, 1 separation,
2 procedure, 3 efficiency, 4 environment and workload. A higher tier always prevails over the
lower ones. The game score reflects that order (a loss of separation, -200, wipes out about 20
movements). Each airport applies its regulatory profile: EASA/RECAT-EU, FAA JO 7110.65 or ICAO Doc 4444.

## Consequences

- Bots are evaluated by total score, not by number of landings.
- Emergencies weigh like separation (tier 1): it is never worth breaking separation for them, but
  no efficiency gain justifies leaving them in the air.
- See [prioritisation](../bots/priorizacion.md) and the [SCO-001 to SCO-003](../especificacion/puntuacion.md) sheet.
