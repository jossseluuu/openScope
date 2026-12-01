### Sobre esta instalación
Aproximación de De Gaulle (DSNA), Francia

Aproximación de De Gaulle controla las llegadas y salidas de París-Charles de Gaulle, el aeropuerto más activo de Francia y el principal centro de conexiones de Air France. Su tráfico es una mezcla de vuelos de corto y medio radio por Europa y una gran proporción de vuelos de largo radio a todos los continentes.

### Espacio aéreo
El espacio aéreo es la TMA PARIS (partes 1 a 10), tal como se publica en ENR 2.1 (AIRAC 2610), con la CTR PARIS (de la superficie a 2000 ft) de AD 2 LFPG. La TMA está construida como una pila de capas cuyos límites inferiores suben al alejarse de los aeropuertos: 1500 ft, 2500 ft, 3500 ft y 4500 ft cerca de ellos, y después FL065 y FL085, hasta su techo en FL115. Por encima, una capa de FL115 a FL195 representa los sectores de control de París (véase Diferencias con la realidad). **Una aeronave que descienda por debajo del límite inferior de la capa en la que se encuentra abandona el espacio aéreo**, y una llegada que lo haga se pierde. Las salidas se autorizan inicialmente a 5000 ft.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después, las nuevas llegadas aparecen en su STAR poco antes del límite del espacio aéreo, con al menos 60 segundos de separación entre ellas. El tráfico es una estimación para una hora de mucha actividad: unas 30 llegadas y 32 salidas.

### Configuraciones de pista
Charles de Gaulle tiene dos pares de pistas paralelas: el par norte 09L/27R (2700 m) y 09R/27L (4200 m), y el par sur 08L/26R (4142 m) y 08R/26L (2700 m). Las pistas exteriores se usan para aterrizar y las interiores para despegar:

- **Configuración oeste (preferente):** las llegadas aterrizan en la 27R y la 26L, y las salidas usan la 27L y la 26R.
- **Configuración este:** las llegadas aterrizan en la 09L y la 08R, y las salidas usan la 09R y la 08L.

Las llegadas aterrizan en el par del lado de su fijo de aproximación inicial (`LORNI` y `MOPAR` al par norte, `OKIPA` y `BANOX` al par sur), y las salidas despegan del par del lado de su punto de salida. openScope elige la configuración según el viento. Hay aproximaciones ILS disponibles en todas las pistas.

### Procedimientos de instrumentos
Todas las SID y STAR son RNAV1.

- **SID:** las `A` desde la 27L/27R, las `B` desde la 26L/26R, las `G` desde la 09L/09R y las `H` desde la 08L/08R son las SID diurnas que usa el tráfico. También están disponibles las variantes `D`, `E`, `K`, `L` y `Z`.
- **STAR:** las `W` (configuración oeste) y las `E` (configuración este) terminan en `LORNI`, `MOPAR`, `OKIPA`, `BANOX`, `MOBRO` o `VEBEK`. Desde ahí, las aproximaciones iniciales RNAV (`1W`, `1E`) llevan hasta el punto donde empieza la vectorización a la final. Las variantes nocturnas y tácticas (`D`, `H`, `J`, `P`, `V`, `X`) también están disponibles.

### Operaciones en tierra
Los tiempos de rodaje desde las terminales hasta los puntos de espera son aproximados: de 7 a 10 minutos, estando las pistas interiores más cerca de las terminales.

### Terreno
El aeropuerto está en la meseta del Pays de France, al noreste de París, a una elevación de 392 ft. El terreno circundante es suave y se mantiene por debajo de 700 ft.

### Aeropuertos de interés

#### LFPG (aeropuerto principal)
Aeropuerto de París-Charles de Gaulle

Situado a 23 km al noreste de París, a una elevación de 392 ft.

### Diferencias con la realidad
- La TMA PARIS termina en FL115. La capa de FL115 a FL195 sobre la parte 1 de la TMA no forma parte de la TMA: representa los sectores de control de París, para que las llegadas y las salidas permanezcan dentro del espacio aéreo. También cubre un corredor de 10 NM a cada lado de la ruta de llegada del sureste (TRO, URELO, OKIPA), que de otro modo abandonaba la capa nada más aparecer.
- Los demás aeródromos de la TMA (Orly, Le Bourget, Beauvais) y su tráfico no se modelan, y las partes de la TMA que usa la aproximación de Orly se controlan como parte del mismo espacio aéreo.
- El reparto del tráfico entre pistas sigue el lado del fijo de aproximación inicial o del punto de salida; el reparto real depende del tráfico de cada momento.
- El mapa base solo muestra las prolongaciones de los ejes de pista.
- No hay curvas de nivel del terreno: el terreno se mantiene por debajo de 1000 ft y el simulador solo usa curvas de nivel cada 1000 ft.
- Las áreas restringidas y prohibidas (incluida LF-P 23 PARIS) no se modelan.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y compañías son estimaciones.

### Recursos adicionales
SIA, eAIP France, AD 2 LFPG (https://www.sia.aviation-civile.gouv.fr/)
