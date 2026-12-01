# RJTT - Aeropuerto Internacional de Tokio

## Sobre esta instalación

El Aeropuerto Internacional de Tokio (también llamado aeropuerto de Haneda) es un aeropuerto internacional de Tokio, Japón. 

Inaugurado en 1931 como Aeródromo de Haneda con una pista de menos de 1000 ft, el aeropuerto ha crecido hasta ser el quinto del mundo por tráfico de pasajeros. Aunque desde la construcción del cercano Aeropuerto Internacional de Narita (OACI: RJAA, IATA: NRT) en 1978 se ha usado sobre todo para vuelos nacionales, en 2010 se completó la tercera terminal para vuelos internacionales, que reabrió el aeropuerto al mundo.

## Posiciones

|Indicativo           | Frecuencia | Observaciones
|---------------------|:----------:|:---------------------------------------------:|
|"TOKYO DELIVERY"     | 121.825MHz | Primaria                                      |
|                     | 121.875MHz | Cuando se asigne                              |
|"TOKYO GROUND"       | 118.225MHz | Lado este del aeropuerto (plataforma de la Terminal 2) |
|                     | 121.625MHz | Lado oeste de RWY16R/34L (plataforma de la Terminal 3) |
|                     | 121.700MHz | Lado este de RWY16R/34L (plataforma de la Terminal 1)  |
|                     | 121.975MHz | Plataforma del área R, puente de RWY05/23 e isla |
|                     | 122.075MHz | Áreas N y Q (norte del aeropuerto)            |
|"TOKYO TOWER"        | 118.100MHz | RWY16R/34L                                    |
|                     | 118.575MHz | RWY04/22                                      |
|                     | 124.350MHz | RWY16L/34R                                    |
|                     | 118.725MHz | RWY05/23                                      |
|                     | 118.800MHz |                                               |
|                     | 126.200MHz |                                               |
|"TOKYO DEPARTURE"    | 126.000MHz | Primaria (lado sur)                           |
|                     | 120.800MHz | Lado norte                                    |
|                     | 127.600MHz |                                               |
|                     | 127.500MHz |                                               |
|                     | 124.200MHz |                                               |
|                     | 119.600MHz |                                               |
|                     | 120.600MHz |                                               |
|                     | 125.525MHz |                                               |
|"TOKYO APPROACH"     | 119.100MHz | Primaria, lado sur (área de control positivo) |
|                     | 119.400MHz | Lado norte                                    |
|                     | 119.650MHz | Lado sur                                      |
|                     | 119.700MHz | Área de control positivo                      |
|                     | 125.400MHz |                                               |
|                     | 121.275MHz |                                               |
|                     | 124.400MHz |                                               |
|                     | 125.200MHz |                                               |
|                     | 125.800MHz |                                               |
|                     | 127.700MHz |                                               |
|"TOKYO RADAR"        | 124.000MHz |                                               |
|                     | 126.500MHz |                                               |
|                     | 120.200MHz |                                               |
|                     | 119.025MHz |                                               |
|                     | 120.900MHz |                                               |
|                     | 123.600MHz |                                               |
|                     | 125.100MHz |                                               |
|"TOKYO TCA"          | 121.025MHz | Asesoramiento del área de control terminal (área de RJTT) |
|                     | 119.450MHz | Área de RJAA                                  |
|"TOKYO ATIS"         | 128.800MHz |                                               |

## Espacio aéreo

Hay cuatro posiciones de radar en el Área de Control de Aproximación (ACA) de Tokio: Salidas, Aproximación, Radar y TCA, cada una dividida en sectores menores. El ACA de Tokio abarca tanto Tokio Int'l (RJTT) como Narita Int'l (RJAA); sin embargo, por la naturaleza de openScope, las aeronaves solo llegarán y saldrán de Tokio Int'l.

Como indica su nombre, las posiciones de Salidas y Aproximación atienden a las aeronaves que salen y llegan en el ACA de Tokio.

La posición de Radar se usa como posición combinada de Salidas y Aproximación, y para asistir a ambas.

Por último, la posición TCA presta servicio de asesoramiento al tráfico VFR en el Área de Control Terminal de Tokio. 

## Procedimientos de instrumentos

###Salidas

A las aeronaves de salida se les asignará su SID según el destino, como muestra la siguiente tabla.

|SID                      | Destino o aerovía                                                                         
|-------------------------|-------------------------------------------------------------------------------------------|
|BEKLA                    | Hokuriku, San-in, Corea, parte norte de China                                             |
|LAXAS                    | RJBB, RJOO, RJOS, RJBD, RPLL, WIII, WSSS, A1, Y24, A590, V71, Y52                         |
|NINOX                    | Parte norte de Kyushu, parte sur de China, RJBE, RJOB, RJOT, RJOM, RJOI, RJDC, A593       |
|RITLA                    | RJFF, RJFU, RJOA                                                                          |
|ROVER (BRUCE TRANSITION) | Norte, Europa, Turquía, Norteamérica (excepto rutas NOPAC)                                |
|ROVER (AKAGI TRANSITION) | Europa, Turquía                                                                           |
|ROVER (INUBO TRANSITION) | Rutas NOPAC, Pacífico                                                                     |
|RUTAS                    | RJAA                                                                                      |
|VAMOS                    | B586                                                                                      |
|OPPAR                    | Todos los vuelos nocturnos (EOBT entre 1350UTC y 2050UTC)                                 |

Las salidas SEKIYADO (SYE), VADAR e ISOGO no se usan para vuelos comerciales regulares.

Nota: Debido a limitaciones técnicas de openScope, la transición BRUCE de las salidas ROVER se denomina en su lugar transición AGRIS.

La pista de salida asignada a los vuelos depende de su dirección de vuelo. A continuación se muestra la asignación en los distintos escenarios de operación.

|Aerovía o punto de recorrido | Operación con viento del norte | Operación con viento del sur 1 (aproximaciones a RWY22/23 en curso) | Operación con viento del sur 2 (aproximaciones a RWY16L/R en curso entre 0600UTC y 1000UTC) 
|-------------------------|:----------------------:|:----------------------------------------------------------:|:--------------------------------------------------------------------------------------:|
|ROVER, Y884, Y885        | RWY34R                 | RWY16L                                                     | RWY16R *1                                                                              |
|Y18 *2                   | RWY05/34R              | RWY16L/16R                                                 | RWY16R/22                                                                              |
|Y20 *2                   | RWY05/34R              | RWY16L/16R                                                 | RWY16R/22                                                                              |
|Y28, Y56, XAC            | RWY05                  | RWY16R                                                     | RWY22                                                                                  |

*1 A los vuelos con destino a Europa, Turquía y Norteamérica se les asignará la RWY16L
*2 La pista de salida se asignará cuando se fije el horario del vuelo

A los pilotos se les da un ascenso inicial a 9000 ft para la salida VAMOS, a FL200 para las salidas BEKLA, LAXAS, NINOX, OPPAR y RITLA, y a FL170 para la salida ROVER.

Por obstáculos y por mitigación de ruido, los pilotos deben ascender con un gradiente del 5,0 % hasta 700 ft desde la RWY04 y la 34L/R, del 5,0 % hasta 600 ft desde la RWY22 y del 5,0 % hasta 700 ft desde la RWY05. 

###Llegadas

Tokyo Control dará las instrucciones iniciales de descenso. Los pilotos descenderán para alcanzar: FL220 en SPENS (con destino a XAC), FL230 en SELNO (con destino a AKSEL) y FL160 en TEDIX/LALID (con destino a GODIN/POLIX, respectivamente).

Tras recibir la transferencia de Tokyo Control, Tokyo Approach es responsable de: 
* emitir nuevas autorizaciones de descenso;
* asignar STAR o vectorizar las aeronaves hacia el rumbo de aproximación final si es necesario;
* emitir la autorización de aproximación;
* garantizar una separación suficiente entre aeronaves;

El viento en el simulador permitirá la "operación con viento del norte", que usa las RWY34L/R para las llegadas. Cuando ambas pistas usan aproximaciones ILS, serán las aproximaciones ILS Z RWY34L/R. En ese caso, las aeronaves deben cruzar CAMEL a 4000 ft para que la RWY34R intercepte la senda de planeo en CACAO; deben cruzar ARLON a 5000' para que la RWY34L intercepte la senda de planeo en APOLO.

## Sectores disponibles en openScope
```
Tokyo Depature
Tokyo Approach
(Tokyo Radar)
```

## Recursos adicionales
<a href="https://aisjapan.mlit.go.jp" target="_blank">Cartas proporcionadas por la Oficina de Aviación Civil de Japón (JCAB)</a> (requiere registro)
