### Sobre esta instalación
Hong Kong Approach (Departamento de Aviación Civil), Hong Kong

Hong Kong Approach controla las llegadas y salidas del Aeropuerto Internacional de Hong Kong (Chek Lap Kok), base de Cathay Pacific y uno de los aeropuertos de carga más concurridos del mundo. Las llegadas proceden del este (ABBEY), del sudeste (BETTY) y del suroeste (CANTO y SIERA): el espacio aéreo de la China continental queda a pocas millas al norte y al oeste.

### Espacio aéreo
El espacio aéreo es la TMA DE HONG KONG tal como se publica en ENR 2.1 (enmienda con efecto el 24 DIC 2026): desde 2000 ft dentro de 50 NM de BIGEX y desde 8000 ft más allá, hasta FL250 en el juego. La CTR DE HONG KONG de AD 2.17 va desde la superficie hasta 9000 ft. **Una aeronave que descienda por debajo de 2000 ft fuera de la CTR abandona el espacio aéreo.** La altitud de transición es 9000 ft; las salidas se autorizan inicialmente a 5000 ft.

El borde norte de la TMA es el límite de las FIR de Hong Kong/Guangzhou, muy cerca del aeropuerto: las salidas hacia el norte (BEKOL) ascienden a FL157 antes de cruzarlo.

### Configuraciones de pista
Hong Kong tiene tres pistas paralelas de 3800 m: la pista norte 07L/25R, la pista central 07C/25C y la pista sur 07R/25L.

- **Configuración este (preferente):** las llegadas aterrizan en la 07L y las salidas usan la 07C. La RWY 07 se usa siempre que el viento en cola sea de 5 kt o menos.
- **Configuración oeste:** las llegadas aterrizan en la 25R y las salidas usan la 25C.

openScope elige la configuración según el viento. Hay aproximaciones ILS en los seis extremos de pista (CAT I en la 25R, CAT II en la 07C, 07R y 25L, CAT III en la 07L y 25C).

### Procedimientos de instrumentos
Todas las SID y STAR son RNAV 1 / RNP 1.

- **SID:** `C` desde la 07C (giran al sur sobre el canal de West Lamma vía RAMEN) y `D` desde la 25C (giran al suroeste sobre el mar vía VANPU). Salidas: BEKOL (norte), DALOL y LEKEN (este), PECAN (sur).
- **STAR:** `A` (pistas 07) terminan en LIMES, al suroeste del aeropuerto, a 3000-6000 ft; `B` (pistas 25) terminan en RIVMI, al este del aeropuerto, a 4500-6000 ft. Desde allí se vectoriza a las aeronaves al ILS, como en la realidad. `SIERA7C`/`7D` son las variantes vía BORDA y ROCCA.
- **STAR RNAV (GNSS):** `E` a RIDGO (pista 07R) y `G` a LUDLA (pistas 25, inicio de las aproximaciones RNP).

### Operaciones en tierra
Los tiempos de rodaje son aproximados: unos 7 a 8 minutos hasta las pistas norte y central, 9 minutos hasta la pista sur.

### Terreno
El aeropuerto está sobre terreno ganado al mar al norte de la isla de Lantau, a una elevación de 28 ft. El terreno que lo rodea es alto y cercano: el pico Lantau (3064 ft) está a 4 NM al sur de las pistas y el Tai Mo Shan (3140 ft) a 12 NM al este. Vigila las altitudes mínimas al vectorizar al ILS.

### Aeropuertos de interés

#### VHHH (aeropuerto principal)
Aeropuerto Internacional de Hong Kong

Situado a 25 km al oeste del distrito Central de la isla de Hong Kong, a una elevación de 28 ft.

### Diferencias con la realidad
- La TMA cubre todo el norte de la FIR de Hong Kong; se corta a 80 NM de BIGEX y en FL250. Su borde norte, el límite de la FIR, no se publica como coordenadas: se aproxima con los vértices de la CTR y de las áreas de notificación no controladas y, más lejos, a 3 NM de la costa.
- AD 2.19 da el ILS de la 07L y de la 25C como "CAT III" sin subcategoría; se modelan como CAT IIIA.
- Solo se modelan las SID de la pista central. No se modelan las SID `T` de la 07C (operaciones con tres pistas), las SID de radio a fijo `X`/`Y`/`Z` ni las SID de las pistas norte y sur.
- Los patrones de aparición no usan la pista sur (en la realidad está en reserva durante buena parte de la noche).
- No se modelan Macao, Shenzhen ni Zhuhai, ni su tráfico.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y aerolíneas son estimaciones.

### Recursos adicionales
Departamento de Aviación Civil, eAIP de Hong Kong, AD 2 VHHH y las cartas SID/STAR (https://www.ais.gov.hk/). Las cartas son imágenes: los procedimientos se transcribieron de las tablas de codificación de su página trasera.
