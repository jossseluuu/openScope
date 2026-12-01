### Sobre esta instalación
Aproximación de Barcelona (ENAIRE), España

Aproximación de Barcelona controla las llegadas y salidas del Aeropuerto Josep Tarradellas Barcelona-El Prat, el segundo aeropuerto más activo de España y la principal base de Vueling. Su tráfico es una mezcla de vuelos de corto y medio radio al resto de Europa y de España, junto con vuelos de largo radio a América, Oriente Medio y Asia.

### Espacio aéreo
El espacio aéreo es la TMA BARCELONA (hasta FL245) con su Área 1, un círculo de 24 nm alrededor del aeropuerto, y la CTR BARCELONA (de la superficie a FL075), formada por dos semicírculos de 12 nm alrededor de `TEBLA` y `ASTEK` unidos por sus tangentes, tal como se publica en ENR 2.1 y AD 2-LEBL (AIRAC 2609). El límite inferior de la TMA es 3500 ft y el del Área 1 es 2500 ft (véase Diferencias con la realidad). **Una aeronave que descienda por debajo del límite inferior del espacio aéreo en el que se encuentra abandona el espacio aéreo**, y una llegada que lo haga se pierde. La altitud de transición es 6000 ft y las salidas se autorizan inicialmente a 6000 ft.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después, las nuevas llegadas aparecen en su STAR poco antes del límite del espacio aéreo, con al menos 90 segundos de separación entre ellas. El tráfico es una estimación para un día de mucha actividad: unas 22 llegadas y 22 salidas por hora.

### Configuraciones de pista
Barcelona tiene dos pistas paralelas, la 06L/24R (3352 m) y la 06R/24L (2660 m), y la pista de cruce 02/20 (2528 m).

- **Configuración oeste (preferente, de día):** las llegadas aterrizan en la 24R y las salidas usan la 24L.
- **Configuración este:** las llegadas aterrizan en la 06L y las salidas usan la 06R.

openScope usa la configuración oeste salvo que el viento dé más de 5 kt de viento de cola o 20 kt de viento cruzado en sus pistas (el AIP la mantiene hasta 10 kt de viento de cola, pero openScope aplica los límites de EASA a todos los aeropuertos europeos). El tráfico se genera para la configuración en uso. Hay aproximaciones ILS disponibles en la 02, 06L, 06R, 24L y 24R. La configuración nocturna (llegadas por la 02, salidas por la 06R) no se modela.

### Procedimientos de instrumentos
Todas las SID y STAR son RNAV1.

- **SID:** las SID `Q` desde la 24L y las SID `R` desde la 06R. Las salidas hacia el sur y el oeste giran a la izquierda sobre el mar; las salidas hacia el norte ascienden sobre `PERAL` y `DUQQI`.
- **STAR:** las STAR `W` y `Z` (configuración oeste) y las STAR `E` e `Y` (configuración este) terminan en `SLL`, `CLE`, `LESBA`, `RULOS`, `RUBOT`, `VIBIM` o `VLA`. Desde ahí, las transiciones RNAV (`2W`, `2L`, `2E`, `2R`) llevan a un trombón que termina en `BL427` o `BL428` (24) y `BL529` o `BL530` (06), desde donde las aeronaves se vectorizan al ILS. El tráfico se genera en las STAR `W` y `E`.

### Operaciones en tierra
Los tiempos de rodaje desde las terminales hasta los puntos de espera son aproximados: unos 5 minutos a la 06R, 6 minutos a la 24L y 8 minutos a la 24R y la 06L.

### Terreno
El aeropuerto está en el delta del Llobregat, a una elevación de 14 ft. El macizo del Garraf se alza justo al suroeste, Collserola y Montserrat al norte, y los Pirineos, por encima de 9000 ft, están a unas 70 nm al norte.

### Aeropuertos de interés

#### LEBL (aeropuerto principal)
Aeropuerto Josep Tarradellas Barcelona-El Prat

Situado a 12 km al suroeste de Barcelona, a una elevación de 14 ft.

### Diferencias con la realidad
- El límite inferior de la TMA y del Área 1 es "MAX ALT VFR SECTOR" en el AIP, un valor que solo figura en la carta de aproximación visual. Se aproxima como 3500 ft (TMA) y 2500 ft (Área 1), y la ATZ de Sabadell no se excluye de la CTR.
- El límite norte de la TMA sigue la frontera hispano-francesa, que se aproxima con unos pocos puntos.
- Solo se modelan las SID de las pistas de salida preferentes (24L y 06R), y la configuración nocturna no se modela.
- Las curvas de nivel del terreno se generan a partir de los AWS Terrain Tiles (derivados de SRTM y otros datos de elevación de dominio público) y son aproximadas. Las altitudes mínimas de vectorización (MVA) se calculan a partir de ellas y no reproducen la carta MVA publicada.
- Las áreas restringidas y peligrosas no se modelan.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y compañías son estimaciones.

### Recursos adicionales
ENAIRE AIP España, AD 2-LEBL (https://aip.enaire.es/AIP/#LEBL)
