# Safety nets: STCA, TCAS, MSAW and APW

Four systems, as in real life, that warn before a conflict becomes a loss of separation, a collision with
terrain or an entry into a restricted zone. They live in `src/assets/scripts/client/safety/`: the pure logic in
`safetyNetLogic.js` (tested in `test/safety/safetyNetLogic.spec.js`) and their integration in
`SafetyNetController.js`, which the `RealismController` runs every game second. The rules and their values are
in the specification sheet: [STC, TCA, MSW and APW](../especificacion/alertas.md).

| System | Where it acts | What it does | Scores |
|---|---|---|---|
| **STCA** | On the ground, for the controller | Predicts each pair 120 s ahead and warns: amber if separation will be lost in ≤ 120 s, red if in ≤ 60 s | No (the loss of separation scores) |
| **TCAS II** | Onboard | TA (traffic advisory) and RA (resolution advisory): the pilot climbs, descends or levels off above the clearance | `TCAS_RA` -150 once per encounter |
| **MSAW** | On the ground | Warns if an aircraft will be below the MVA in 30 s | No (`MINIMUM_ALTITUDE_VIOLATION` scores) |
| **APW** | On the ground | Warns if an aircraft will enter a restricted zone below its ceiling in 60 s | No (`RESTRICTED_AREA_ENTRY` scores) |

An altitude order contrary to an RA scores `INSTRUCTION_CONTRARY_TO_RA` (-300, safety level).

## STCA

- Only between controlled aircraft above 1000 ft AGL (below that, aerodrome control prevails).
- Linear prediction with ground speed and vertical speed, **respecting the cleared altitude** (an aircraft
  climbing to 9000 ft is not predicted at 12 000 ft).
- Minima of the airport's regulatory profile (3 NM and 1000 ft − 50 ft of mode C tolerance).
- It does not warn about pairs separated by other means, with the same exemptions as the separation rule:
  same final, independent parallel approaches and divergent parallel departures.

## TCAS II

```mermaid
stateDiagram-v2
    direction LR
    [*] --> CLEAR
    CLEAR --> TA: intruder within tau TA and ZTHR TA
    TA --> CLEAR: the threat disappears
    TA --> RA: within tau RA and ZTHR RA, and above 1000 ft AGL
    CLEAR --> RA: direct RA threat
    RA --> RA: threat persists, the pilot flies the RA
    RA --> CLEAR: 3 s without threat: clear of conflict, returns to the clearance
```

- **Equipment:** all aircraft except light wake category ones (approximation of the European ACAS II mandate).
- **Thresholds** by sensitivity level (SL2 to SL7), according to height above terrain and altitude: modified
  horizontal tau with DMOD and vertical tau with ZTHR (table in [TCA-001](../especificacion/alertas.md#tca-001)).
- **Coordinated senses:** if by leveling off both already keep ALIM, both level off; otherwise, the upper one
  climbs and the lower one descends, without crossing. If the other aircraft already has an RA against this
  one, the complementary sense is taken.
- **Inhibitions:** no RA below 1000 ft AGL, no descend RA below 1100 ft AGL, no climb RA at the aircraft's
  ceiling.
- **Pilot:** after a 5 s reaction time it climbs or descends at 1500 ft/min (or levels off), reports "TCAS RA,
  climb/descend/level off" and rejects any altitude order ("unable, TCAS RA"). The clearance (MCP altitude)
  is kept: when finished it says "clear of conflict, returning to …" and returns to it.
- **Bots:** the safety shield does not let them give altitude or procedure orders to an aircraft under an RA.

```mermaid
sequenceDiagram
    participant SN as SafetyNetController
    participant A as Aircraft A (above)
    participant B as Aircraft B (below)
    participant RB as Rulebook
    SN->>SN: RA threat between A and B
    SN->>A: RA climb (effective in 5 s)
    SN->>B: RA descend (complementary)
    SN->>RB: TCAS_RA (once per encounter, -150)
    A-->>SN: "TCAS RA, climb"
    Note over A,B: they fly the RA at 1500 ft/min
    SN->>A: 3 s without threat: end of RA
    A-->>SN: "clear of conflict, returning to 9000"
```

## MSAW and APW

- **MSAW:** only at airports with terrain, for controlled aircraft that are not climbing, outside the final and
  not departing within 10 NM of the airport. It immediately discards those that cannot go below the airport's
  highest MVA (this avoids costly terrain queries).
- **APW:** the airport's restricted zones (`restricted`), below their ceiling.

## On the radar

The data block turns **amber** (preventive STCA, TA) or **red** (STCA alert, RA, MSAW, APW) and shows the alert
name above it. Emergencies keep their own red.

## Options

- Game: *Safety nets (STCA, TCAS, MSAW, APW)*: enabled by default.
- Headless: `run-bot.js --safety-nets off`, `HeadlessSimulator.reset(..., { safetyNets: false })`.

## Bot observation

`BotApi` adds to each aircraft `safetyNet: { stca, tcas, raSense, msaw, apw }`. **It is not yet in the Bot B
encoding** (features version 7): it enters in version 8, together with the weather, to retrain only once.
