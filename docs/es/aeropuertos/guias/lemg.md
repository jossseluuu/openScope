### Sobre esta instalación
Aproximación de Málaga (ENAIRE), España

Aproximación de Málaga controla las llegadas y salidas de Málaga-Costa del Sol, la principal puerta de entrada a la Costa del Sol y uno de los aeropuertos más activos de España. Gran parte de su tráfico son vuelos de ocio de corto y medio radio al Reino Unido, Irlanda, Escandinavia y el resto de Europa.

### Espacio aéreo
El espacio aéreo es el Área 3 de la TMA SEVILLA junto con la CTR MÁLAGA, tal como se publica en ENR 2.1 y AD 2-LEMG (AIRAC 2610), hasta FL245. Está dividido por los límites inferiores de los sectores TSEV que contiene: 1000 ft sobre el mar al sureste, entre 2000 y 4500 ft a lo largo de la costa y hasta 8500 ft sobre las montañas al noreste. La CTR MÁLAGA (de la superficie a 7500 ft) con TSEV-13 por encima llega hasta la superficie alrededor del aeropuerto. **Una aeronave que descienda por debajo del límite inferior del sector en el que se encuentra abandona el espacio aéreo**, y una llegada que lo haga se pierde. Los límites inferiores de los sectores se muestran en la pantalla. La altitud de transición es 13000 ft y las salidas se autorizan inicialmente a 10000 ft en todas las SID.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después, las nuevas llegadas aparecen en su STAR poco antes del límite del espacio aéreo, con al menos 150 segundos de separación entre ellas. El tráfico sigue la media de 2025 (186.990 movimientos, unas 14 llegadas y 14 salidas por hora en un día de 18 horas).

### Configuraciones de pista
Málaga tiene dos pistas que convergen hacia el sureste: la 13/31 (3198 m) y la 12/30 (2749 m). La pista 12 solo puede usarse para aterrizar y la pista 30 solo para despegar.

- **Configuración sur (preferente):** las llegadas aterrizan en la 12 y las salidas usan la 13.
- **Configuración norte:** las llegadas aterrizan en la 31 y las salidas usan la 30.

openScope usa la configuración sur salvo que el viento dé más de 5 kt de viento de cola o 20 kt de viento cruzado en sus pistas, en cuyo caso usa la configuración norte (el AIP mantiene la configuración preferente hasta 10 kt de viento de cola, pero openScope aplica los límites de EASA a todos los aeropuertos europeos). El tráfico se genera para la configuración en uso. Hay aproximaciones ILS disponibles en la 12, 13 y 31.

### Procedimientos de instrumentos
Todas las SID son RNAV1 y terminan en uno de once puntos de salida: `BLN`, `EPATA`, `GDA`, `INKAL`, `JRZ`, `NESDA`, `PIMOS`, `RIXUR`, `SVL`, `UMUKA` y `VIBAS`. La última letra identifica la pista: `H` desde la 13, `L` desde la 30 y `P` desde la 31 (por ejemplo `BLN5H`, `BLN4L` y `BLN5P`).

Las STAR son procedimientos RNAV1 en trombón:

- **Configuración sur:** las STAR `A` terminan en `LENHI` (7000 ft o por encima), tras un trombón al norte del aeropuerto.
- **Configuración norte:** las STAR `B` terminan en `RAZID` (3000 ft o por encima), tras un trombón al sureste del aeropuerto.

Desde el último fijo de la STAR, las aeronaves deben vectorizarse al ILS. Las STAR `G` y `R` son para uso táctico del ATC, y las STAR `X` e `Y` solo pueden planificarse de noche: están disponibles, pero no se genera tráfico en ellas.

### Operaciones en tierra
Los tiempos de rodaje desde las terminales hasta los puntos de espera son aproximados: unos 5 minutos a la 13 y la 31, y 8 minutos a la 30, que obliga a cruzar la pista 13/31.

### Terreno
El aeropuerto está en la costa, a una elevación de 52 ft, con los Montes de Málaga al norte y la sierra de Mijas al oeste. La Maroma, en la sierra Tejeda, a unas 25 nm al noreste, alcanza 6780 ft.

### Aeropuertos de interés

#### LEMG (aeropuerto principal)
Aeropuerto de Málaga-Costa del Sol

Situado a 8 km al suroeste de Málaga, a una elevación de 52 ft, comparte instalaciones con la Base Aérea de Málaga del Ejército del Aire y del Espacio.

### Diferencias con la realidad
- Los ascensos convencionales iniciales de las SID `EPATA1V` y `EPATA1Q`, y la salida de contingencia `LEMG1L`, no se modelan.
- Las aproximaciones RNP y GLS no se modelan, por lo que las aeronaves en llegada deben vectorizarse al ILS.
- Los límites de la CTR y de los sectores se dibujan con 50 m de solape entre sectores vecinos, para que no queden huecos por el redondeo de las coordenadas publicadas.
- Las curvas de nivel del terreno se generan a partir de los AWS Terrain Tiles (derivados de SRTM y otros datos de elevación de dominio público) y son aproximadas, y el terreno solo se modela dentro del espacio aéreo. Las altitudes mínimas de vectorización (MVA) se calculan a partir de ellas y no reproducen la carta MVA publicada.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y compañías son estimaciones.

### Recursos adicionales
ENAIRE AIP España, AD 2-LEMG (https://aip.enaire.es/AIP/#LEMG)
