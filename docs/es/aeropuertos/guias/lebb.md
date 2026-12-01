### Sobre esta instalación
Aproximación de Bilbao (ENAIRE), España

Aproximación de Bilbao controla las llegadas y salidas de Bilbao, el aeropuerto más activo del norte de España. Gran parte de su tráfico es nacional, con destino a Madrid, Barcelona, las islas Baleares y Canarias y Andalucía, junto con vuelos a los principales centros de conexiones europeos.

### Espacio aéreo
El espacio aéreo es la TMA BILBAO, tal como se publica en ENR 2.1 y AD 2-LEBB (AIRAC 2610): la Parte 1, desde 1000 ft sobre el terreno hasta FL145, y la Parte 2, un triángulo al sur de FL095 a FL145. **El techo es FL145**: las llegadas aparecen por debajo de él y las salidas abandonan el espacio aéreo al ascender a través de él. La CTR BILBAO (de la superficie a 1000 ft sobre el terreno) está dentro de la Parte 1. **Una aeronave que descienda por debajo del límite inferior de la Parte 2 mientras está dentro de ella abandona el espacio aéreo**, y una llegada que lo haga se pierde. La altitud de transición es 6000 ft y las salidas se autorizan inicialmente a 6000 ft.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después, las nuevas llegadas aparecen en su STAR poco antes del límite del espacio aéreo, con al menos 180 segundos de separación entre ellas. El tráfico es una estimación: unas 8 llegadas y 8 salidas por hora.

### Configuraciones de pista
Bilbao tiene dos pistas que se cruzan: la 12/30 (2600 m, con el umbral 30 desplazado 460 m) y la 10/28 (1910 m), que se usa preferentemente para operaciones VFR. Las llegadas y las salidas comparten la misma pista:

- **Configuración oeste:** pista 30.
- **Configuración este:** pista 12.

openScope elige la configuración según el viento. Hay aproximaciones ILS disponibles en la 12 y la 30.

### Procedimientos de instrumentos
Todas las SID y STAR son RNAV1.

- **SID:** las SID `A` y `E` desde la 30, y las SID `B` y `H` desde la 12, hacia `AMTOS`, `CALCE`, `DOSUL`, `MAPAX`, `PPN`, `SSN` y `XIZCA`.
- **Las STAR a la 12** terminan en `ASPES`, `KUXUN`, `OLMET` o `SUNIR`, desde donde las aeronaves vuelan vía `BB803` hasta el fijo intermedio `BB13W`.
- **Las STAR a la 30** (`Q`) terminan en `DIRXA` o en `IFASA`, el fijo intermedio.

### Operaciones en tierra
Los tiempos de rodaje desde la terminal hasta los puntos de espera son aproximados: unos 5 minutos a cualquiera de las pistas.

### Terreno
El aeropuerto está en un valle, 5 km al norte de Bilbao, a una elevación de 136 ft y rodeado de colinas. El macizo del Gorbeia, a unas 18 nm al sur, alcanza 4900 ft, y la cordillera Cantábrica supera los 6000 ft al suroeste.

### Aeropuertos de interés

#### LEBB (aeropuerto principal)
Aeropuerto de Bilbao

Situado a 9 km al norte de Bilbao, a una elevación de 136 ft.

### Diferencias con la realidad
- El límite inferior de la Parte 1 de la TMA (1000 ft sobre el terreno) se modela desde la superficie.
- El AIP no indica pista preferente para el tráfico IFR; openScope elige la pista según el viento.
- Las aproximaciones RNP e ILS no se modelan como procedimientos; sus tramos iniciales se usan como transiciones de las STAR hasta el fijo intermedio.
- Las curvas de nivel del terreno se generan a partir de los AWS Terrain Tiles (derivados de SRTM y otros datos de elevación de dominio público) y son aproximadas. Las altitudes mínimas de vectorización (MVA) se calculan a partir de ellas y no reproducen la carta MVA publicada.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y compañías son estimaciones.

### Recursos adicionales
ENAIRE AIP España, AD 2-LEBB (https://aip.enaire.es/AIP/#LEBB)
