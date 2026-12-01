### Acerca de esta instalación
TRACON de Atlanta (A80), Peachtree City, Georgia, EE. UU.  
1.193.710 operaciones anuales en 2017 (<a href="https://aspm.faa.gov/opsnet/sys/Tracon.asp" target="_blank">FAA ATADS</a>)

Situada a 20 millas al suroeste de KATL y a casi 30 millas del centro de Atlanta, la TRACON A80 es una de las instalaciones de control más transitadas del mundo. Controla una enorme área del centro-norte de Georgia, así como partes de Carolina del Sur y Alabama, y abarca más de 200 aeropuertos, entre ellos el aeropuerto más transitado del mundo, Hartsfield–Jackson Atlanta International (KATL).

### Espacio aéreo
Debido a su enorme tamaño, la TRACON A80 se divide en 4 sectores principales: Atlanta, Macon, Columbus y Athens. Sin embargo, en nuestro simulador solo está disponible el sector de Atlanta; se extiende 40 nm alrededor de KATL hasta 14.000 ft. Existe espacio aéreo de clase B con techo de 12.500 ft sobre el área metropolitana de Atlanta.

### Sectores disponibles en openScope
La TRACON A80 tiene un gran número de posiciones distintas y es muy difícil encontrar información precisa y actualizada sobre la sectorización del espacio aéreo, por lo que la información siguiente puede no ser exacta al 100 %.
```
ANW - North-West Approach      -----\
ANE - North-East Approach           |
ASW - South-West Approach           |
ASE - South-East Approach           |
DN  - North Departure               |
DS  - South Departure               |---> ATL positions
DE  - East Departure                |
DW  - West Departure                |
FN  - Final North (RWYs 8/2         |
FC  - Final Center (RWYs 9/27)      |
FS  - Final South (RWY 10/28)  -----/
SNW - North-West Satellite
SNE - North-East Satellite
SSW - South-West Satellite
SSE - South-East Satellite
CSG - Columbus Approach
MCN - Macon Approach
AHN - Athens Approach
```
El espacio aéreo disponible en openScope es una combinación de todas las posiciones de ATL en el sector de Atlanta.

### Aeropuertos de interés

#### KATL (aeropuerto principal)
Hartsfield–Jackson Atlanta International  
881.355 operaciones anuales

Construido originalmente sobre un circuito de carreras abandonado, el Atlanta Speedway, Candler Field se inauguró en 1926. Ya en 1957, el aeródromo, entonces Atlanta Municipal Airport, era el aeropuerto más transitado de EE. UU., con más de dos millones de pasajeros, y, entre el mediodía y las 2 de la tarde de cada día, se convertía en el aeropuerto más transitado del mundo. Hoy, Hartsfield–Jackson es el aeropuerto más transitado del mundo por tráfico de pasajeros y operaciones de aeronaves, con más de 100 millones de pasajeros y casi un millón de vuelos al año. Es el principal hub de Delta Airlines, que opera más de 1.000 vuelos diarios, por lo que, para evitar confusiones, la calle de rodaje Delta se denomina calle de rodaje Dixie.

##### Procedimientos de vuelo por instrumentos
Para ayudar a los controladores con las enormes masas de tráfico que entran y salen de Atlanta cada día, los procedimientos se diseñan con mucho cuidado y se revisan con regularidad para minimizar la carga de trabajo. Todos los procedimientos para aeronaves a reacción están muy automatizados, de modo que la tarea principal del controlador es mantener separación suficiente entre las aeronaves que llegan y salen del área.

##### Configuración de pistas
ATL tiene 5 pistas paralelas, la más reciente (10/28) inaugurada en 2006. Normalmente, las pistas interiores (8R/26L y 9L/27R) se utilizan para salidas, mientras que las exteriores (8L/26R y 9R/27L) se utilizan para llegadas. Desde la construcción de la pista 10/28 son posibles aproximaciones triples simultáneas, lo que aumenta la capacidad del aeropuerto en un 40 %. Esta pista también puede utilizarse para salidas hacia el este con tráfico extremadamente intenso, si los controladores lo consideran necesario. Las tablas siguientes muestran qué pistas se utilizan normalmente para todos los procedimientos RNAV; el ATC siempre puede cambiar el uso para mejorar el flujo de tráfico.
```
+-----------------+  +--------------------------+
|       SIDs      |  |   STARs (Landing East)   |
| 8R/26L | 9L/27R |  |   8L   |   9R   |   10   |
+--------+--------+  +--------+--------+--------+
| CUTTN2 | BANNG2 |  | CHPPR1 | GLAVN1 | GNDLF2 |
+--------+--------+  +--------+--------+--------+
| KAJIN2 | GAIRY2 |  | ONDRE1 |        | SITTH2 |
+--------+--------+  +--------+--------+--------+
| NASSA2 | HAALO2 |  | OZZZI1 |        |        |
+--------+--------+  +--------+--------+--------+
| PADGT2 | JACCC2 |  +--------------------------+
+--------+--------+  |   STARs (Landing West)   |
| PENCL2 | PHIIL2 |  |   26R  |   27L  |   28   |
+--------+--------+  +--------+--------+--------+
| POUNC2 | PLMMR2 |  | CHPPR1 | OZZZI1 | HOBTT2 |
+--------+--------+  +--------+--------+--------+
| SMKEY2 | SMLTZ2 |  | ONDRE1 |        | JJEDI2 |
+--------+--------+  +--------+--------+--------+
| VARNM2 | VRSTY2 |  | GLAVN1 |        |        |
+--------+--------+  +--------+--------+--------+
```
En openScope, KATL funciona en configuración oeste, es decir, las pistas 26L, 27R y 28 se utilizan para salidas, mientras que las llegadas usan las pistas 26R, 27L y 28.

#### KPDK
Aeropuerto DeKalb–Peachtree  
159.252 operaciones anuales  
15,6 nm al noreste de KATL

Originalmente un campo de entrenamiento militar de la Primera Guerra Mundial y después una estación aeronaval de la Segunda Guerra Mundial, es ahora el segundo aeropuerto más transitado de Georgia y ayuda a descongestionar buena parte del tráfico de aviación general de ATL. También tiene servicios de aerolínea operados por Ultimate Air Shuttle a Cincinnati, OH, y por Southern Airways Express a Memphis, TN, y Destin, FL.

#### KLZU
Aeropuerto del condado de Gwinnett en Briscoe Field  
94.462 operaciones anuales  
31,0 nm al noreste de KATL

Briscoe Field es un aeropuerto municipal que atiende aviación general, principalmente instrucción de vuelo, así como servicios de taxi aéreo y ambulancia aérea.

#### KRYY
Aeropuerto Int'l del condado de Cobb - McCollum Field  
62.126 operaciones anuales  
24,1 nm al noroeste de KATL

McCollum Field se inauguró en 1960, concebido como un pequeño aeródromo para aviación general y aeropuerto de descongestión de Hartsfield-Jackson (ATL) y DeKalb-Peachtree (PDK). Los vuelos turísticos son muy populares en el aeropuerto, en gran parte por su proximidad a los pintorescos montes Apalaches.

#### KFTY
Aeropuerto del condado de Fulton  
49.629 operaciones anuales  
9,7 nm al noroeste de KATL

También conocido como Charlie Brown Field, es un aeropuerto de descongestión de aviación general bastante concurrido, con más de 100 operaciones diarias de aeronaves.

#### KMGE
Base de la Reserva Aérea de Dobbins  
~14.000 operaciones anuales  
17,2 nm al noroeste de KATL

Originalmente llamado Rickenbacker Field, el aeropuerto se utilizaba para la instrucción de vuelo de aviadores navales. En 1942, la Bell Aircraft Corporation abrió una fábrica de aeronaves que produjo un total de 668 B-29 Superfortress antes de cerrar en 1946. El aeródromo siguió abierto tras la guerra y se convirtió en la base de la Guardia Nacional Aérea de Georgia (ANG) y de la Reserva de la Fuerza Aérea. En 1951, Lockheed Aircraft Corporation se hizo cargo de la antigua fábrica para construir B-47 Stratojet. A lo largo de los años, la planta de Lockheed ha construido el C-140 JetStar, el C-130 Hercules, el C-141 Starlifter y el C-5 Galaxy. Hasta hoy, Lockheed Martin continúa la producción del C-130 Hercules, el F-22 Raptor y el Joint Strike Fighter en Dobbins ARB.

### Recursos adicionales
<a href="https://skyvector.com/airport/ATL/Hartsfield-Jackson-Atlanta-International-Airport" target="_blank">Cartas</a>
