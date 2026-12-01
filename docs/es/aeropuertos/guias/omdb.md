### Sobre el Aeropuerto Internacional de Dubái
El Aeropuerto Internacional de Dubái es el aeropuerto con más tráfico internacional de pasajeros del mundo, el tercero del mundo por tráfico total de pasajeros y el sexto aeropuerto de carga del mundo. Dubái solo tiene dos pistas, lo que lo convierte en el aeropuerto de doble pista más concurrido del mundo. El aeropuerto está en los Emiratos Árabes Unidos, en Oriente Medio, y actúa como un excelente punto de tránsito para los pasajeros que viajan de Europa al Lejano Oriente.

### Estadísticas
88.242.099 pasajeros atendidos en 2017
2.654.494 toneladas de carga manejadas en 2017
418.220 movimientos de aeronaves en 2016

Fuentes: <a href="http://www.dubaiairports.ae/corporate/media-centre/factsheets-list/detail/dubai-airports" target="_blank">Dubai Airports</a>, <a href="https://en.wikipedia.org/wiki/Dubai_International_Airport#cite_note-ACI-3" target="_blank">ACI</a>

### Servicios de Navegación Aérea de Dubái
Dubai Air Navigation Services es el proveedor de servicios de navegación aérea de Dubai Airports, la base aérea de Al Minhad y algunos de los aeropuertos del norte de los EAU, y tiene su sede en la Terminal 1 de Dubái Internacional. dans goza de gran prestigio en el sector por sus soluciones únicas de gestión del tránsito aéreo. Además, colabora con organizaciones líderes de la aviación mundial, como Eurocontrol.

### Posiciones
|Indicativo                   | Frecuencia | Observaciones
|-----------------------------|:----------:|:------------------------------------------------------------------------:|
| "Dubai Arrrivals North"     | 124.450MHz | Secundaria 120.250MHz, servicios de radar de llegadas de aproximación    |
| "Dubai Arrivals South"      | 124.900MHz | Secundaria 120.250MHz, servicios de radar de llegadas de aproximación    |
|                             |            |                                                                          |
| "Dubai Director"            | 127.900MHz | Servicios de radar de aproximación final                                 |
|                             |            |                                                                          |
| "Dubai Departures North"    | 126.200MHz | Secundaria 120.250MHz                                                    |
| "Dubai Departures South"    | 121.025MHz | Secundaria 126.025MHz                                                    |
|                             |            |                                                                          |
| "Dubai Tower" (Air North)   | 118.750MHz | Secundaria 119.050MHz                                                    |
| "Dubai Tower" (Air South)   | 119.550MHz | Secundaria 119.050MHz                                                    |
| "Dubai Tower" (VFR)         | 121.725MHz |                                                                          |
| "Dubai Ground" (GMC 1)      | 118.350MHz | Secundaria 118.850MHz                                                    |
| "Dubai Ground" (GMC 2)      | 121.650MHz | Secundaria 118.850MHz, plataformas C, E, Q y S, calle de rodaje P y hangar de Emirates |
| "Dubai Delivery"            | 120.350MHz |                                                                          |
|                             |            |                                                                          |
| "Dubai Airport"             | 131.700MHz | ATIS de salidas                                                          |
| "Dubai Airport"             | 126.275MHZ | ATIS de llegadas                                                         |

### Sobre las áreas de control de Dubái
Los límites del espacio aéreo de las áreas de control de Dubái figuran en ENR 2.1 del AIP de los Emiratos Árabes Unidos, disponible en la <a href="https://www.gcaa.gov.ae/en/ais/Pages/default.aspx" target="_blank">Autoridad General de Aviación Civil</a>.

### Procedimientos operativos estándar
###### Pista preferente
Como se ha mencionado, Dubái es el aeropuerto de doble pista más concurrido del mundo en términos de tráfico. Es habitual que una pista se destine a salidas y otra a llegadas. Sin embargo, no es raro que algunas aeronaves aterricen en la pista de salidas.

Cuando se usan pistas paralelas, una pista debe usarse para salidas y la otra para llegadas.

Cuando el viento favorece la operación de las pistas 12L/R:
- 12L para aterrizar
- 12R para despegar

Cuando el viento favorece la operación de las pistas 30L/R:
- 30L para aterrizar
- 30R para despegar

En openScope se simula una configuración 30, y las aeronaves reciben pista automáticamente según su tipo de vuelo (salida/llegada). A algunas aeronaves de llegada se les asignará automáticamente la 30R.

###### Operaciones con baja visibilidad
Las operaciones con baja visibilidad se aplican cuando se cumple cualquiera de los siguientes criterios:
- Las lecturas de RVR en la zona de toma indican una visibilidad de 600 m o menos
- La visibilidad del METAR indica 600 m o menos
- El techo de nubes notificado es inferior a 300 ft.

En esta situación, las pistas 30L/12R se usan para aterrizar y las 30R/12L para despegar, con el ILS de la pista de salida desactivado.

##### Restricciones de velocidad
Según el AIP, "ATC tiene tolerancia cero respecto al cumplimiento de las instrucciones de control de velocidad. Los pilotos deberán ceñirse a la velocidad (IAS) aprobada o asignada por ATC y solicitarán su aprobación antes de realizar cualquier cambio".

El control de tránsito aéreo emitiría normalmente las siguientes restricciones de control de velocidad:
* 210 – 250 KT: desde la entrada en la CTA hasta el viento en cola;
* 180 – 230 KT: desde el viento en cola hasta el tramo base;
* 160 – 210 KT: en el tramo base y al dirigirse a la aproximación final;
* 180 KT: a 10 NM del toque;
* 160 KT: a 4 NM del toque

El piloto cumplirá automáticamente todas las restricciones de velocidad de las tablas de codificación de las STAR. Solo pueden omitirse con permiso.

En las salidas, la restricción es 250 KT por debajo de 10.000 ft.

##### Separación reducida por estela turbulenta en aproximaciones paralelas
|     Aeronave líder 30L       | Aeronave siguiente 30R | Separación mínima |
| cualquier categoría de estela turbulenta |   Super pesada/Pesada   |   No se requiere   |
|            Pesada            |         Media          |     2,5nm/3nm      |
|         Super pesada         |         Media          |       4,5nm        |
|            Media             |         Media          |       2,5nm        |

### Procedimientos de instrumentos
Todos los procedimientos de instrumentos de Dubái exigen que las aeronaves tengan capacidad RNAV. Además, los procedimientos de Dubái requieren muy poca intervención del controlador; las instrucciones de ascenso y descenso deben darlas el controlador. Los vectores se usan rara vez, ya que todas las STAR terminan en las prolongaciones del eje de pista, donde puede darse una autorización de aproximación (p. ej., aproximación ILS). Pueden darse atajos en el viento en cola, si es posible.

### Sectores disponibles en openScope
```
Dubai Departures North
Dubai Departures South
Dubai Director
Dubai Arrivals North
Dubai Arrivals South
```

### Otros aeródromos dentro de la CTA de Dubái
##### Aeropuerto Internacional de Sharjah, OMSJ/SHJ
El Aeropuerto Internacional de Sharjah es el tercer mayor centro de carga aérea de Oriente Medio por carga manejada, según las estadísticas de 2015 del Consejo Internacional de Aeropuertos. También es la base de la aerolínea de bajo coste Air Arabia, que tiene su sede en el Sharjah Freight Centre dentro del recinto. El aeropuerto está a 15 km del centro de Dubái.

Pista 12/30 - 4060 m, asfalto

11.993.887 pasajeros atendidos en 2015
586.195 toneladas de carga manejadas en 2015
98.786 movimientos de aeronaves en 2015

##### Base aérea de Al Minhad, OMDM/NHD
La base aérea de Al Minhad es una base militar operada por la Fuerza Aérea de los Emiratos Árabes Unidos, situada a 24 km al sur de Dubái. La base también apoya operaciones australianas en Oriente Medio.

Pista 09/27 - 3953 m, asfalto

##### Aeropuerto Internacional de Al Maktoum, OMDW/DWC
El Aeropuerto Internacional de Al Maktoum es un aeropuerto internacional situado a 37 km al sur de Dubái, inaugurado a finales de junio de 2010. Es la pieza central de Dubai World Central, un complejo de uso mixto planificado con fines residenciales, comerciales y logísticos. Está previsto ampliar el aeropuerto; el plan inicial contemplaba construir 6 pistas en total, pero la cifra se redujo a 5. Podrán aterrizar simultáneamente hasta cuatro aeronaves. DWC complementará a Dubái Internacional, y los dos aeropuertos estarán conectados por tren de alta velocidad, tren ligero y el metro de Dubái.

Actualmente el aeropuerto atiende sobre todo vuelos de carga, de ahí la especialización de la zona en logística. No obstante, algunas aerolíneas de pasajeros operan vuelos de temporada, y Wizz Air y flydubai son los principales operadores comerciales en DWC. En el futuro el aeropuerto tendrá 3 terminales: una dedicada a Emirates, otra a otras compañías y la última a las aerolíneas de bajo coste. Además, podrá acoger aeronaves A380.

Pista 12/30 - 4500 m, asfalto

### Mapa de vídeo
El mapa de vídeo ofrece una vista cenital de las pistas del aeropuerto. Cada línea discontinua sobre la prolongación del eje de pista representa una (1) milla náutica, y cada pequeña "T" representa cuatro (4) millas náuticas.

El mapa de vídeo también contiene:
* Todos los espacios aéreos restringidos
* Prolongación del eje y pista del Aeropuerto Internacional de Sharjah
* Prolongación del eje y pista del Aeropuerto Internacional de Al Maktoum
* Prolongación del eje y pista del Aeropuerto Internacional de Ras Al Khaimah (fuera de la CTA de Dubái)
* Todos los límites de los espacios aéreos contenidos en la CTA de Dubái
* Puntos de entrada/salida de las aeronaves en la CTA de Dubái mediante STAR/SID

* Un tramo de la costa de Dubái con la Palm Jebel Ali y la Palm Jumeirah


### Recursos adicionales
<a href="https://www.gcaa.gov.ae/en/ais/pages/aip.aspx" target="_blank">AIP de los EAU (requiere registro gratuito)</a>
