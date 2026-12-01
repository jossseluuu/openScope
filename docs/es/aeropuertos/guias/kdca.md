# TRACON consolidada del Potomac

### Acerca de esta instalación
El Control de Aproximación Radar de Terminal Consolidado del Potomac (Potomac Consolidated TRACON, PCT) es una instalación de control de tránsito aéreo de la FAA que proporciona servicios radar al área de Washington D.C. y a la Special Flight Rules Area. El PCT es la combinación de cuatro instalaciones TRACON de los cuatro aeropuertos principales de la región: Washington Dulles (IAD), Washington National (DCA), Baltimore-Washington (BWI) y Richmond (RIC).

El aeropuerto nacional Ronald Reagan de Washington es un aeropuerto situado a solo 3 millas al sur del centro de Washington. Ocupa 861 hectáreas y actúa como hub fortaleza de American Airlines.

Con el fin de derivar más tráfico aéreo al mayor aeropuerto de Washington Dulles, los vuelos desde y hacia el aeropuerto no deben superar las 1.250 millas terrestres en ninguna dirección. El Departamento de Transporte de EE. UU. ha concedido algunas exenciones.

No hay rutas internacionales desde DCA; los únicos vuelos internacionales que van a DCA son jets ejecutivos que deben salir de instalaciones de preautorización de la Oficina de Aduanas y Protección Fronteriza de EE. UU.

El aeropuerto es conocido por muchos pilotos por su procedimiento River Visual para la pista 19, que requiere al menos 3 millas terrestres de visibilidad. Utiliza el río Potomac y varios puentes, entre ellos el Roosevelt Bridge, el Memorial Bridge, el Rochambeau Bridge y otros.

A <a href="https://www.mwaa.com/sites/default/files/12-19_ats_2.10.20.pdf" target="_blank">diciembre de 2019</a>, DCA tiene 579 salidas diarias con 17 aerolíneas a 87 destinos distintos.

### Espacio aéreo: Área de Mount Vernon (MTV)
El Área de Mount Vernon es la parte del PCT del Potomac que cubre principalmente DCA. El espacio aéreo es relativamente grande, por lo que <a href="https://image.prntscr.com/image/fRaW9wieSJ_Ibi9KRix4Kg.png" target="_blank">aquí tienes un diagrama</a> del espacio aéreo que controla Mount Vernon.

### Aeropuertos de interés

#### KDCA/DCA - Aeropuerto internacional de Washington Dulles (aeropuerto principal)
Más información arriba, en *Acerca de esta instalación*.

Mount Vernon (MTV) cubre Washington National y algunos otros aeropuertos menores de la zona.

#### KIAD/IAD - Aeropuerto internacional de Washington Dulles
IAD es un aeropuerto internacional situado a 26 millas al oeste del centro de Washington. Dulles gestiona el 90 % de todo el tráfico internacional de la región Baltimore-Washington, con más de 67.000 pasajeros diarios y rutas desde/hacia 116 destinos (<a href="https://www.mwaa.com/sites/default/files/12-19_ats_2.10.20.pdf" target="_blank">diciembre de 2019</a>)

#### KBWI/BWI - Aeropuerto internacional de Baltimore-Washington
El aeropuerto internacional Baltimore/Washington Thurgood Marshall está a 9 millas al sur del centro de Baltimore y a 32 millas al noreste de Washington. BWI es el que más pasajeros gestiona de los tres aeropuertos principales del área Baltimore-Washington. El aeropuerto gestionó 248.585 movimientos de aeronaves en 2015-2016; la mayoría de esos vuelos fueron operados por Southwest Airlines, que tiene aquí un hub fortaleza.

Chesapeake (CHP) cubre Baltimore y la zona norte del PCT.

#### KRIC/RIC - Aeropuerto internacional de Richmond
El aeropuerto internacional de Richmond es el más pequeño de los cuatro aeropuertos principales de la TRACON consolidada del Potomac, a 7 millas al sureste del centro de Richmond. Durante 2015-2016 gestionó 3.818.759 pasajeros en 10.073 movimientos de aeronaves.

James River (JRV) cubre Richmond y la zona sur del PCT.

### Procedimientos de vuelo por instrumentos
Los procedimientos instrumentales corresponden al AIRAC 2007.

DCA tiene restricciones de ruido muy estrictas; sin embargo, la seguridad es la prioridad número uno. Las áreas alrededor del National Mall y del Observatorio Naval de EE. UU. son espacio aéreo prohibido con un techo de 18.000 ft. Esto significa que las aeronaves que salen hacia el norte deben ascender rápidamente y virar bruscamente a la izquierda.

##### Salidas
DCA tiene varias salidas instrumentales, todas disponibles para su uso en openScope. La única salida que no se asigna automáticamente es la National Seven (NATNL7), ya que se utiliza mucho menos que las demás.

##### Llegadas
Hay 9 rutas estándar de llegada en área terminal (STAR) a Washington National.

Se espera que los pilotos desciendan para cumplir ciertas restricciones de altitud y velocidad cuando se les autoriza a «descend via the STAR».

Lamentablemente no es posible simular la aproximación RIVER 3 a la pista 19; en openScope se prefiere la pista 01 tanto para salidas como para llegadas.

También merece la pena fijarse en los nombres de los fijos de algunas de las STAR, como las llegadas FRDMM#, NUMMY# y TRUPS#, que se introdujeron para honrar a quienes murieron en los atentados del 11 de septiembre.

```
CAPSS#
CLIPR#
DEALE#
FRDMM#
IRONS#
NUMMY#
SKILS#
TIKEE#
TRUPS#
```

### Pistas de Washington National
DCA cuenta con tres pistas:
|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|1/19|7.169|150|Asfalto/ranurado|
|15/33|5.204|150|Asfalto/ranurado|
|4/22|5.000|150|Asfalto/ranurado|


### Sectores disponibles en openScope
```
Potomac Approach (OJAAY Sector, feeder)
Potomac Approach (DCA East Arrival)
Potomac Approach (DEALE Sector)
Potomac Approach (LURAY Sector)
Potomac Approach (DCA Final West)
Potomac Departure (FLUKY - West up to 9500')
Potomac Departure (TYSON - West 9500' and below)
Potomac Departure (KRANT - East up to 9500')

Potomac Approach (ADW Final Radar)
Potomac Approach (ADW Arrival)
```

### Espacio aéreo restringido
Dada la gran proximidad de Washington National al centro de Washington, D.C., es importante ser consciente de los distintos espacios aéreos restringidos de la región. Las áreas alrededor del National Mall y del Observatorio Naval de EE. UU. son espacio aéreo prohibido con un techo de 18.000 ft.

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

### Otros aeropuertos dentro del Área de Mount Vernon
##### KIAD/IAD - Aeropuerto internacional de Washington Dulles
Washington Dulles está controlado por la TRACON del Potomac, pero no directamente por el sector de Mount Vernon. Para más detalles sobre KIAD, consulta el principio de esta guía.

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|1L/19R|9.400|150|Hormigón/ranurado|
|1C/19C|11.500|150|Hormigón/ranurado|
|1R/19L|11.500|150|Hormigón/ranurado|
|12/30|10.501|150|Hormigón/ranurado|

##### W32 - Washington Executive Airport / Hyde Field
El Washington Executive Airport, también conocido como Washington Executive Airpark o Hyde Field, es un aeropuerto de aviación general situado a 2 millas al suroeste del distrito central de negocios de Clinton, en Maryland. Está a solo 1 nm al este de Potomac Airfield. Está sujeto a las restricciones de la Special Flight Rules Area que introdujo la FAA tras los atentados del 11 de septiembre.

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|5/23|3.000|60|Asfalto|

##### KVKX - Potomac Airfield
Potomac Airfield es un aeropuerto de uso público dentro de Fort Washington. También está sujeto a las restricciones de la Special Flight Rules Area impuestas por la FAA tras los atentados del 11 de septiembre.

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|6/24|2.665|40|Asfalto|

##### DAA/KDAA - Davison Army Airfield
Davison AAF es un aeródromo de uso militar en Fort Belvoir. Entre 1957 y 1976 el aeródromo prestó apoyo a «Army One», el indicativo de una aeronave del Ejército de EE. UU. que transporta al presidente de los Estados Unidos.

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|14/32|5.421|75|Asfalto|

##### MNZ/KHEF - Aeropuerto regional de Manassas
El aeropuerto regional de Manassas, también conocido como Harry P. Davis Field, es un aeropuerto público situado a 30 millas al oeste de Washington D.C. y a 7 km al suroeste del distrito central de negocios de Manassas. El aeropuerto registró 85.000 operaciones de aeronaves en 2010-2011.

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|16L/34R|6.200|100|Asfalto|
|16R/34L|3.700|100|Asfalto|

##### NYG/KNYG - Marine Corps Air Facility Quantico
MCAF Quantico es un aeródromo del Cuerpo de Marines de Estados Unidos dentro de la Base del Cuerpo de Marines de Quantico, en Virginia. Es la base del HMX-1, el escuadrón de helicópteros del USMC responsable de transportar al presidente de los Estados Unidos.

|Pista|Longitud (ft)|Anchura (ft)|Superficie|
|---|---|---|---|
|2/20|4.250|200|Asfalto|

### Mapa de vídeo
El mapa de vídeo contiene lo siguiente:

* Espacios aéreos restringidos;
* Prolongación del eje de pista para la pista 01;
* Varios aeropuertos dentro y alrededor del Área de Mount Vernon;
* Ubicación de fijos importantes;
* El río Potomac

El mapa es cortesía del archivo vSTARS de vZDC de VATSIM.

### Recursos adicionales
<a href="https://image.prntscr.com/image/fRaW9wieSJ_Ibi9KRix4Kg.png" target="_blank">Diagrama del espacio aéreo de MTV</a> 
<a href="https://vzdc.org/storage/files/PCT%20%7C%20Potomac%20Consolidated%20TRACON%20SOP_1579909027.pdf" target="_blank">SOP del PCT de vZDC</a>  
<a href="https://nfdc.faa.gov/nfdcApps/services/ajv5/airportDisplay.jsp?airportId=dca" target="_blank">Información del aeropuerto de la FAA</a>
<a href="https://flightaware.com/resources/airport/KDCA/procedures" target="_blank">Cartas de la FAA (vía FlightAware)</a>
