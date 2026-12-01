### Acerca de esta instalación
TRACON de Nueva York (N90), Westbury, Nueva York, EE. UU.
1.957.764 operaciones anuales en 2019 (<a href="https://aspm.faa.gov/opsnet/sys/Tracon.asp" target="_blank">FAA ATADS</a>)

### Espacio aéreo
Considerado ampliamente como el espacio aéreo más complejo del mundo, la TRACON de Nueva York (N90) incluye tres grandes aeropuertos: KJFK, KEWR y KLGA. En conjunto, acumularon 1,29 millones de movimientos de aeronaves en 2019, y otros 667.000 movimientos de diversos aeropuertos satélite del área de Nueva York. Con solo 9 y 14 millas separando KLGA de KJFK y de KEWR (respectivamente), estos aeropuertos gigantes están extremadamente cerca unos de otros, lo que hace muy difíciles las operaciones simultáneas con configuraciones de pista cambiantes y innumerables flujos que se cruzan.

### Sectores disponibles en openScope
N90 incluye 5 áreas distintas: Kennedy, LaGuardia, Newark, Islip y Liberty. En este caso solo simulamos el área de Newark, que opera como el sector ARD, con todos los demás sectores de Kennedy combinados en ARD.

```
P - ARD (default, "Yardley")
A - North Arrival (unavailable)
Q - final (unavailable)
U - MUGZY satellite (unavailable)
S - ZEEBO satellite (unavailable)
H - METRO satellite (unavailable)
N - departure (unavailable)
```

Al este limitamos con el área de LaGuardia, lo que crea una zona muy ajustada al este del aeropuerto.

### Vectorización de salidas

Todas las salidas necesitarán ser vectorizadas para incorporarse a su ruta. Al salir hacia el noreste, la SID EWR4 (Newark 4) deja a las aeronaves con rumbo 290 para que se alejen de LaGuardia. Al salir hacia el suroeste, la SID deja a las aeronaves con rumbo 220. En ambos casos, las aeronaves comenzarán haciendo ligeros virajes hacia el este para crear espacio para su ascenso. 

### Vectorización de llegadas

KEWR está servido por 3 llegadas RNAV: una desde el norte (FLOSI#), una desde el oeste (FQM#) y una desde el suroeste (PHLBO#). No hay un punto de fusión establecido para estos 3 flujos, por lo que se necesitan vectores para fusionarlos correctamente en un único flujo para la final.

### Recursos adicionales
<a href="https://wiki.nyartcc.org/index.php?title=EWR_SOP" target="_blank">SOP de EWR de vZNY de VATSIM</a>
