# Bot C: specialist agents and supervision

Bot C splits control among simple agents, each with its own function, and
audits all of their commands with independent supervisors. The general
reference for the bots is in [bot-information.md](informacion.md).

## Contents

1. [How to use it](#how-to-use-it)
2. [The agents](#the-agents)
3. [Command priority](#command-priority)
4. [Cancelling a takeoff](#cancelling-a-takeoff)
5. [Supervision](#supervision)
6. [The log](#the-log)
7. [Results](#results)
8. [Limitations](#limitations)
9. [File map](#file-map)

## How to use it

In the game, type `bot c`. To see the audit, type `audit` and open the
**Supervisión** tab. **Export** adds the whole log to the `.jsonl` file.

Without a browser:

```sh
node tools/sim/run-bot.js --bot C --airport lemd --seed 4 --minutes 60 --supervision-log registro.jsonl
```

## The agents

Each aircraft has **a single owner** at any given time (`ownerOf` in
`agents.js`). An agent can only give the types of command within its remit: if it
tries another, it is not issued and is logged.

| Agent | Function | Segment | Commands |
|---|---|---|---|
| **Coordinator** | Decides runway and arrival order | All traffic | Parallel runway change |
| **Inbound** | Descend and slow down to meet the time | Arrivals on their route | Heading, altitude, speed, direct, procedure, ILS, holds |
| **ILS** | Vectors and localizer intercept | Arrivals on vectors or on final above 3000 ft AGL | Same as Inbound |
| **Tower** | Runway, takeoffs, cancellations and go-arounds | Departures and arrivals on final below 3000 ft AGL | Altitude, speed, procedure, ILS, go-around, taxi, line up, takeoff, cancel takeoff |
| **Departures** | Climb and departure, also overflights | Departures above 3000 ft AGL | Heading, altitude, speed, direct, procedure |
| **Separation** | Conflicts and restricted zones; can give complementary commands to both aircraft | Any aircraft in flight | Heading, altitude, speed, direct, procedure |

Separation can act on an aircraft belonging to another agent, for a limited time.

## Command priority

Each aircraft receives at most one command per cycle, in this order:

1. What the safety shield imposes.
2. Tower protects the runway: it cancels takeoffs and orders go-arounds.
3. Separation resolves conflicts and avoids restricted zones.
4. Tower manages taxiing and takeoffs.
5. The owner of each aircraft gives its command.

## Cancelling a takeoff

The `abort` command works for any player, not just the bots.

| Situation | What happens | Runway occupied |
|---|---|---|
| Holding | Returns to the end of the queue; ready in 60 s | No |
| Lined up (`lineup`) | Leaves the runway and returns to the queue | 45 s |
| Rolling, below V1 | Brakes on the runway, exits and returns to the queue | Time to brake at 4 kt/s + 45 s to leave the runway, + 60 s of brake inspection above 80 kt |
| Rolling, at V1 or above | The pilot replies that they cannot stop | The takeoff continues |

- V1 is 90 % of the aircraft's rotation speed.
- After cancelling on the runway, the aircraft taxis for 2 minutes back to the queue: it disappears
  from the radar and reappears at the holding point.
- `lineup` is only valid for the next aircraft in the queue and occupies the runway from that moment.
  `cto` from the holding point still works: lining up is optional.
- Tower does not line up aircraft on its own: this was tried and it made the score worse (see
  [results](#results)). If an aircraft is lined up and an arrival approaches, Tower
  does take it off the runway.

**When it is justified.** If there is another aircraft on the runway, if the wake separation is not met,
if an arrival is closer than the minimum separation + 1 NM, or if an emergency
lands on that runway in less than 4 minutes. A justified cancellation costs no points;
an unjustified one costs **50 points** and counts as a procedure violation
(`TAKEOFF_CANCEL_UNJUSTIFIED`).

## Supervision

**The supervisors do not intervene:** they receive a copy of the decisions, cannot
give commands and only write to the log. Nor do they use the agents'
prediction, but their own simpler one, so as not to share their mistakes.

There is one supervisor per agent and one global supervisor:

| Supervisor | What it checks in addition to the common checks |
|---|---|
| **Tower** | Runway clear, wake and interval with arrivals at takeoff; reason for each go-around; judgement of each cancellation |
| **Inbound and ILS** | Localizer intercept angle; no aircraft in an emergency is sent to hold |
| **Coordinator** | No runway change for an aircraft already cleared |
| **Departures and Separation** | The common checks |
| **Global** | Risk alerts at 90 s, commands in a loop, handoffs between agents and the cause of each incident |

Checks common to every command to an aircraft in flight: separation over 120 s, minimum
vectoring altitude, airspace floor and 250 kt below 10,000 ft.

Each command is classed as **GOOD** (*BUENA*), **DOUBTFUL** (*DUDOSA*) or **BAD** (*MALA*), always with the reason why. A
cancellation stays as **PENDING** (*PENDIENTE*) until the engine judges it.

### Cause of each incident

Each Rulebook violation is classified with objective criteria:

| Cause | Criterion |
|---|---|
| `ERROR_DE_DECISION` | A recent command to those aircraft had already been judged BAD |
| `NEGLIGENCIA` | Alert of at least 30 s, action was possible and nobody gave any command |
| `ACTUACION_INSUFICIENTE` | Commands were given after the alert, but they did not prevent the loss |
| `INEVITABLE` | There was an alert and no possible action |
| `FALLO_DE_COORDINACION` | Handoff between agents in the last minute, with no prior alert |
| `FALLO_DE_SUPERVISION` | The risk monitor did not warn beforehand |
| `SIN_CAUSA_ATRIBUIDA` | Violation by a single aircraft with no associated bad command |

A violation involving two aircraft that still has no explanation usually indicates that the simple
prediction fell short: that is why the supervisors are also evaluated.

## The log

A `.jsonl` file, one line per element. Entries are only appended to or completed
with what happened afterwards.

| `type` | Content |
|---|---|
| `supervision-summary` | Totals per agent and cause, alerts, handoffs |
| `instruction` | Time, agent, supervisor, aircraft, command, agent's reason, judgement, `findings` with the why and its regulatory reference, and `consequence` if it ended in an incident |
| `incident` | Rule, aircraft, cause, responsible party, explanation and related commands |
| `handoff` | Handoff of an aircraft between agents |
| `authority-breach` | Command rejected for being outside the agent's remit |

## Results

At this stage Bot C uses Bot A's planning, so it should fly the same,
except when Tower cancels or orders a go-around on its own.

30 episodes of 60 minutes without emergencies, seeds 4 to 9, at LEMD north, LEMD south
(180/15), EDDM, LEMG and KLAX:

| | LEMD | EDDM | LEMG | KLAX | Total | Landings | Losses of separation |
|---|---|---|---|---|---|---|---|
| Bot A | −10,825 | −5910 | −400 | −21,825 | −38,960 | 469 | 221 |
| Bot C | −10,825 | −5530 | −400 | −21,825 | −38,580 | 469 | 219 |

Only EDDM changes: the difference is small and does not show that Bot C is better.

**With the November 2026 planner** (ILS intercept over terrain and revised conflict
resolution, see [Bot A](bot-a.md#results)), same protocol:

| | LEMD north | LEMD south | EDDM | LEMG | KLAX | Total | Landings | Radar losses |
|---|---|---|---|---|---|---|---|---|
| Bot A | 1750 | −2050 | 240 | 1100 | −4985 | −3945 | 494 | 43 |
| Bot C | 1480 | −950 | 240 | 1090 | −7840 | −5980 | 501 | 57 |

No collisions or airspace exits with Bot C. The differences from Bot A
come from Tower cancelling or ordering go-arounds on its own, which changes the rest of the
episode: better at LEMD south, worse at KLAX. With 6 episodes per scenario one cannot say
that one is better than the other.

Audit of those episodes: 36,935 good commands, 3983 doubtful, 772 bad, 0 outside
remit, 1212 alerts and 4203 handoffs.

| Cause of the incidents | Count |
|---|---|
| `ERROR_DE_DECISION` | 112 |
| `ACTUACION_INSUFICIENTE` | 41 |
| `FALLO_DE_SUPERVISION` | 30 |
| `SIN_CAUSA_ATRIBUIDA` | 28 |
| `FALLO_DE_COORDINACION` | 18 |
| `NEGLIGENCIA`, `INEVITABLE` | 0 |

Causes are assigned by rules: `ERROR_DE_DECISION` depends on a recent command
having been judged BAD, even if it was not always the one that caused the loss.

**Automatic cancellation.** In a real EDDM game a takeoff was cleared manually
with an arrival right on top: Tower aborted it in the next cycle at 45 kt and the engine
judged it justified (arrival at 0.7 NM). It does not happen in normal games, because Tower does not
clear takeoffs in that situation.

**Automatic line-up, rejected.** With Tower lining up departures held only by the
interval since the last takeoff, over 30 episodes and with the previous version of the
resolution: LEMD and LEMG the same, EDDM −5670 versus −5135 and KLAX −30,795 versus −28,880.

## Limitations

- The agents share Bot A's planning: they are separated by responsibility and
  remit, but they are not yet independent programs and they do not learn.
- The Coordinator has only one command of its own, the runway change; the sequence it
  computes relies on the common planner.
- The supervisors' prediction uses straight trajectories: it does not see planned turns
  and so a command can be rated DOUBTFUL without being so. Parallel runways on final
  are judged by the Rulebook.

## File map

| Path | Content |
|---|---|
| `src/assets/scripts/client/bot/botC/BotC.js` | Decision cycle and remits |
| `src/assets/scripts/client/bot/botC/agents.js` | Agents, owner of each aircraft and permitted commands |
| `src/assets/scripts/client/bot/botC/supervision/supervisors.js` | Judgement of each instruction |
| `src/assets/scripts/client/bot/botC/supervision/SupervisionSystem.js` | Global supervisor and log |
| `src/assets/scripts/client/bot/botC/supervision/independentPrediction.js` | The supervisors' own prediction |
| `src/assets/scripts/client/realism/takeoffCancel.js` | V1, runway occupancy and judgement of the cancellation |
| `test/bot/botC.spec.js`, `test/realism/takeoffCancel.spec.js` | Tests |
