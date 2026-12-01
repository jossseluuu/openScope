### Sobre esta instalación
Schiphol Approach (LVNL), Países Bajos

Schiphol Approach controla las llegadas y salidas del aeropuerto de Ámsterdam-Schiphol, uno de los más concurridos de Europa y hub de KLM. Su tráfico es una densa mezcla de vuelos europeos e intercontinentales.

### Espacio aéreo
El espacio aéreo es la TMA SCHIPHOL (partes 1 a 8), tal como se publica en ENR 2.1 (AIRAC AMDT 11-2026), con la CTR SCHIPHOL (del suelo a 3000 ft) de AD 2 EHAM. Las partes de la TMA tienen límites inferiores de entre 1500 ft y FL055, y la TMA termina en FL095. Sobre la parte 1, una capa de FL095 a FL195 representa los sectores de control de Ámsterdam (véase Desviaciones respecto a la realidad). **Una aeronave que descienda por debajo del límite inferior de la parte en la que se encuentra abandona el espacio aéreo**, y una llegada que lo haga se pierde. La altitud de transición es 3000 ft; las salidas se autorizan inicialmente a 6000 ft.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después aparecen nuevas llegadas en su STAR poco antes del límite del espacio aéreo, separadas al menos 75 segundos. El tráfico es una estimación: unas 18 llegadas y 16-24 salidas por hora.

### Configuraciones de pistas
Schiphol tiene seis pistas: 18R/36L (Polderbaan, 3800 m), 18C/36C (3300 m), 18L/36R (3400 m), 06/24 (3439 m), 09/27 (3453 m) y 04/22 (2020 m). La pista 18R se usa solo para aterrizar y la 36L solo para despegar; la 18L se usa solo para despegar y la 36R solo para aterrizar. ATC selecciona la combinación en uso a partir de un sistema de pistas preferentes; se modelan dos combinaciones habituales:

- **Sur:** las llegadas aterrizan en 18R y 18C, y las salidas usan 24 y 18L.
- **Norte:** las llegadas aterrizan en 36R y 06, y las salidas usan 36L y 36C.

Las llegadas por `ARTIP` (desde el este) aterrizan en 18C o 06, y las llegadas por `SUGOL` y `RIVER` aterrizan en 18R o 36R. Las salidas hacia el oeste y el sur despegan de 24 o 36L, y las demás de 18L o 36C. openScope elige la combinación según el viento.

### Procedimientos instrumentales
Todas las SID y STAR son RNAV1.

- **SID:** todas las SID de AD 2.22 cuyos puntos de recorrido están publicados, desde las pistas 04, 06, 09, 18C, 18L, 22, 24, 27, 36C y 36L. Las SID suplementarias de la 36L están disponibles, pero el tráfico no las usa.
- **STAR:** terminan en uno de los tres fijos de aproximación inicial, `ARTIP`, `SUGOL` y `RIVER`, a FL070-FL100. Desde ahí, la aproximación inicial e intermedia se vuela con vectores radar, como en el aeropuerto real.

### Operaciones en tierra
Los tiempos de rodaje son aproximados: unos 15 minutos hacia y desde la Polderbaan (18R/36L), y de 6 a 8 minutos para las demás pistas.

### Terreno
El aeropuerto se encuentra 11 ft por debajo del nivel del mar, en el pólder de Haarlemmermeer. El entorno es llano; el mapa base muestra la costa y los lagos interiores.

### Aeropuertos de interés

#### EHAM (aeropuerto principal)
Aeropuerto de Ámsterdam-Schiphol

Situado a 9 km al suroeste de Ámsterdam, a una elevación de 11 ft por debajo del nivel del mar.

### Desviaciones respecto a la realidad
- La TMA SCHIPHOL termina en FL095. La capa de FL095 a FL195 sobre la parte 1 no forma parte de la TMA: representa los sectores de control de Ámsterdam, de modo que las llegadas y salidas permanezcan dentro del espacio aéreo.
- Solo se modelan dos combinaciones de pistas, y el reparto de llegadas y salidas entre sus pistas está simplificado.
- No se modelan siete SID cuyos puntos de recorrido no están publicados en las cartas que lee el script de generación, ni la STAR `RKN2A`.
- No se modelan las transiciones nocturnas.
- No se modelan Lelystad, Róterdam ni las áreas militares.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y aerolíneas son estimaciones.

### Recursos adicionales
LVNL, eAIP Países Bajos, AD 2 EHAM (https://eaip.lvnl.nl/)
