# 0004. Simulator deterministic per seed

- **Status:** accepted (2026-10-27)

## Context

To compare two versions of a bot, the only difference between two runs must be the bot.

## Decision

The headless simulator installs a seeded `Math.random` before loading the engine. Each new random
system uses its own generator derived from the seed (emergencies: seed + 7700), so that enabling or
disabling it does not change the generated traffic.

## Consequences

- The same code and the same seed give exactly the same result (verified: score, landings and
  fuel identical). Bot regression (`tools/sim/regression.js`) can use a small tolerance.
- Dynamic weather (#6) will have its own generator.
