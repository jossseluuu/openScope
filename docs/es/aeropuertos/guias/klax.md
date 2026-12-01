## KLAX - Aeropuerto internacional de Los Ángeles

### Acerca de esta instalación
TRACON del Sur de California (SCT), San Diego, California, EE. UU.
2.278.058 operaciones anuales en 2019 (<a href="https://aspm.faa.gov/opsnet/sys/Tracon.asp" target="_blank">FAA ATADS</a>)

### Espacio aéreo
La TRACON del Sur de California, o SoCal TRACON, como se la conoce popularmente, presta servicios de control de aproximación radar a todas las aeronaves en llegada y salida de la mayoría de los aeropuertos del sur de California. El espacio aéreo de SCT cubre una enorme área, desde 20 millas al norte de Burbank hasta la frontera entre EE. UU. y México, y desde San Bernardino hasta la isla de Santa Catalina. Los aeropuertos que reciben servicios de SCT incluyen el aeropuerto de Burbank, el aeropuerto John Wayne, el aeropuerto internacional de Los Ángeles, el aeropuerto de Long Beach, March AFB, MCAS Miramar, NAS North Island, el aeropuerto de Ontario, el aeropuerto internacional de San Diego, el aeropuerto de Van Nuys y muchos otros aeropuertos menores que sirven a la aviación general, lo que la convierte en una de las instalaciones de control de tránsito aéreo más transitadas del mundo.

#### Sectores disponibles en openScope
SCT se divide en 6 áreas principales, cada una con varios sectores individuales que atienden los controladores.

| Área            | Sector         | Indicativo | Disponible en openScope |
|-----------------|----------------|-----------|------------------------|
| 1 - Burbank     | M - Moorpark   | BUR_M_APP | No                     |
| 1 - Burbank     | V - Valley     | BUR_V_APP | No                     |
| 1 - Burbank     | W - Woodland   | BUR_W_APP | No                     |
| 2 - Los Angeles | D - Downey     | LAX_D_APP | Sí                     |
| 2 - Los Angeles | F - Feeder     | LAX_F_APP | Sí                     |
| 2 - Los Angeles | U - Stadium    | LAX_U_APP | Sí                     |
| 2 - Los Angeles | Z - Zuma       | LAX_Z_APP | Sí                     |
| 3 - Empire      | N - Norton     | ONT_N_APP | No                     |
| 3 - Empire      | P - Pomona     | ONT_P_APP | No                     |
| 3 - Empire      | S - Springs    | PSP_S_APP | No                     |
| 4 - Coast       | Y - Pacific    | SNA_Y_APP | No                     |
| 4 - Coast       | T - Tustin     | SNA_T_APP | No                     |
| 5 - San Diego   | D - Del Mar    | SAN_D_APP | No                     |
| 5 - San Diego   | E - East       | SAN_E_APP | No                     |
| 5 - San Diego   | N - North      | SAN_N_APP | No                     |
| 5 - San Diego   | W - West/Wizky | SAN_W_APP | No                     |
| 6 - Del Rey     | N - Malibu     | LAX_N_DEP | Sí                     |
| 6 - Del Rey     | S - Manhattan  | LAX_S_DEP | Sí                     |
| 6 - Del Rey     | X - Newport    | LAX_X_DEP | Sí                     |

El área disponible para el control en openScope es una combinación del área de Los Ángeles (responsable de las llegadas a LAX) y del área de Del Rey (responsable de las salidas de LAX) en configuración oeste (aterrizando y despegando por 24L/R y 25L/R).

### Procedimientos
LAX es, obviamente, un aeropuerto muy complejo, con numerosos procedimientos de salida y llegada (¡47 para ser exactos!). Estos procedimientos están diseñados con cuidado para minimizar los conflictos entre las aeronaves que vuelan dentro de SCT y reducir el ruido en el área de Los Ángeles.

#### SID
La mayoría de los procedimientos de salida tienen un procedimiento «espejo» para su uso nocturno, diseñado para reducir el ruido. Las aeronaves de openScope presentarán plan con el procedimiento diurno o el nocturno, aunque pueden cambiarse con los comandos `SID` o `route`, si lo deseas. Algunos procedimientos también requieren que el ATC vectorice a las aeronaves hacia distintos puntos de recorrido antes de continuar con la salida. La tabla siguiente resume esta información.

| SID    | RNAV | Pistas        | Franja horaria | Vectores a   | Altitud máxima  |
|--------|------|---------------|-------------|--------------|-----------------|
| SXC8   | No   | 6L/R y 7L/R   | Cualquiera  | SXC          | Asignada por ATC |
| CHATY5 | No   | 6L/R y 7L/R   | Cualquiera  | V23 a CHATY  | Asignada por ATC |
| DARRK3 | Sí   | 24L/R y 25L/R | Solo noche  | n/a          | FL230           |
| DOTSS2 | Sí   | 24L/R y 25L/R | Cualquiera  | n/a          | 17000ft         |
| GARDY3 | Sí   | 6L/R y 7L/R   | Cualquiera  | TRAAP (7L/R) | Asignada por ATC |
| GMN7   | No   | Todas         | Solo día    | V23 a GMN    | Asignada por ATC |
| LADYJ4 | Sí   | 24L/R y 25L/R | Solo día    | n/a          | 8000ft          |
| LAXX1  | No   | Todas         | Cualquiera  | SLI          | Asignada por ATC |
| MOOOS2 | Sí   | 24L/R y 25L/R | Cualquiera  | DTAIL        | 9000ft          |
| MUELR4 | Sí   | 24L/R y 25L/R | Cualquiera  | n/a          | 10000ft         |
| ORCKA4 | Sí   | 24L/R y 25L/R | Solo día    | KLIPR        | FL230           |
| OSHNN8 | Sí   | 24L/R y 25L/R | Solo noche  | n/a          | 17000ft         |
| PRCH3  | No   | Todas         | Cualquiera  | DINTY/FICKY  | Asignada por ATC |
| PNDAH2 | Sí   | 24L/R y 25L/R | Cualquiera  | n/a          | FL200           |
| SLI8   | No   | Todas         | Cualquiera  | SLI          | Asignada por ATC |
| SEBBY3 | No   | 24L/R y 25L/R | Cualquiera  | SLI          | Asignada por ATC |
| SKWRL2 | Sí   | 24L/R y 25L/R | Cualquiera  | RCKYY        | Asignada por ATC |
| SUMMR2 | Sí   | 24L/R y 25L/R | Cualquiera  | n/a          | FL230           |
| TRTON2 | Sí   | 6L/R y 7L/R   | Cualquiera  | TRTON        | FL230           |
| TUSTI2 | Sí   | 6L/R y 7L/R   | Cualquiera  | BUULI        | 17000ft         |
| VTU8   | No   | Todas         | Cualquiera  | VTU          | Asignada por ATC |
| WNNDY3 | Sí   | 6L/R y 7L/R   | Cualquiera  | JRGSN (7L/R) | FL230           |
| ZILLI4 | Sí   | 24L/R y 25L/R | Cualquiera  | n/a          | 14000ft         |

#### STAR
Los procedimientos de llegada a KLAX llevan a las aeronaves desde fuera de SCT hasta una pequeña área que rodea los ILS. El ATC debe vectorizar a las aeronaves desde los IAF hasta los ILS. El diagrama siguiente (de vZLA de VATSIM) muestra los procedimientos habituales de vectorización que sigue el ATC:  

![Diagrama de vectorización](https://laartcc.org/uploads/lightbox/KLAX%20FINALS%20WEST.png)

NOTA: Las aeronaves en las llegadas HLYWD y ANJLL están demasiado lejos para interceptar la trayectoria de planeo del ILS en KRAIN/SKOLL. Recomendamos descender las aeronaves a 7000ft-8000ft para que puedan descender por la trayectoria de planeo una vez capturado el ILS.

#### Operación

##### Pistas preferentes
- Con vientos predominantes del oeste, las salidas serán por 24L y 25R, y las llegadas a 24R y 25L; las llegadas desde el sur y el este aterrizan normalmente en 25L y las del norte y el oeste en 24R
- KLAX suele operar una configuración «Over Ocean» por la noche, en la que las aeronaves despegan por las pistas 24L y 25R y aterrizan en sentido contrario por 6L y 7R. Esta configuración no se simula en openScope.

### Aeropuertos de interés

#### KLAX (aeropuerto principal)  
Aeropuerto internacional de Los Ángeles  
710.989 operaciones anuales  

Comúnmente conocido como LAX, es el principal aeropuerto internacional que sirve a Los Ángeles y a su área metropolitana. En 2019, LAX gestionó 88.068.013 pasajeros, lo que lo convierte en el tercer aeropuerto más transitado del mundo y el segundo de Estados Unidos. LAX es una importante puerta de entrada internacional a Estados Unidos y también sirve como punto de conexión para pasajeros que viajan a nivel internacional. El aeropuerto ostenta el récord de aeropuerto de origen y destino más transitado del mundo, ya que, en comparación con otros aeropuertos, muchos más viajeros comienzan o terminan su viaje en Los Ángeles que los que lo usan como conexión. Es también el único aeropuerto que figura entre los cinco primeros de EE. UU. tanto en tráfico de pasajeros como de carga.

#### KHHR
Jack Northrop Field/Aeropuerto municipal de Hawthorne  
80.793 operaciones anuales  
3,8 nm al este de KLAX  

Este pequeño aeropuerto de aviación general está muy próximo al considerablemente mayor aeropuerto internacional de Los Ángeles, por lo que hay que prestar especial atención para evitar invadir el espacio aéreo de LAX. El aeropuerto es la base de unas 150 aeronaves de aviación general y de varias escuelas de formación de vuelo. Tesla Design Studio, SpaceX y The Boring Company están todas ubicadas en el aeropuerto.

#### KTOA
Aeropuerto Torrance/Zamperini Field  
135.620 operaciones anuales  
9,0 nm al sureste de KLAX  

Zamperini Field es un pequeño aeropuerto situado a tres millas (5 km) al suroeste del centro de Torrance, en el condado de Los Ángeles. Alberga el Western Museum of Flight y la Robinson Helicopter Company. Todas sus instalaciones de producción, montaje y pruebas están en el lado sureste del aeródromo y son los edificios más grandes del campo.

### Recursos adicionales
<a href="https://www.youtube.com/watch?v=UHwg3yrOgtE" target="_blank">VASAviation: sector Stadium de Los Ángeles (configuración oeste)</a>  
<a href="https://laartcc.org/uploads/lightbox/KLAX%20FINALS%20WEST.png" target="_blank">Diagrama de vectorización de vZLA de VATSIM</a>  
<a href="https://laartcc.org/document/socal-tracon-general-sop" target="_blank">SOP general de SCT de vZLA de VATSIM</a>  
<a href="https://laartcc.org/document/socal-tracon-area-2-los-angeles" target="_blank">SOP del área de Los Ángeles de SCT de vZLA de VATSIM</a>  
<a href="https://laartcc.org/document/socal-tracon-area-6-del-rey" target="_blank">SOP del área de Del Rey de SCT de vZLA de VATSIM</a>  
