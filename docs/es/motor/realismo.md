# Realismo operacional

La capa de realismo (`src/assets/scripts/client/realism`) añade, por encima de la física de las aeronaves, las
reglas de aeropuerto y de separación con las que trabaja un controlador real. Está siempre activa, en todos los
aeropuertos, tanto en el navegador como en el simulador headless.

## Perfiles normativos

Cada aeropuerto aplica un único conjunto de reglas, elegido a partir de su identificador ICAO o fijado con
`regulatoryProfile` en el archivo del aeropuerto:

| Perfil | Aeropuertos | Esquema de estela | Radar | Aproximación final | Llegada / salida |
|---|---|---|---|---|---|
| `EASA` | Europa (E, L, BI) | RECAT-EU | 3 nm / 1000 ft | 2,5 nm | 2 nm |
| `FAA` | Estados Unidos (K, P, TJ, TI) | FAA JO 7110.65 | 3 nm / 1000 ft | 3 nm | 2 nm |
| `ICAO` | el resto del mundo | ICAO Doc 4444 (J/H/M/L) | 3 nm / 1000 ft | 3 nm | 2 nm |

Todos los perfiles limitan el uso de la pista a 5 kt de viento de cola y 20 kt de viento cruzado.

Las pistas paralelas cuyos ejes distan al menos 1035 m (3400 ft), 4300 ft con el perfil `FAA`, se vuelan como
aproximaciones paralelas independientes (Doc 4444 6.7.3.2 modo 1; 7110.65 5-9-7).

## Reglas

Las reglas se ordenan en niveles. Un nivel inferior siempre prevalece: ninguna ganancia en un nivel superior
compensa una infracción en uno inferior.

| Nivel | Regla | Qué se comprueba | Referencia |
|---|---|---|---|
| 0 Seguridad | `RUNWAY_INCURSION` | un aterrizaje o despegue en una pista ocupada | Doc 4444 7.10, 7.11; 7110.65 3-9-6, 3-10-3 |
| 0 Seguridad | `TERRAIN_COLLISION` | una aeronave por debajo del terreno | Doc 4444 8.6.5.2 |
| 0 Seguridad | `MINIMUM_ALTITUDE` | una aeronave en vectores por debajo de la altitud mínima de vectores | Doc 4444 8.6.5.2; 7110.65 5-6-1 |
| 1 Separación | `RADAR_SEPARATION` | menos del mínimo radar, lateral y verticalmente | Doc 4444 8.7.3; 7110.65 5-5-4 |
| 1 Separación | `FINAL_APPROACH_SEPARATION` | menos del mínimo entre aeronaves consecutivas en la misma final | Doc 4444 8.7.3.2 |
| 1 Separación | `WAKE_ARRIVAL` | menos de la distancia de estela en la misma final | Doc 4444 8.7.3.4; RECAT-EU; 7110.65 5-5-4 |
| 1 Separación | `WAKE_DEPARTURE` | menos del tiempo de estela entre salidas | Doc 4444 5.8.3; RECAT-EU; 7110.65 3-9-6 |
| 1 Separación | `ARRIVAL_DEPARTURE` | una carrera de despegue con una llegada a menos de 2 nm | Doc 4444 7.11.3; 7110.65 3-9-6 |
| 1 Separación | `EMERGENCY_DEADLINE` | una aeronave en emergencia que no ha aterrizado antes de su plazo, o que sale del espacio aéreo | Doc 4444 15.1.1-15.1.3; 7110.65 10-2-5 |
| 2 Procedimiento | `RUNWAY_WIND_LIMIT` | una pista usada más allá de sus límites de viento | Doc 4444 7.2.3 |
| 3 Eficiencia | `GO_AROUND` | una aproximación frustrada | criterios de aproximación estabilizada |

Detalles:

- **La separación radar** se comprueba entre aeronaves bajo nuestro control, ambas al menos 1000 ft por encima
  del aeropuerto (por debajo rigen las reglas de pista). No se aplica a aeronaves establecidas en
  aproximaciones a pistas paralelas independientes distintas (véase arriba), ni entre aeronaves establecidas
  en aproximaciones paralelas dependientes que mantengan el mínimo diagonal de la separación entre sus pistas
  (7110.65 5-9-6), ni a salidas de pistas paralelas con rumbos que divergen 15 grados o más y se alejan.
  Mientras no están establecidas, las aeronaves que giran hacia localizadores adyacentes necesitan el mínimo
  radar o el vertical como todas las demás. Una pérdida cuenta una sola vez, por mucho que dure. A las parejas
  que entran en nuestro espacio aéreo ya demasiado cerca se les dan 60 segundos para separarse.
- **La estela turbulenta** trata las pistas paralelas a menos de 2500 ft como una sola pista. Las categorías de
  las aeronaves salen de `recatEu` y `wakeFaa` en los archivos de aeronave.
- **La altitud mínima de vectores** es la parte superior de la banda de terreno de 1000 ft más alta en un radio
  de 3 nm, más 1000 ft de margen sobre obstáculos. Se aplica a las aeronaves que vuelan un rumbo asignado,
  salvo las que ascienden, las salidas a menos de 10 nm del aeropuerto y las establecidas en una aproximación.
  Requiere un archivo de terreno.

## Pistas y aproximaciones

- Una aeronave que aterriza ocupa su pista (ambas cabeceras) durante su tiempo de ocupación de pista, de 45 a
  70 segundos según la categoría RECAT-EU, variado entre el 90 % y el 120 %. Una salida la ocupa desde el
  inicio de su carrera de despegue hasta que está en el aire pasado el final de la pista.
- Los pilotos comprueban la aproximación a 1000 ft sobre el umbral. Si no están establecidos en el
  localizador y la senda de planeo, o van más de 20 kt por encima de su velocidad de aterrizaje, hacen una
  frustrada. Planean estar a velocidad de aterrizaje 0,5 nm antes de ese punto, así que el controlador debe
  tenerlas lo bastante lentas en el fijo de aproximación final (160 kt es lo habitual).
- A 200 ft sobre el umbral, los pilotos hacen una frustrada si la pista está ocupada.
- El controlador puede ordenar una frustrada con `ga`.
- El rodaje hasta la pista dura lo que indique `taxiTimes` del aeropuerto, o 5 minutos, variado entre el 85 % y
  el 125 %. Cualquier aeronave en el punto de espera puede ser autorizada a despegar.
- La configuración de pistas se elige según el viento al cargar el aeropuerto; véase `runwayConfigurations` en
  el [formato de aeropuerto](../aeropuertos/formato-aeropuerto.md).

## Emergencias

Las aeronaves declaran emergencias (squawk 7700) con la probabilidad de la opción de juego (el 1 % de los
vuelos por defecto): las llegadas una vez bajo nuestro control y las salidas justo después del despegue
(vuelven a aterrizar). Deben aterrizar antes de un plazo; aterrizar a tiempo puntúa `EMERGENCY_LANDING` y no
conseguirlo es la regla de nivel 1 `EMERGENCY_DEADLINE`. Las aeronaves en emergencia rechazan las esperas y
siguen emitiendo 7700. Los detalles están en [emergencias](../guia-jugador/emergencias.md).

## Métricas

`RealismController#getObservation().metrics` devuelve:

- aterrizajes, despegues y movimientos por hora
- frustradas y tiempo total sin separación
- tiempo medio en el espacio aéreo y millas recorridas de las llegadas
- tiempo medio en tierra y espera en el punto de espera de las salidas
- consumo estimado de combustible y CO2

El combustible usa caudales fijos por categoría RECAT-EU. Sirve para comparar estrategias, no para predecir el
combustible de un vuelo real.
