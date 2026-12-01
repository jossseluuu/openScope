### Acerca de esta instalación
TRACON de Nueva York (N90), Westbury, Nueva York, EE. UU.
1.957.764 operaciones anuales en 2019 (<a href="https://aspm.faa.gov/opsnet/sys/Tracon.asp" target="_blank">FAA ATADS</a>)

### Espacio aéreo
Considerado ampliamente como el espacio aéreo más complejo del mundo, la TRACON de Nueva York (N90) incluye tres grandes aeropuertos: KJFK, KEWR y KLGA. En conjunto, acumularon 1,29 millones de movimientos de aeronaves en 2019, y otros 667.000 movimientos de diversos aeropuertos satélite del área de Nueva York. Con solo 9 y 14 millas separando KLGA de KJFK y de KEWR (respectivamente), estos aeropuertos gigantes están extremadamente cerca unos de otros, lo que hace muy difíciles las operaciones simultáneas con configuraciones de pista cambiantes y innumerables flujos que se cruzan.

### Sectores disponibles en openScope
N90 incluye 5 áreas distintas: Kennedy, LaGuardia, Newark, Islip y Liberty. En este caso solo simulamos el área de Kennedy, que opera como el sector CAMRN, con todos los demás sectores de Kennedy combinados en CAMRN.

```
G - CAMRN (default)
K - ROBER (unavailable)
A - final (unavailable)
S - satellite (unavailable)
J - departure (unavailable)
```

Al este, sobrevolamos el área de Islip (para dar cabida al descenso de las llegadas ROBER) y, al noroeste, sobrevolamos las áreas de LaGuardia y Newark (para dar cabida al descenso de las llegadas LENDY).

### Vectorización de salidas

Con la excepción de la salida SKORR4, transición RNGRR, todas las salidas necesitarán ser vectorizadas para incorporarse a su ruta. Al salir por las 31, debido a las restricciones del espacio aéreo (tráfico de LGA/EWR), todo el tráfico necesitará un viraje a la izquierda hacia el oeste o el sur.

Las aeronaves con ruta sobre RBV (normalmente con ruta `SKORR4.RNGRR..RBV`) no se ven afectadas, pero a todas las demás aeronaves se les dará un rumbo sur, se las ascenderá por encima de cualquier tráfico de llegada relevante y se las virará hacia su fijo de salida. Las salidas hacia fijos del norte serán ascendidas por encima del tráfico en aterrizaje y viradas hacia el noreste cruzando el flujo de llegada LENDY antes de ser autorizadas a la ruta.

### Aeropuertos de interés

#### KJFK (aeropuerto principal)
John F Kennedy Int'l
463.198 operaciones anuales

El aeropuerto principal del área de Kennedy de la TRACON de Nueva York, el John F Kennedy Int'l de Nueva York, es el segundo aeropuerto más transitado de N90, por detrás de Newark Liberty Int'l (KEWR). Es el 19.º más transitado del mundo y el 10.º de Estados Unidos.

#### KFRG
Republic Field / Farmingdale
219.672 operaciones anuales
17,5 nm al este de KJFK

El único otro aeropuerto dentro del área de Kennedy de la TRACON de Nueva York, Farmingdale es un popular aeropuerto de aviación general que atrae vuelos chárter y tráfico de jets ejecutivos de gama alta con destino a Long Island y la ciudad de Nueva York. Estas llegadas solían seguir también la llegada CAMRN4, aunque ahora se encaminan por el área de Islip de N90 y llegan al área de Kennedy con ruta sobre DPK.

### Recursos adicionales
<a href="https://youtu.be/LUI4T3sMp_Q" target="_blank">VASAviation: sector de salidas de JFK (salidas por las 13)</a>
<a href="https://youtu.be/Mf89B-UY1m4" target="_blank">VASAviation: sector CAMRN (aterrizaje por las 4)</a>
<a href="https://youtu.be/mw4AUdXCWmc" target="_blank">VASAviation: sector CAMRN (aterrizaje por las 13)</a>
<a href="https://youtu.be/lORVlatmHso" target="_blank">VASAviation: sector de final de JFK (aterrizaje por las 4)</a>
<a href="https://nyartcc.org/znywiki/index.php/JFK_SOP" target="_blank">SOP de JFK de vZNY de VATSIM</a>
