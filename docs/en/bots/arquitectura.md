# Bot architecture

## From observation to order

Every 5 game seconds, `BotController` asks `BotApi` for an **observation** (airport, rules of the regulatory
profile and, per aircraft, position, altitude, speed, phase, route, clearances, minimum altitude ahead,
emergency…) and passes it to the active bot. The bot returns decisions `{ callsign, action, command, reason }`.
Each decision is sent as a **normal command** through `BotApi.issueCommand` (the same
[chain](../motor/comandos.md) the player uses) and is recorded in the audit.

```mermaid
flowchart LR
    SIM["Simulator<br/>(AircraftController, RealismController)"] --> API["BotApi.getObservation()"]
    API --> BC[BotController every 5 s]
    BC --> A["Bot A<br/>BotA.decide"]
    BC --> B["Bot B<br/>BotBRuntime: ONNX network"]
    BC --> C["Bot C<br/>agents + supervisors"]
    A --> SH{Safety shield}
    B --> SH
    C --> SH
    SH -->|mask + required actions| DEC["Decisions<br/>callsign, action, command, reason"]
    DEC --> CMD["BotApi.issueCommand<br/>(normal command)"]
    CMD --> SIM
    DEC --> AUD["AuditController<br/>/bot-audit page"]
```

## Safety shield

`bot/safetyShield.js` applies to all three bots:

- **Action mask** (`getActionMask`): starts from the [availability](matriz-comandos.md#availability-action-mask)
  of each action and also forbids those that would take the aircraft above the airspace ceiling or out of
  the airspace, below the minimum altitude or toward higher terrain ahead. During a TCAS RA it does not allow
  altitude or procedure orders for that aircraft ([safety nets](../motor/stca-tcas.md)).
- **Required actions** (`getRequiredActions`): if a follower on final is closer than the minimum to its
  leader, go-around when less than 6 NM from the threshold, or a separation turn when farther out; if a higher
  airspace floor is ahead, climb.

Bot A and Bot C handle the required actions first; for Bot B the shield corrects the action the network
chooses.

## Bot A

An expert planner (`bot/botA/`): arrival and departure sequencing, conflict detection and resolution with a
2-minute prediction, joining the ILS according to the terrain, and vectors. See
[reasoning](razonamiento.md) and [Bot A](bot-a.md).

## Bot C

It shares Bot A's planner, but distributes the aircraft among **agents** with ownership and competencies
(`bot/botC/agents.js`): Tower owns everything on the ground or below 3000 ft above the
airport; Entries, ILS and Departures own the rest according to their phase. Each agent can only give the actions
within its competence ([matrix](matriz-comandos.md#bot-c-agents-authority)). One **supervisor** per agent
and a global one judge each order (without intervening) and record why it is good, doubtful or bad. See [Bot C](bot-c.md).

## Bot B: training

```mermaid
flowchart LR
    subgraph Node["Node (headless)"]
        HS["HeadlessSimulator<br/>× N processes"]
        RL["RlEnvironment<br/>featureEncoder + reward"]
        HS --- RL
    end
    subgraph Python["Python (bots/python)"]
        CL["openscope_sim<br/>bridge client"]
        IM["Imitation of Bot A<br/>+ DAgger"]
        G{"Gate:<br/>does it land like Bot A?"}
        PPO["Per-aircraft PPO<br/>KL to the imitation network"]
        EX["export_onnx"]
    end
    RL <-->|"encoded observation,<br/>actions, reward"| CL
    CL --> IM --> G
    G -->|yes| PPO --> EX
    G -->|no| IM
    EX --> WEB["Browser:<br/>BotBRuntime (onnxruntime-web)"]
```

The network receives the encoded observation (`bot/rl/featureEncoder.js`, feature version 8: one row per
aircraft with its order history, the landing sequence, its STCA/TCAS/MSAW/APW alerts and the nearest
storm, plus global data, including dynamic weather). It first imitates Bot A;
only if it lands at least 80 % of what Bot A does does it move on to PPO. Any change to the observation or the actions requires
retraining. See [Bot B](bot-b.md) and [training](entrenamiento.md).
