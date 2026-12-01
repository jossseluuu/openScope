### Sobre la región de información de vuelo de Langen
La FIR de Langen es uno de los centros de control de área de Alemania, operado por la Deutsche Flugsicherung (control del tráfico aéreo alemán). Hay cuatro ACC: Bremen, Múnich, Langen y Karlsruhe. Langen controla el oeste de Alemania, que incluye aeropuertos importantes como Fráncfort, Düsseldorf y Stuttgart.

### Flughafen Dusseldorf
Flughafen Dusseldorf (_en inglés: Dusseldorf Airport_) es el principal aeropuerto internacional que sirve a la ciudad de Düsseldorf y al estado alemán de Renania del Norte-Westfalia. El aeropuerto está situado 7km al norte del centro de Düsseldorf. Es el tercer aeropuerto más concurrido de Alemania, tras Fráncfort y Múnich, con 24,5 millones de pasajeros en 2017. Es un hub de Eurowings y ciudad de interés para varias aerolíneas, entre ellas Ryanair, Laudamotion, Condor, TUI, Flybe y otras.

### Estadísticas de EDDL, 2016-2017
24.624.895 pasajeros
221.635 movimientos de aeronaves

<a href="http://adv.aero/wp-content/uploads/2018/02/12.2017-ADV-Monatsstatistik.pdf" target="_blank">Fuente: ADV</a>

### Procedimientos operativos normalizados
##### Pistas preferentes
Como la pista norte solo puede usarse 56 horas a la semana, es habitual que Düsseldorf opere con una sola pista, usando la mayor parte del tiempo la pista sur (23L/05R).

##### Operaciones de pista de alta intensidad
Cuando hay mucho tráfico puede usarse una configuración de doble pista. Los despegues se realizan en la pista sur (23L/05R) y los aterrizajes en la pista norte (23R/05L). En openScope se opera con doble pista, dado el elevado volumen de tráfico de llegada y de salida.

##### Restricciones de velocidad
Todas las aeronaves deben volar a 250kt IAS o menos por debajo de 10.000ft en las clases de espacio aéreo alemán D, E, F y G.

### Procedimientos instrumentales
##### Salidas
Düsseldorf tiene pocas salidas, pero las suficientes para cubrir todas las direcciones de la brújula. Este es un resumen de cómo suelen usarse:

| Dirección de la brújula |      Salida       |
|:-----------------------:|:-----------------:|
|           NE            |  MEVEL            |
|           E             |  **MEVEL**/NUDGO  |
|           SE            |  **DODEN**/KUMIK  |
|           S             |  **DODEN**/COL    |
|           SO            |  MOGRU            |
|           O             |  **MOGRU**/SONEB  |
|           NO            |  SONEB            |

Cuando hay dos salidas posibles, parece que se usa con más frecuencia la que está en **negrita**.

##### Llegadas
Las aeronaves que llegan a Düsseldorf proceden sobre todo de uno de cuatro puntos de recorrido: TEBRO, XAMOD, BIKMU y DOMUX. Aunque existen transiciones desde estos puntos hasta el ILS, no se usan con frecuencia, ya que la mayoría de las veces se dan vectores. Es posible autorizar a las aeronaves a estas transiciones, a discreción del controlador, mediante los comandos `reroute` y `route`. Se llaman XXXX23/05, según la configuración de pistas. Por ejemplo, para autorizar a EWG23LA a la transición desde DOMUX a la pista 23R, el comando sería `EWG23LA route DOMUX.DOMUX23.EDDL23R`.

### Espacio aéreo
El espacio aéreo figura en la Publicación de Información Aeronáutica alemana con el nombre «Dusseldorf/Köln Bonn», lo que significa que abarca tanto Düsseldorf como Colonia-Bonn. Esto se debe probablemente a la proximidad de ambos aeródromos, por lo que el espacio aéreo cubre un área extensa. El espacio aéreo tiene un techo de 10.000ft.

##### Sectores disponibles en openScope
```
Langen Radar (Dusseldorf)
Langen Radar (Köln/Bonn)
Dusseldorf Director
Köln/Bonn Director
```

##### Flughafen Köln/Bonn
El aeropuerto de Colonia-Bonn es el aeropuerto internacional que sirve a la cuarta ciudad más grande de Alemania, Colonia. También sirve a Bonn, situada unos 15km al sur del campo. Colonia-Bonn es uno de los pocos aeropuertos de Alemania abiertos las 24 horas del día, a diferencia de Düsseldorf, que está cerrado al tráfico de llegada y salida por la noche. Por ello es popular entre las aerolíneas de carga como FedEx y UPS. También operan desde aquí las aerolíneas de bajo coste Eurowings y Germanwings.


### Mapa de vídeo
El mapa de vídeo muestra las posiciones del aeropuerto de Düsseldorf y del aeropuerto de Colonia-Bonn, y las prolongaciones del eje de las pistas con ILS.

También incluye:
- El espacio aéreo restringido ED R-111
- Los VOR Noervenich, Cola, Barmen y Germinghausen
- Los límites de espacio aéreo reservado (shelved) alrededor de Düsseldorf y Colonia-Bonn

### Recursos adicionales
<a href="http://www.vacc-sag.org/airport/EDDL" target="_blank">VATSIM Alemania</a>
