### Sobre esta instalación
ACC de Madrid / Aproximación de Madrid (ENAIRE), Torrejón, España
68,2 millones de pasajeros en 2025

Aproximación de Madrid controla la TMA MADRID, una gran área terminal que va desde la sierra de Guadarrama, al norte, hasta La Mancha, al sur, y hasta FL245. Barajas es el principal centro de conexiones de Iberia, Iberia Express, Air Nostrum (Iberia Regional), LEVEL y Air Europa, y la puerta de entrada más activa entre Europa y Latinoamérica.

### Espacio aéreo
El espacio aéreo es la TMA MADRID tal como se publica en ENR 2.1 (AIRAC 2610), hasta FL245, formada por sus 26 sectores (TMAD-1 a TMAD-25, TMAD-CV y TMAD-MDR). Cada sector tiene su propio límite inferior, desde 3000 ft sobre La Mancha hasta 9500 ft sobre la sierra de Guadarrama; solo la CTR MADRID con TMAD-MDR por encima llega hasta la superficie alrededor de Barajas, Getafe y Cuatro Vientos. **Una aeronave que descienda por debajo del límite inferior del sector en el que se encuentra abandona el espacio aéreo**, y una llegada que lo haga se pierde. Los límites inferiores de los sectores se muestran en la pantalla. Por debajo de FL195 la TMA es de clase A y por encima de FL195 es de clase C. La altitud de transición es 13000 ft y las salidas se autorizan inicialmente a 13000 ft en todas las SID.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después, las nuevas llegadas aparecen en su STAR poco antes del límite del espacio aéreo, con al menos 60 segundos de separación entre ellas. El tráfico sigue la media de 2025 (430.616 movimientos, unas 33 llegadas y 33 salidas por hora en un día de 18 horas).

### Configuraciones de pista
Barajas tiene cuatro pistas dispuestas en dos pares paralelos: la 18L/36R y la 18R/36L van de norte a sur, y la 14L/32R y la 14R/32L van de noroeste a sureste.

- **Configuración norte (preferente):** las llegadas aterrizan en la 32L y la 32R, y las salidas usan la 36L y la 36R.
- **Configuración sur:** las llegadas aterrizan en la 18L y la 18R, y las salidas usan la 14L y la 14R.

openScope usa la configuración norte salvo que el viento dé más de 5 kt de viento de cola o 20 kt de viento cruzado en sus pistas, en cuyo caso usa la configuración sur. El tráfico se genera para la configuración en uso.

A las llegadas se les asigna pista según su sector de entrada: el tráfico del **este** aterriza en la 32R (sur: 18L) y el del **oeste** aterriza en la 32L (sur: 18R). Solo hay aproximaciones ILS disponibles en la 32L, 32R, 18L y 18R.

### Procedimientos de instrumentos
Todas las SID son RNAV1 y terminan en uno de los ocho puntos de salida de la TMA: `BARDI`, `CCS`, `ZMR`, `SIE`, `PINAR`, `RBO`, `NANDO` y `VTB`. Cada pista tiene su propio conjunto de procedimientos, identificados por la última letra (por ejemplo `SIE6L` desde la 36L o `SIE3W` desde la 36R). Las aeronaves de la lista de aeronaves pesadas publicada en el AIP deben usar las SID `X` desde la 36L.

Las STAR se agrupan por configuración:

- **Configuración sur:** las STAR `A` (`MORAL7A`, `NONTU3A`, `RIDAV3A`, `SOTUK7A`, `TLD7A`, `ZMR5A`) terminan en `RILKO`, mientras que las STAR `B`/`E` (`ADUXO7B`, `BANEV3B`, `PRADO8E`, `TERSA7E`, `VILLA7E`) terminan en `LULER`.
- **Configuración norte:** las STAR `C` (`MORAL6C`, `NONTU5C`, `RIDAV5C`, `SOTUK5C`, `TLD4C`, `ZMR6C`) terminan en `FAFEQ`, mientras que las STAR `D`/`Z` (`ADUXO3D`, `BANEV5D`, `PRADO4D`, `TERSA4Z`, `VILLA4D`) terminan en `RUDBI`.

Desde el último fijo de la STAR, las aeronaves deben vectorizarse al ILS.

### Operaciones en tierra
Los tiempos de rodaje desde las terminales hasta los puntos de espera son largos: unos 10 minutos a la 36L, 8 minutos a la 36R, 7 minutos a la 14L y 9 minutos a la 14R (tiempos aproximados sin demoras, que varían de un vuelo a otro).

### Terreno
La sierra de Guadarrama se alza hasta 7970 ft a unas 25 nm al noroeste del aeropuerto, y el terreno al norte de Madrid supera los 3000 ft. Las altitudes mínimas de vectorización en openScope son 4000 ft alrededor del aeropuerto y hasta 9000 ft sobre las montañas.

### Aeropuertos de interés

#### LEMD (aeropuerto principal)
Aeropuerto Adolfo Suárez Madrid-Barajas
68,2 millones de pasajeros (2025)

Madrid-Barajas es el mayor aeropuerto de España, situado a 13 km al noreste del centro de la ciudad, a una elevación de 1998 ft. Sus cuatro pistas están entre las más largas de Europa; la 18R/36L mide 4179 m.

#### LETO
Base Aérea de Torrejón
5 nm al este de LEMD

Una base aérea militar del Ejército del Aire y del Espacio, utilizada también por vuelos gubernamentales y de Estado.

#### LEGT
Base Aérea de Getafe
14 nm al suroeste de LEMD

Una base aérea militar y planta de Airbus Defence and Space, donde con frecuencia pueden verse aviones A400M y A330 MRTT.

#### LECU
Aeropuerto de Madrid-Cuatro Vientos
12 nm al suroeste de LEMD

El principal aeródromo de aviación general e instrucción de vuelo de Madrid.

### Diferencias con la realidad
- Los tramos de rumbo hasta altitud (CA) y de rumbo para interceptar (VI) al inicio de las SID no se modelan. Las aeronaves vuelan directamente al primer fijo una vez en el aire.
- Las aproximaciones RNP APCH y RNP AR no se modelan, por lo que las aeronaves en llegada deben vectorizarse al ILS.
- Los arcos de los límites de los sectores de la TMA se dibujan como segmentos rectos cada 2 grados, y el terreno solo se modela dentro de la TMA.
- Las curvas de nivel del terreno se generan a partir de los AWS Terrain Tiles (derivados de SRTM y otros datos de elevación de dominio público) y son aproximadas. Las altitudes mínimas de vectorización (MVA) se calculan a partir de ellas y no reproducen la carta MVA publicada.
- En la configuración sur, las salidas a `BARDI`, `CCS`, `ZMR` y `SIE` usan la 14R y las demás usan la 14L.

### Recursos adicionales
ENAIRE AIP España, AD 2-LEMD (https://aip.enaire.es/AIP/#LEMD)
