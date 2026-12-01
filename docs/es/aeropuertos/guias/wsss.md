### Sobre esta instalación
Singapore Approach (CAAS), Singapur

Singapore Approach controla las llegadas y salidas de Singapur-Changi, uno de los aeropuertos internacionales más concurridos de Asia y base de Singapore Airlines. Su tráfico es casi totalmente internacional, con una gran proporción de aeronaves de fuselaje ancho.

### Espacio aéreo
El espacio aéreo es el COMPLEJO DE ESPACIO AÉREO DE SINGAPUR/JOHOR, de 2000 ft a FL250, tal como se publica en ENR 2.1 (AIRAC 29 OCT 2026), con la CTR DE CHANGI (de la superficie a 3000 ft) de AD 2 WSSS. **Una aeronave que descienda por debajo de 2000 ft fuera de la CTR abandona el espacio aéreo**, y una llegada que lo haga se pierde. La altitud de transición es 11000 ft; las salidas se autorizan inicialmente a 3000 ft.

La partida comienza con las llegadas de los primeros diez minutos ya dentro del espacio aéreo, cada una en una STAR distinta y a una distancia distinta; después aparecen nuevas llegadas en su STAR poco antes del límite del espacio aéreo, con al menos 90 segundos entre ellas. El tráfico es una estimación: unas 18 llegadas y 25 salidas por hora.

### Configuraciones de pista
Changi tiene tres pistas paralelas de 4000 m: 02L/20R, 02C/20C y 02R/20L. La pista 02R/20L no está disponible para uso civil.

- **Configuración norte:** las llegadas aterrizan en la 02L y las salidas usan la 02C.
- **Configuración sur:** las llegadas aterrizan en la 20R y las salidas usan la 20C.

openScope elige la configuración según el viento. Hay aproximaciones ILS en la 02L, 20R, 02C y 20C.

### Procedimientos de instrumentos
Todas las SID y STAR son RNAV1 (GNSS).

- **SID:** una familia por pista (`A` 02C, `B` 20C, `C` 02R, `D` 20L, `E` 02L, `F` 20R).
- **STAR:** `A` (pistas 02) y `B` (pistas 20). Continúan más allá del fijo de aproximación inicial hasta el viento en cola o el tramo base, a 3000-4000 ft, desde donde se autoriza a las aeronaves a la aproximación.

### Operaciones en tierra
Los tiempos de rodaje son aproximados: unos 7 a 8 minutos hasta cualquier pista.

### Terreno
El aeropuerto está en la costa este de Singapur, a una elevación de 22 ft. El terreno es llano; Bukit Timah, la colina más alta de Singapur, alcanza 538 ft.

### Aeropuertos de interés

#### WSSS (aeropuerto principal)
Aeropuerto Internacional de Singapur-Changi

Situado a 17 km al este del centro de Singapur, a una elevación de 22 ft.

### Diferencias con la realidad
- El límite inferior del complejo de espacio aéreo varía de 2000 a 3500 ft; se modela como 2000 ft. El borde de la CTR a lo largo del límite de las FIR de Kuala Lumpur/Singapur se dibuja como una línea recta.
- La STAR `LELIB3B` no se modela (uno de sus puntos de recorrido no está publicado en ENR 4.4).
- No se modelan Seletar, Paya Lebar ni los aeropuertos de Johor y Batam, ni su tráfico.
- Los tiempos de rodaje y el reparto del tráfico entre rutas y aerolíneas son estimaciones.

### Recursos adicionales
CAAS, eAIP de Singapur, AD 2 WSSS (https://aim-sg.caas.gov.sg/aip/)
