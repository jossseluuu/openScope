# TRACON consolidada del Potomac

### Acerca de esta instalación
El Control de Aproximación Radar de Terminal Consolidado del Potomac (Potomac Consolidated TRACON, PCT) es una instalación de control de tránsito aéreo de la FAA que proporciona servicios radar al área de Washington D.C. y a la Special Flight Rules Area. El PCT es la combinación de cuatro instalaciones TRACON de los cuatro aeropuertos principales de la región: Washington Dulles (IAD), Washington National (DCA), Baltimore-Washington (BWI) y Richmond (RIC).

El aeropuerto internacional de Washington Dulles es un aeropuerto internacional situado a 26 millas al oeste del centro de Washington. Dulles gestiona el 90 % de todo el tráfico internacional de la región Baltimore-Washington, con más de 67.000 pasajeros diarios y rutas desde/hacia 116 destinos (<a href="https://www.mwaa.com/sites/default/files/12-19_ats_2.10.20.pdf" target="_blank">diciembre de 2019</a>)

Dulles es un hub de United Airlines.

### Espacio aéreo: Área de Shenandoah (SHD)
El Área de Shenandoah es la parte del PCT del Potomac que cubre principalmente IAD, además de KFDK y KHEF. El espacio aéreo es relativamente grande, por lo que <a href="https://i.ibb.co/bQSXRmW/image.png" target="_blank">aquí tienes un diagrama</a> del espacio aéreo que controla MTV.

### Aeropuertos de interés

#### KIAD/IAD - Aeropuerto internacional de Washington Dulles (aeropuerto principal)
2019: más de 24,8 M de pasajeros
2019: 308.159 movimientos de aeronaves

Más información arriba, en *Acerca de esta instalación*.

#### KDCA/DCA - Aeropuerto nacional Ronald Reagan de Washington
DCA es un aeropuerto situado a solo 3 millas al sur del centro de Washington. Ocupa 861 hectáreas y actúa como hub fortaleza de American Airlines. El aeropuerto es conocido por muchos pilotos por su procedimiento River Visual para la pista 19, que requiere al menos 3 millas terrestres de visibilidad. Utiliza el río Potomac y varios puentes, entre ellos el Roosevelt Bridge, el Memorial Bridge, el Rochambeau Bridge y otros.

Mount Vernon (MTV) cubre principalmente DCA y las partes centrales del PCT.

#### KBWI/BWI - Aeropuerto internacional de Baltimore-Washington
El aeropuerto internacional Baltimore/Washington Thurgood Marshall está a 9 millas al sur del centro de Baltimore y a 32 millas al noreste de Washington. BWI es el que más pasajeros gestiona de los tres aeropuertos principales del área Baltimore-Washington. El aeropuerto gestionó 248.585 movimientos de aeronaves en 2015-2016; la mayoría de esos vuelos fueron operados por Southwest Airlines, que tiene aquí un hub fortaleza.

Chesapeake (CHP) cubre Baltimore y la zona norte del PCT.

#### KRIC/RIC - Aeropuerto internacional de Richmond
El aeropuerto internacional de Richmond es el más pequeño de los cuatro aeropuertos principales de la TRACON consolidada del Potomac, a 7 millas al sureste del centro de Richmond. Durante 2015-2016 gestionó 3.818.759 pasajeros en 10.073 movimientos de aeronaves.

James River (JRV) cubre Richmond y la zona sur del PCT.

### Procedimientos de vuelo por instrumentos
Los procedimientos instrumentales corresponden al AIRAC 2006.

##### Salidas
Dulles tiene 10 salidas instrumentales normalizadas (SID), todas disponibles en openScope. La única salida que no se asigna automáticamente es la Capital One (CPTAL1), ya que se utiliza mucho menos que las demás.


|SID|Puerta(s) de salida|Altitud (ft)|Notas|Transferencia a|
|---|---|---|---|---|
|JCOBY#|Todas|10.000|Directo a RIGNZ para incorporarse a la SID|MTV - KRANT|
|CPTAL#|SWANN/AGARD/PALEO/COLIN|10.000|Vectorizar a través de la puerta C (rumbo 100-120)|MTV - KRANT|
|WOOLY#|Todas|11.000|Directo a RAZZA para incorporarse a la SID o vectorizar hacia RAZZA si se vectoriza WOOLY|CHP|
|JERES#, MCRAY#|Todas|11.000|En ruta|CHP - BUFFR|
|BUNZZ#, CPTAL#, RNLDI#|LDN/OTTTO/RAMAY|10.000 o crucero declarado en el plan si es inferior|En ruta|MTV - LURAY|
|JDUBB#, CLTCH#, CPTAL#|JDUBB#/CLTCH#: Todas; CPTAL#: GVE|10.000 o crucero declarado en el plan si es inferior|En ruta|MTV - FLUKY|

##### Llegadas
Hay 11 rutas estándar de llegada en área terminal (STAR) a Dulles.

Se espera que los pilotos desciendan para cumplir ciertas restricciones de altitud y velocidad cuando se les autoriza a «descend via the STAR».

```
CAVLR#
COATT#
DELRO#
DOCCS#
GIBBZ#
LEGGO#
HYPER#
MAPEL#
PRIVO#
SEG#
WIGOL#
```

<a href="https://www.vzdc.org/storage/files/SHD%20Arrival%20Flow%20Chart_1585847150.png" target="_blank">Diagrama de flujos de llegada</a>

### Pistas de Dulles
Dulles cuenta con cuatro pistas:

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|1L/19R|9.400|150|Hormigón/ranurado|
|1C/19C|11.500|150|Hormigón/ranurado|
|1R/19L|11.500|150|Hormigón/ranurado|
|12/30|10.501|150|Hormigón/ranurado|

### Sectores disponibles en openScope
Los siguientes sectores forman parte del Área de Shenandoah del PCT y están disponibles en openScope.

```
Potomac Departure (ASPER Sector)
Potomac Departure (TILLY Sector)
Potomac Approach (BARIN Sector)
Potomac Approach (BINNS Sector)
Potomac Approach (BRSTO Sector)
Potomac Approach (IAD Final East)
Potomac Approach (IAD Final Center)
Potomac Approach (IAD Final West)
Potomac Approach (LUCKE Sector)
Potomac Approach (MANNE Sector)
Potomac Approach (MULRR Sector)
Potomac Approach (RCOLA Sector)
```

### Espacio aéreo restringido
Dada la gran proximidad de Dulles al centro de Washington, D.C., es importante ser consciente de los distintos espacios aéreos restringidos de la región. Las áreas alrededor del National Mall y del Observatorio Naval de EE. UU. son espacio aéreo prohibido con un techo de 18.000 ft.

Para más detalles sobre otros espacios aéreos restringidos, consulta la <a href="https://www.faa.gov/documentLibrary/media/Order/FAA_Order_JO_7400.8Z_Special_Use_Airspace.pdf" target="_blank">Orden JO 7400.8Z de la FAA</a>

##### P-56A, P-56B
P-56A es el espacio aéreo que busca proteger el National Mall y otros monumentos de Washington D.C.

P-56B es un círculo de 0,5 nm de radio alrededor del Observatorio Naval de EE. UU.

Altitudes designadas. Superficie a 18.000 ft MSL.
Horario de designación. Continuo.
Agencia usuaria. Servicio Secreto de los Estados Unidos, Washington, DC.

##### Área de operaciones militares Hill
El MOA de Hill está al sur del Área de Mount Vernon.

Altitudes. Superficie hasta 3.000 ft MSL inclusive.
Horario de uso. De la salida a la puesta del sol.
Agencia controladora. FAA, Potomac Approach.
Agencia usuaria. Ejército de EE. UU., Fort A. P. Hill, Bowling Green, VA.

##### Área de operaciones militares Demo 1
El MOA de Demo 1 está al suroeste del Área de Mount Vernon.

Altitudes. 500 ft a 5.000 ft MSL.
Horario de uso. Intermitente según NOTAM.
Agencia controladora. FAA, TRACON del Potomac.
Agencia usuaria. Cuerpo de Marines de EE. UU., General Comandante, Base del Cuerpo de Marines, Quantico, VA.

### Otros aeropuertos dentro del Área de Shenandoah
##### KFDK/FDK - Aeropuerto municipal de Frederick
El aeropuerto municipal de Frederick está clasificado como aeropuerto de aviación general. Según los análisis, FDK registró aproximadamente 129.000 operaciones en 2004, con un aumento previsto hasta unas 165.000 en 2025.

|Pista|Longitud (ft)|Superficie|
|---|---|---|
|5/23|5.219|Hormigón asfáltico|
|12/30|3.600|Asfalto|

##### KHEF/HEF - Aeropuerto regional de Manassas
El aeropuerto regional de Manassas está a cinco millas al suroeste del centro de Manassas, VA. Es también el mayor aeropuerto regional de Virginia y se encuentra a 30 millas (48 km) de Washington, D.C.

|Pista|Longitud (ft)|Superficie|
|---|---|---|
|16L/34R|6.200|Asfalto|
|16R/34L|3.704|Asfalto|
 
### Mapa de vídeo
El mapa de vídeo contiene lo siguiente:

* Espacios aéreos restringidos;
* Prolongaciones del eje de pista para todas las pistas (1L, 1C, 1R, 12, 19L, 19C, 19R, 30);
* Varios aeropuertos dentro y alrededor del Área de Shenandoah;
* Ubicación de fijos importantes;
* El río Potomac

El mapa es cortesía del archivo vSTARS de vZDC de VATSIM.

### Recursos adicionales
<a href="https://i.ibb.co/bQSXRmW/image.png" target="_blank">Diagrama del espacio aéreo de SHD</a>  
<a href="https://www.vzdc.org/storage/files/SHD%20Arrival%20Flow%20Chart_1585847150.png" target="_blank">Diagrama de flujos de llegada de IAD</a>  
<a href="https://vzdc.org/storage/files/PCT%20%7C%20Potomac%20Consolidated%20TRACON%20SOP_1579909027.pdf" target="_blank">SOP del PCT de vZDC</a>  
<a href="https://nfdc.faa.gov/nfdcApps/services/ajv5/airportDisplay.jsp?airportId=iad" target="_blank">Información del aeropuerto de la FAA</a>  
<a href="https://flightaware.com/resources/airport/KIAD/procedures" target="_blank">Cartas de la FAA (vía FlightAware)</a>
