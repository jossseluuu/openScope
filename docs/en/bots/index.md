# Bots: automatic controllers

Three automatic controllers run an entire airport (arrivals, approach, landing, taxi,
takeoff and departure) giving only the orders a human controller would give. All three see the same thing (the
`BotApi` observation), choose among the same [66 actions](matriz-comandos.md) and go through the same
[safety shield](arquitectura.md#safety-shield).

| | Bot A | Bot B | Bot C |
|---|---|---|---|
| Approach | Expert rules + metaheuristics (AMAN/DMAN sequencing, conflict detection and resolution) | Reinforcement learning (attention network, imitation of Bot A + PPO) | Specialist agents (Coordinator, Entries, ILS, Tower, Departures, Separation) with supervisors |
| How to activate | `bot a` | `bot b` | `bot c` |
| Training | None (parameters tunable with CMA-ES) | Yes, hours of GPU | None (shares Bot A's planner) |
| Explains its decisions | Reason for every order | No (audit panel) | Yes: one supervisor per agent and a global one |
| Result (30-episode protocol, 2026-11-28, with safety nets and VEL-002) | **-6250** points · 519 landings · 46 losses of separation | Not evaluated with the protocol (pending retraining with the v8 features) | **-8420** points · 519 landings · 52 losses |
| Documentation | [Bot A](bot-a.md) | [Bot B](bot-b.md) | [Bot C](bot-c.md) |

## Understanding them

- [Architecture](arquitectura.md): from observation to order, the shield, Bot B training.
- [Reasoning model](razonamiento.md): what each bot does in each cycle.
- [Task prioritization](priorizacion.md): what is resolved first and why.
- [Automation levels](automatizacion.md): from manual control to fully automatic (and the copilot).
- [Command matrix](matriz-comandos.md): what each bot and each agent can order, and when.
- [Bot A parameters](parametros.md), [evaluation](evaluacion.md), [limitations](limitaciones.md),
  [glossary](glosario.md).
- Usage and technical details: [technical information](informacion.md); training:
  [how to train Bot B](entrenamiento.md).
