### Sobre esta instalación
Aproximación de Palma (ENAIRE), España

Aproximación de Palma controla las llegadas y salidas de Palma de Mallorca, el tercer aeropuerto más activo de España y uno de los aeropuertos de ocio más activos de Europa. En verano, gran parte de su tráfico son vuelos de corto y medio radio a Alemania, el Reino Unido y el resto de Europa, junto con vuelos nacionales a la península y a las demás islas Baleares.

### Espacio aéreo
El espacio aéreo es la TMA PALMA (sectores TPAM-1 a TPAM-24) junto con la CTR PALMA DE MALLORCA, tal como se publica en ENR 2.1 y AD 2-LEPA/LESJ (AIRAC 2610), hasta FL245. Cubre Mallorca, Menorca e Ibiza, y sus sectores tienen límites inferiores distintos: desde 1000 ft al suroeste de Ibiza hasta 6000 ft sobre el mar al norte de Mallorca, 4500-5800 ft sobre la sierra de Tramuntana y 1300-1800 ft en los sectores de aproximación TPAM-20 y TPAM-21, a ambos lados de la CTR. La CTR (de la superficie a 4500 ft) llega hasta la superficie alrededor del aeropuerto. Las CTR de Ibiza y Menorca no forman parte de la TMA: por debajo del límite inferior de los sectores de la TMA que las rodean no hay espacio aéreo controlado. **Una aeronave que descienda por debajo del límite inferior del sector en el que se encuentra abandona el espacio aéreo**, y una llegada que lo haga se pierde. La altitud de transición es 6000 ft y las salidas se autorizan inicialmente a 6000 ft.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después, las nuevas llegadas aparecen en su STAR poco antes del límite del espacio aéreo, con al menos 120 segundos de separación entre ellas. El tráfico es una estimación para un día de verano: unas 16 llegadas y 16 salidas por hora.

### Configuraciones de pista
Palma tiene dos pistas paralelas: la 06L/24R (3270 m) y la 06R/24L (3000 m).

- **Configuración oeste (preferente):** las llegadas aterrizan en la 24L y las salidas usan la 24R.
- **Configuración este:** las llegadas aterrizan en la 06L y las salidas usan la 06R.

openScope usa la configuración oeste salvo que el viento dé más de 5 kt de viento de cola o 20 kt de viento cruzado en sus pistas (el AIP la mantiene hasta 10 kt de viento de cola, pero openScope aplica los límites de EASA a todos los aeropuertos europeos). El tráfico se genera para la configuración en uso. Hay aproximaciones ILS disponibles en la 06L, 24L y 24R.

### Procedimientos de instrumentos
Las SID se modelan para la pista de salida de cada configuración:

- **24R:** las SID `A`. Las salidas hacia el oeste ascienden por el R-236 JOA hasta `BAKAX` (2000 ft o por encima) y después giran hacia el norte o el oeste; las salidas hacia el sur y el este giran a la izquierda hacia `PITUX` y `XURAL`. Las salidas `ISTER`, `MEROS` y `MORSS` vuelan después sobre `PTC` y el VOR `MHN` en Menorca.
- **06R:** las SID convencionales `B` y `E`, y las SID RNAV1 `R` (`BAVER4T`, `DRAGO5R`, `EPAMA4R`, `ESPOR5R`, `GALAT5R`), que siguen el arco de 15 DME de `MJV` hasta `PETAM` y continúan vía `NITRU`. Las salidas hacia el sur siguen el R-090 JOA y el arco de 15 DME de `MJV` hasta `ADROL`.

Las STAR terminan en un fijo de aproximación inicial, desde el cual una transición lleva a las aeronaves al fijo intermedio de la pista en uso:

- **Configuración oeste:** las STAR `P` terminan en `CDP`, `POS` o `MJV`. Desde `CDP` y `POS` las aeronaves vuelan vía `BAVUM` hasta `PA12E` (24L); desde `MJV`, vía `PA600` hasta `PA12E`.
- **Configuración este:** las STAR `M` y `R` terminan en `ADX` o `MJV`. Desde `ADX` las aeronaves vuelan vía `PA407` hasta `PA09W` (06L); desde `MJV`, vía `PA406`.

Desde el fijo intermedio, las aeronaves deben autorizarse al ILS. Hay STAR convencionales (`KENAS`, `LUNIK`, `RIXOT`, `MAMEB`, `MORSS`) y RNAV1 (`GODOX`, `LAMPA`, `LORES`, `MEBUT`, `OSGAL`, `RUXET`, `TOLSO`); el tráfico usa las RNAV1 allí donde existen ambas.

### Operaciones en tierra
Los tiempos de rodaje desde la terminal hasta los puntos de espera son aproximados: unos 5 minutos a la 24R y la 06L, y 6 minutos a la 06R y la 24L.

### Terreno
El aeropuerto está en la bahía de Palma, a una elevación de 27 ft. La sierra de Tramuntana recorre la costa noroeste de Mallorca y alcanza 4741 ft en Puig Major, a unas 18 nm al norte del aeropuerto.

### Aeropuertos de interés

#### LEPA (aeropuerto principal)
Aeropuerto de Palma de Mallorca

Situado a 8 km al este de Palma, a una elevación de 27 ft. Son Bonet (LESJ), un aeródromo de aviación general, está a 4 nm al norte, dentro de la CTR.

### Diferencias con la realidad
- Solo se modelan las SID de las pistas de salida preferentes (24R y 06R). Las SID `DRAGO5B`, `EPAMA5B`, `ESPOR5B` y `GALAT5B` se sustituyen por sus equivalentes RNAV1, y las salidas de contingencia (`LEPA2A`, `LEPA3B`) no se modelan.
- Los puntos de radial y DME de los procedimientos convencionales se calculan a partir de la posición de la radioayuda y la declinación de su estación, y los arcos DME se dibujan como segmentos rectos cada 10°.
- Las aproximaciones RNP no se modelan; sus tramos iniciales se usan como transiciones de las STAR hasta el fijo intermedio.
- Los límites de los sectores que siguen la costa de Mallorca e Ibiza usan una línea de costa extraída de datos de elevación, simplificada a unos 150 m.
- Las curvas de nivel del terreno se generan a partir de los AWS Terrain Tiles (derivados de SRTM y otros datos de elevación de dominio público) y son aproximadas. Las altitudes mínimas de vectorización (MVA) se calculan a partir de ellas y no reproducen la carta MVA publicada.
- Las áreas restringidas y peligrosas alrededor de Mallorca no se modelan.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y compañías son estimaciones.

### Recursos adicionales
ENAIRE AIP España, AD 2-LEPA/LESJ (https://aip.enaire.es/AIP/#LEPA/LESJ)
