# Voice and natural language

You can give instructions by speaking or typing normal ATC phraseology sentences, in English or Spanish. The
simulator translates them into its command and **types them in the command bar for you to confirm with Enter**:
it never sends anything without your confirmation.

## Voice

1. In the options, *Voice commands (hold F2)*: **English** or **Español**.
2. Hold down **F2**, say the instruction and release.
3. Check the proposed command in the bar and press **Enter**.

It needs Chrome or Edge (Web Speech API). In Chrome the audio is processed by Google's speech service.

```mermaid
sequenceDiagram
    participant J as Controller
    participant M as Microphone (Web Speech API)
    participant N as Normaliser
    participant I as Interpreter
    participant B as Command bar
    J->>M: holds F2 and speaks
    M->>N: transcript (up to 3 alternatives)
    N->>I: numbers as digits, flight levels, runways
    I->>I: callsign among the aircraft on screen + grammar per instruction
    I->>B: "ibe1234 fh l 270 a 50"
    J->>B: Enter
```

## Typed natural language

Type the sentence as it is in the command bar ("iberia 1234 vire a la izquierda rumbo 270 y descienda a 5000").
If it is not a valid simulator command, it is interpreted and the command is proposed: "did you mean: IBE1234 fh l 270 a 50?".
Press Enter to send it.

## Callsign

It is looked up only among the aircraft on screen, by ICAO code ("IBE1234", "ibe 1234") or by the airline's radio
callsign ("Iberia uno dos tres cuatro", "Ryanair…", "Speedbird…"). A small error in the airline name is tolerated,
**never in the flight number**: if the number matches no aircraft, nothing is proposed.

## Accepted phrases

Numbers can be said digit by digit ("dos siete cero", "tree four zero", "niner") or as a quantity ("cinco mil",
"three thousand five hundred", "tres mil quinientos"). Several instructions in the same sentence are proposed in the
order in which they were said.

| Instruction | English | Spanish | Command |
|---|---|---|---|
| Heading | turn left/right heading 270 · fly heading 270 | vire/gire a la izquierda/derecha rumbo 270 · rumbo 270 | `fh l 270` |
| Altitude | climb/descend (and maintain) 5000 · flight level 120 · maintain 3500 | ascienda/descienda (y mantenga) 5000 · suba/baje a nivel de vuelo 120 | `a 50`, `a 120` |
| Expedite | … expedite | … expedito | `a 40 ex` |
| Speed | reduce/increase speed (to) 180 (knots) | reduzca/aumente velocidad 180 (nudos) | `sp 180` |
| Direct | proceed direct (to) NANDO · direct to NANDO | proceda directo a NANDO · directo a NANDO | `pd NANDO` |
| Hold | hold at RESBI | mantenga en espera sobre RESBI · espere sobre RESBI | `hold RESBI` |
| ILS | cleared ILS (approach) runway 32 left | autorizado (aproximación) ILS pista tres dos izquierda | `i 32L` |
| Landing | cleared to land (runway 32L) | autorizado a aterrizar (pista 32L) | `land` |
| Go-around | go around | motor y al aire · frustre | `ga` |
| Taxi | taxi (to) runway 36L | ruede (a la) pista 36L | `taxi 36L` |
| Line up | line up and wait | alinee y espere | `lineup` |
| Takeoff | cleared for takeoff | autorizado a despegar | `cto` |
| Cancel takeoff | stop immediately · cancel takeoff clearance | pare inmediatamente · cancelo autorización de despegue | `abort` |
| Procedure | climb via SID · descend via STAR | ascienda según la SID · descienda según la STAR | `cvs`, `dvs` |
| Transponder | squawk 4521 | transponda 4521 | `sq 4521` |

Fixes are recognised with an error of one letter at most, and only if there is no ambiguity with another fix at the airport.

## For developers

- `src/assets/scripts/client/voice/phraseologyNormalizer.js`: cleaning and numbers.
- `src/assets/scripts/client/voice/commandInterpreter.js`: callsign and grammar (`INSTRUCTIONS`).
- `src/assets/scripts/client/voice/SpeechRecognitionController.js`: Web Speech API and F2.
- Test corpus: `test/voice/commandInterpreter.spec.js` (35 phrases in English and 30 in Spanish, all correct).
