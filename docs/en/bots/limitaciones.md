# Known limitations and rejected ideas

## Limitations

### All bots

- Go-arounds follow the current heading, not the published procedure.
- There is no taxiing along taxiways: it is a waiting time per runway.
- In headless mode (bots, regression) the weather is static by default; with `--weather dynamic` the wind changes,
  and there is fog and thunderstorms, but Bot B does not yet see that data (features v8).
- Minimum vectoring altitudes come from approximate terrain and only exist at airports with terrain.
- Emergencies do not change the aircraft's performance: they are priority and deadline.

### Bot A

- It still loses separation (≈1.4 times per hour in the protocol), mainly at KLAX (airspace
  shelves, holds at high levels) and at LEMD south (terrain and floors).
- It does not actively avoid restricted zones in every case (KIAD, KELP).
- It does not use `lineup` or `abort` (Bot C's Tower does).
- The saved CMA-ES tuning (`bots/params/botA_tuned.json`) predates the ILS and separation changes.

### Bot B

- Not evaluated with the protocol: imitation does not yet pass the gate against Bot A (55 % of its landings).
- It does not explain its decisions; only the audit panel remains.
- It only behaves well in conditions similar to those of its training.

### Bot C

- The agents share Bot A's planner: they are separated by responsibility, they are not independent
  programs and they do not learn.
- The supervisors predict straight trajectories and can flag a correct command as doubtful when a turn is planned.

### Airports

- EGNM scores very badly with Bot A (-2825 in 20 minutes), because of a prior problem with its traffic.
- 38 disabled airports use the old map format and do not load in headless mode (EGLL among them).

## Ideas rejected by measurement

They were tried, measured with the protocol and made the score worse. Do not try them again without a new reason.

| Idea | Result |
|---|---|
| Sequencing parallel runways as a single staggered flow | More losses and fewer landings (16 episodes) |
| "What-if" altitude actions switching to HOLD mode | -15,335 versus -9635 |
| Giving the level before the heading to aircraft in VNAV | -12,755 |
| 1000 ft of staggering between parallel finals | -16,530 |
| Not repeating the already-cleared level in resolutions | -46,500 versus -38,960 |
| Not forcing vertical resumption after 240 s | -39,535 |
| The previous two together | -46,950 |
| Bot C's Tower lining up on its own | Worse (measured 2026-10-31) |
| Bot B as a corrector for Bot A | Rejected by the user: it breaks the fair comparison between A and B |
