# Formato de aeropuerto

* [Descripción de las propiedades](#descripción-de-las-propiedades)
  * [Propiedades base del aeropuerto](#propiedades-base-del-aeropuerto)
  * [Espacio aéreo](#espacio-aéreo)
  * [Fijos](#fijos)
  * [Espacio aéreo restringido](#espacio-aéreo-restringido)
  * [Pistas](#pistas)
  * [Aerovías](#aerovías)
  * [SID](#sid)
  * [STAR](#star)
  * [SpawnPatterns](#spawn-patterns)
  * [Mapas](#mapas)
* [Referencia](#referencia)
  * [Latitud, longitud, elevación](#latitud-longitud-elevación)
  * [Identificadores](#identificadores-icao-e-iata)
  * [Nivel de vuelo](#nivel-de-vuelo)

El archivo JSON del aeropuerto debe estar en «[assets/airports](https://github.com/openscope/openscope/tree/develop/assets/airports)»; el nombre del archivo debe ser `icao.json`, donde `icao` es el identificador ICAO de cuatro letras del aeropuerto en minúsculas, como `ksfo` o `kmsp`. Si es un aeropuerto nuevo, también hay que añadir una entrada, en orden alfabético, en [airportLoadList.json](https://github.com/openscope/openscope/blob/develop/assets/airports/airportLoadList.json). Consulta la [documentación de la lista de carga de aeropuertos](lista-de-carga.md) para ver la estructura correcta.

## Ejemplo

_Nota: el bloque de código siguiente es una versión abreviada de [ksea.json](https://github.com/openscope/openscope/blob/develop/assets/airports/ksea.json)._

```json
{
    "airac": 1801,
    "radio": {
        "twr": "Seatle Tower",
        "app": "Seattle Approach",
        "dep": "Seattle Departure"
    },
    "icao": "KSEA",
    "iata": "SEA",
    "magnetic_north": 16,
    "ctr_radius": 110,
    "ctr_ceiling": 15000,
    "initial_alt": 15000,
    "position": ["N47d26.99m0", "W122d18.71m0", "432ft"],
    "rangeRings": {
        "enabled": true,
        "center": ["N47d26.99m0", "W122d18.71m0"],
        "radius_nm": 5.0,
    },
    "has_terrain": true,
    "wind": {
        "angle": 150,
        "speed": 9
    },
    "arrivalRunway": "16R",
    "departureRunway": "16L",
    "defaultMaps": ["Base Map"],
    "airspace": [
        {
            "floor": 0,
            "ceiling": 150,
            "airspace_class": "B",
            "poly": [
                ["N47.83333330", "W121.69999940"],
                ["N47.95335007", "W121.97603665"],
                ["N48.30000000", "W121.96666670"],
                ["N48.30000000", "W122.30000000"],
                ["N48.20000000", "W122.45000000"]
            ]
        }
    ],
    "fixes": {
        "_NEZUG070010": ["N47d34.80m0", "W122d03.84m0"],
        "_NEZUG070PAE139": ["N47d34.77m0", "W122d05.11m0"],
        "_NICHY250SEA230": ["N47d19.92m0", "W122d42.78m0"],
        "_OLM161026": ["N46d32.31m0", "W122d54.11m0"],
        "_SEA161002": ["N47d24.12m0", "W122d18.58m0"],
        "_SEA341004": ["N47d30.12m0", "W122d18.58m0"],
        "_SUMMA326017": ["N46d53.20m0", "W122d07.08m0"],
        "AAYRR": ["N46d38.81m0", "W123d43.34m0"],
        "BOANE": ["N47d59.10m0", "W122d43.52m0"],
        "EUG"  : ["N44d07.25m0", "W123d13.37m0", "Eugene"],
        "FEPOT": ["N47d04.85m0", "W123d13.13m0"],
        "GEG"  : ["N47d33.90m0", "W117d37.61m0"],
        "KRUZR": ["N48d04.65m0", "W120d34.68m0", "cruiser"],
        "ONSET": ["N48d57.48m0", "W118d00.00m0"],
        "PAE"  : ["N47d55.19m0", "W122d16.67m0", "Paine"],
        "WESET": ["N47d24.35m0", "W122d19.10m0"],
        "YXC"  : ["N49d33.30m0", "W116d05.26m0"],
        "ZUVEN": ["N47d47.98m0", "W122d25.15m0"]
    },
    "restricted": [
        {
            "name": "P-51",
            "height": "2500ft",
            "poly": [
                ["N47.7737128", "W122.7710456"],
                ["N47.7189169", "W122.7706794"],
                ["N47.6924411", "W122.7388044"],
                ["N47.6932556", "W122.6940508"],
                ["N47.7723906", "W122.6948667"]
            ]
        }
    ],
    "runways":[
        {
            "name": ["16L", "34R"],
            "end": [
                [47.463767, -122.307749, "432.5ft"],
                [47.431201, -122.308035, "346.8ft"]
            ],
            "ils": [true, true],
        },
        {
            "name": ["16R", "34L"],
            "end": [
                [47.463806, -122.317884, "415.0ft"],
                [47.440562, -122.318092, "356.3ft"]
            ],
            "ils": [true, true],
        }
    ],
    "sids": {
        "SUMMA1": {
            "icao": "SUMMA1",
            "name": "Summa One",
            "altitude": 7000,
            "rwy": {
                "KSEA16L": ["NEVJO"],
                "KSEA16R": ["NEVJO"],
                "KSEA34L": [["NEZUG", "A40+"], "^_NEZUG070PAE139", "_SUMMA326017"],
                "KSEA34R": [["NEZUG", "A40+"], "^_NEZUG070PAE139", "_SUMMA326017"]
            },
            "exitPoints": {
                "BKE": ["SUMMA", "BKE"],
                "LKV": ["SUMMA", "LKV"],
                "SUMMA": ["SUMMA"]
            },
            "draw": [
                ["NEVJO", "SUMMA"],
                ["NEZUG", "_NEZUG070PAE139", "_SUMMA326017", "SUMMA"],
                ["SUMMA", "LKV*"],
                ["SUMMA*", "BKE*"]
            ]
        }
    },
    "stars": {
        "CHINS2": {
            "icao": "CHINS2",
            "name": "Chins Two",
            "entryPoints": {
                "CHINS": [],
                "IMB": ["IMB", "SUNED", "YKM"],
                "PDT": ["PDT", "BRUKK", "SUNED", "YKM"],
                "SUNED": ["SUNED", "YKM"]
            },
            "body": ["CHINS"],
            "rwy": {
                "KSEA16L": [["RADDY", "A160+|S270"], ["HUMPP", "A150-"], ["AUBRN", "A120|S250"], "#343"],
                "KSEA16R": [["RADDY", "A160+|S270"], ["HUMPP", "A150-"], ["AUBRN", "A120|S250"], "#343"],
                "KSEA34L": [["RADDY", "A120|S250"], "HUMPP", "AUBRN", "#250"],
                "KSEA34R": [["RADDY", "A120|S250"], "HUMPP", "AUBRN", "#250"]
            },
            "draw": [
                ["IMB*", "SUNED*", "YKM"],
                ["PDT*", "BRUKK", "SUNED", "YKM"],
                ["YKM", "CHINS*", "RADDY", "HUMPP", "AUBRN"]
            ]
        }
    },
    "spawnPatterns": [
        {
            "origin": "KSEA",
            "destination": "",
            "category": "departure",
            "route": "KSEA.SUMMA1.BKE",
            "altitude": "",
            "speed": "",
            "method": "random",
            "rate": 9,
            "airlines": [
                ["aal", 4],
                ["aca", 1],
                ["asa", 3]
            ]
        },
        {
            "origin": "",
            "destination": "KSEA",
            "category": "arrival",
            "route": "PDT.CHINS2.KSEA",
            "altitude": [18000, 36000],
            "speed": 320,
            "method": "random",
            "rate": 15,
            "airlines": [
                ["aal", 4],
                ["aca", 1],
                ["asa", 3]
            ]
        },
        {
            "origin": "",
            "destination": "",
            "category": "overflight",
            "route": "PDT..PSC..ELN..RADDY..AUBRN..GIGHR..ELMAA..HQM",
            "altitude": [18000, 36000],
            "speed": 320,
            "method": "random",
            "rate": 15,
            "airlines": [
                ["aal", 4],
                ["aca", 1],
                ["asa", 3]
            ]
        }
    ],
    "maps": [
        {
            "name": "Base Map",
            "lines": [
                ["N47.46706920", "W122.43465440", "N47.46816390", "W122.43651330"],
                ["N47.46635080", "W122.43369000", "N47.46706920", "W122.43465440"],
                ["N47.46975860", "W122.43977560", "N47.47109720", "W122.44296940"],
                ["N47.46816390", "W122.43651330", "N47.46975860", "W122.43977560"],
                ["N47.46549330", "W122.43386170", "N47.46635080", "W122.43369000"]
            ]
        }
    ]
}
```

## Descripción de las propiedades

### Propiedades base del aeropuerto

Todas las propiedades de esta sección son obligatorias

* **airac** ― Ciclo AIRAC del que se tomaron los datos del aeropuerto. El aeropuerto debe cumplir plenamente con el ciclo indicado para poder cambiar este valor.
* **radio** ― Los indicativos de radio de cada controlador:

```json
"radio": {
    "twr": "Seatle Tower",
    "app": "Seattle Approach",
    "dep": "Seattle Departure"
},
```

* **icao** ― Identificador ICAO del aeropuerto. _ver [identificadores ICAO](#identificadores-icao-e-iata) para más información_
* **iata** ― Identificador IATA del aeropuerto. _ver [identificadores IATA](#identificadores-icao-e-iata) para más información_
* **magnetic_north** ― La declinación magnética (variación) del aeropuerto. La declinación es la diferencia angular entre el norte verdadero y el norte magnético (en grados **ESTE**). _consulta esta [calculadora de la NOAA](https://www.ngdc.noaa.gov/geomag-web/#declination) si no encuentras este valor_
* **ctr_radius** ― El radio (en kilómetros) del espacio aéreo controlado dentro del cual se simulan las aeronaves. Fuera de este radio las aeronaves se eliminan, así que asegúrate de que sea lo bastante grande para tu espacio aéreo.
* **ctr_ceiling** ― El techo/límite superior del espacio aéreo (en pies). Cuando existe la propiedad `airspace`, ese valor tiene prioridad sobre este.
* **initial_alt** ― La altitud (en pies) a la que se espera que todas las aeronaves en salida detengan su ascenso tras el despegue, salvo otra instrucción.
* **position** ― La posición geográfica del aeropuerto (en latitud, longitud y elevación: _ver [lat, lon, elev](#latitud-longitud-elevación) para el formato_)
* **rr_radius_nm** ― (obsoleta) Usa **rr.radius_nm** en su lugar.
* **rr_center** ― (obsoleta) Usa **rr.center** en su lugar.
* **rr.enabled** ― Si se muestran o no los anillos de distancia de este aeropuerto
* **rr.radius_nm** ― La distancia entre cada anillo de distancia (en millas náuticas) dentro del espacio aéreo.
* **rr.center** ― La posición en la que se centran los anillos de distancia (en latitud y longitud: _ver [lat, lon, elev](#latitud-longitud-elevación) para el formato_)
* **has_terrain** ― Indicador que determina si el aeropuerto tiene un archivo `.geoJSON` correspondiente en [assets/airports/terrain](https://github.com/openscope/openscope/tree/develop/assets/airports/terrain).
* **wind** ― El rumbo verdadero (ángulo) en grados y la velocidad en nudos del viento actual en el aeropuerto:

```json
"wind": {
    "angle": 150,
    "speed": 9
},
```

* **arrivalRunway** ― La pista por defecto para las llegadas.
* **departureRunway** ― La pista por defecto para las salidas.
* **defaultMaps** ― Los nombres de los mapas que deben dibujarse por defecto.

Las propiedades siguientes son opcionales:

* **regulatoryProfile** ― `"EASA"`, `"FAA"` o `"ICAO"`: las reglas de control de tránsito aéreo (mínimos de separación, esquema de estela turbulenta, límites de viento) que se aplican en el aeropuerto. Si falta, se elige a partir del identificador ICAO: los aeropuertos de EE. UU. usan FAA, los europeos EASA (RECAT-EU) y todos los demás ICAO. Ver [realismo.md](../motor/realismo.md).
* **runwayConfigurations** ― Configuraciones de pista por orden de preferencia. Se usa la primera cuyas pistas estén todas dentro de los límites de viento de cola y de viento cruzado del perfil regulatorio, y sus pistas sustituyen a `arrivalRunway` y `departureRunway`. Los spawn patterns pueden restringirse a una configuración con `runwayConfiguration`.

```json
"runwayConfigurations": [
    { "name": "north", "arrivalRunway": "32L", "departureRunway": "36L", "runways": ["32L", "32R", "36L", "36R"] },
    { "name": "south", "arrivalRunway": "18R", "departureRunway": "14L", "runways": ["18L", "18R", "14L", "14R"] }
],
```

* **taxiTimes** ― Tiempo de rodaje sin obstáculos desde la plataforma hasta cada pista de salida, en segundos. El tiempo real varía entre el 85 % y el 125 % de este valor. Las pistas que no aparecen usan 300 segundos.

```json
"taxiTimes": {
    "36L": 600,
    "36R": 480
},
```

* **arrivalSpawn** ― Cómo entran las llegadas en el juego. Con `"preSpawn": false`, el aeropuerto no llena todas las rutas de llegada al cargarse: empieza con las llegadas de unos diez minutos de tráfico dentro del espacio aéreo, una por ruta a distancias crecientes, y las nuevas llegadas aparecen en su ruta 10 NM antes del límite del espacio aéreo. Con `minimumIntervalSeconds`, las llegadas consecutivas de todos los patrones aparecen separadas al menos ese tiempo; una llegada que se adelanta espera su turno (y se descarta tras 10 minutos de espera). Solo se espacian los spawn patterns `random`. Valores por defecto: `"preSpawn": true`, `"minimumIntervalSeconds": 0`.

```json
"arrivalSpawn": {
    "preSpawn": false,
    "minimumIntervalSeconds": 90
},
```

### Espacio aéreo

_Todas las propiedades de esta sección son obligatorias para cada sección de espacio aéreo_
_Un aeropuerto necesita al menos una definición de espacio aéreo_

```json
"airspace": [
    {
        "floor": 0,
        "ceiling": 150,
        "airspace_class": "B",
        "poly": [
            ["N47.83333330", "W121.69999940"],
            ["N47.95335007", "W121.97603665"],
            ["N48.30000000", "W121.96666670"],
            ["N48.30000000", "W122.30000000"],
            ["N48.20000000", "W122.45000000"]
        ]
    }
],
```

Definición de posición del espacio aéreo del aeropuerto. Se pueden definir varias áreas de espacio aéreo, y todas se incluirán en el espacio aéreo. Esto permite una estratificación avanzada del espacio aéreo.

* **floor** ― La altitud más baja (en [niveles de vuelo](#nivel-de-vuelo)) incluida en el espacio aéreo.
* **ceiling** ― La altitud más alta (en [niveles de vuelo](#nivel-de-vuelo)) incluida en el espacio aéreo.
* **airspace_class** ― La clase de espacio aéreo de la FAA. Para aeropuertos fuera de EE. UU., revisa [este documento de clasificación del espacio aéreo de la FAA](https://www.faasafety.gov/gslac/ALC/course_content.aspx?cID=42&sID=505&preview=true) y busca la coincidencia más cercana según cómo se trate el espacio aéreo local.
* **poly** ― Las coordenadas de los vértices del polígono del espacio aéreo en latitud y longitud: _ver [lat, lon, elev](#latitud-longitud-elevación) para el formato_
* **labelPositions (opcional)** ― Para cada espacio aéreo se puede indicar un array opcional `labelPositions`. Especifica una o más posiciones donde colocar las etiquetas de texto, lo que resulta útil en espacios aéreos de forma irregular en los que la colocación estándar no queda bien. Este es un ejemplo con dos posiciones:

```json
"labelPositions": [
    ["N48.20000000", "W122.45000000"],
    ["N47.83333330", "W121.69999940"]
],
```

### Fijos

Todos los fijos citados en las rutas estándar deben definirse en esta sección

```json
"fixes": {
    "_NEZUG070010": ["N47d34.80m0", "W122d03.84m0"],
    "_NEZUG070PAE139": ["N47d34.77m0", "W122d05.11m0"],
    "_NICHY250SEA230": ["N47d19.92m0", "W122d42.78m0"],
    "_OLM161026": ["N46d32.31m0", "W122d54.11m0"],
    "_SEA161002": ["N47d24.12m0", "W122d18.58m0"],
    "_SEA341004": ["N47d30.12m0", "W122d18.58m0"],
    "_SUMMA326017": ["N46d53.20m0", "W122d07.08m0"],
    "AAYRR": ["N46d38.81m0", "W123d43.34m0"],
    "BOANE": ["N47d59.10m0", "W122d43.52m0"],
    "EUG"  : ["N44d07.25m0", "W123d13.37m0", "Eugene"],
    "FEPOT": ["N47d04.85m0", "W123d13.13m0"],
    "GEG"  : ["N47d33.90m0", "W117d37.61m0"],
    "KRUZR": ["N48d04.65m0", "W120d34.68m0", "cruiser"],
    "ONSET": ["N48d57.48m0", "W118d00.00m0"],
    "PAE"  : ["N47d55.19m0", "W122d16.67m0", "Paine"],
    "WESET": ["N47d24.35m0", "W122d19.10m0"],
    "YXC"  : ["N49d33.30m0", "W116d05.26m0"],
    "ZUVEN": ["N47d47.98m0", "W122d25.15m0"]
},
```

Cada radioayuda situada dentro o alrededor del espacio aéreo del aeropuerto, en latitud y longitud: _ver [lat, lon, elev](#latitud-longitud-elevación) para el formato_. Los fijos reales se definen así:

```json
"AAYRR": ["N46d38.81m0", "W123d43.34m0"]
```

Cada fijo puede llevar un tercer parámetro opcional que define cómo pronuncia el nombre el motor de voz. Este parámetro puede ser un nombre de lugar real (que aparezca en las cartas) o una pronunciación lógica de una combinación arbitraria de letras. Las mayúsculas y minúsculas de este parámetro _no afectan_ a cómo se pronuncia el fijo en el simulador.

```json
"EUG"  : ["N44d07.25m0", "W123d13.37m0", "Eugene"],
"KRUZR": ["N48d04.65m0", "W120d34.68m0", "cruiser"],
"PAE"  : ["N47d55.19m0", "W122d16.67m0", "Paine"],
```

Verás que en la lista anterior hay una definición de fijo precedida de `_`. Se llama fijo _invisible_. Algunos ejemplos de uso de estos fijos son:

1. Simular arcos DME (se puede ver en SAEZ)
2. Simular ascensos iniciales (por ejemplo, ascender con rumbo de pista hasta LON 2DME)
3. Simular interceptaciones de radial (por ejemplo, interceptar el radial 180 hacia OLM)

Se usan cuando necesitamos que las aeronaves sobrevuelen un lugar que no tiene un fijo o punto de recorrido real. Hay que crear un fijo y nombrarlo siguiendo estas convenciones:

* Los fijos situados en los umbrales de pista se nombran con la pista en la que están.

```json
"_RWY33L": [42.354662, -70.991598]
```

* Los fijos que se quieran a una distancia dada de una pista se describen mediante la distancia al umbral. Será la pista cuya trayectoria de aproximación cruza el fijo a la distancia indicada del umbral (se indica en el nombre del fijo con una distancia de dos dígitos en millas náuticas, seguida de «DME»). Así, un fijo llamado `_RWY1805DME` estaría 5,0 NM al norte del umbral de aterrizaje de la pista 18. Todos deben marcarse como fijos invisibles (con el prefijo de guion bajo).

```json
"_RWY33L01DME": [42.342838, -70.975751]
```

* Los fijos que representan la intersección del rumbo de entrada de una pista con otro rumbo hacia un fijo se describen con el formato siguiente. Ten en cuenta que se usa la pista cuyo _rumbo de aproximación_ se intersecta, no la pista cuyo _rumbo de salida_ se intersecta.

```json
"_RWY12BSTER081": [25.810667, -80.322667]
```

* Los fijos pueden definirse a partir de la intersección del rumbo de entrada de una pista con un radial de salida de cualquier fijo. Para un punto alineado con la trayectoria de aproximación de la pista 33 y el radial de salida 180 del VOR XYZ, obtenemos `_RWY33XYZ180`. Ten en cuenta que, si la intersección estuviera en el lado de salida de una pista, debe usarse la pista opuesta para respetar la convención de usar el rumbo de aproximación.

```json
"_RWY1LPIE116": [27.848198, -82.546200]
```

* Los fijos que se quieran a una distancia dada de otro fijo se describen con la forma fijo-radial-distancia. Esto es el nombre del fijo, el rumbo de tres dígitos y la distancia de tres dígitos en millas náuticas. Todos deben marcarse como fijos invisibles (con el prefijo de guion bajo).

```json
"_AUTUM220015": [42.324333, -71.736833]
```

* Los fijos que representan la intersección de radiales de dos fijos se describen incluyendo el radial de _salida_ de cada fijo.

```json
"_FIXXA030FIXXB180"
```

* Los fijos pueden definirse a partir de la intersección entre radiales de salida de dos fijos definidos. Para un punto al nordeste de `FIXXA` y al noroeste de `FIXXB`, podríamos crear `_FIXXA050FIXXB320`, donde los números de tres dígitos tras los nombres de los fijos son la dirección desde ese fijo hasta el lugar descrito.

```json
"_SIPLY233STINS324": [37.47860, -122.60090]
```

* Los fijos pueden definirse a partir de la intersección del radial de salida de un fijo con el arco DME de la distancia indicada desde otro fijo distinto. Se escribe como `_FIXXA050FIXXB05DME`, donde el primer fijo lleva un radial de salida de tres dígitos y el segundo una distancia de dos dígitos en NM, seguida de DME. De forma parecida, se puede hacer con pistas siguiendo los mismos patrones que antes, lo que da `_RWY22LFIXXB05DME`; usa el nombre de la pista cuyo _rumbo de aproximación_ se intersecta con el arco DME, y _no la trayectoria de salida_.

```json
"_SEA104TCM40DME": [47.074500, -121.516167],
"_RWY16LPAE10DME": [47.754500, -122.308000]
```

### Espacio aéreo restringido

Se pueden añadir áreas de espacio aéreo restringido a la propiedad `restricted` del archivo del aeropuerto. Es un array que contiene áreas restringidas como el ejemplo siguiente:

```json
"restricted": [
    {
        "name": "P-51",
        "height": "2500ft",
        "poly": [
            ["N47.7737128", "W122.7710456"],
            ["N47.7189169", "W122.7706794"],
            ["N47.6924411", "W122.7388044"],
            ["N47.6932556", "W122.6940508"],
            ["N47.7723906", "W122.6948667"]
        ]
    }
],
```

* **name (opcional)** ― El nombre del espacio aéreo restringido.
* **height** ― El _límite superior_ del espacio aéreo restringido. Actualmente se supone que todos los espacios aéreos restringidos empiezan al nivel del mar.
* **poly** ― Las coordenadas de los vértices del polígono del espacio aéreo restringido en latitud y longitud: _ver [lat, lon, elev](#latitud-longitud-elevación) para el formato_
* **labelPositions (opcional)** ― Para cada espacio aéreo restringido se puede indicar un array opcional `labelPositions`. Especifica una o más posiciones donde colocar las etiquetas de texto, lo que resulta útil en espacios aéreos de forma irregular en los que la colocación estándar no queda bien. Este es un ejemplo con dos posiciones:

```json
"labelPositions": [
    ["N47.7737128", "W122.7710456"],
    ["N47.7723906", "W122.6948667"]
],
```

### Pistas

```json
"runways": [
    {
        "name": ["16L", "34R"],
        "end": [
            [47.463767, -122.307749, "432.5ft"],
            [47.431201, -122.308035, "346.8ft"]
        ],
        "ils": [false, true],
        "ils_distance":[30, 25],
        "loc_maxDist": [28, 20],
        "glideslope": [3.00, 2.50]
    }
],
```

* **name** - Nombre de cada pista del par. Los nombres deben reflejar una diferencia de 180 grados; así, si una cabecera es la `"Runway 9"` (o la `"Runway 09"`, según el país), la otra debe ser la `"Runway 27"`.
* **end** - Latitud, longitud y elevación del umbral de la pista (el punto donde irían pintados los números). _ver [lat, lon, elev](#latitud-longitud-elevación) para el formato_
* **ils** - Propiedad booleana que indica si una pista tiene aproximación ILS
* **ils_distance** - Distancia a la que se extiende el ILS desde la pista
* **glideslope** - Ángulo de descenso de la trayectoria de planeo del ILS
* **loc_maxDist** - Distancia máxima desde el umbral de la pista a la que las aeronaves aún pueden usar el localizador, en NM
* **ils_gs_maxHeight** - Altura máxima a la que las aeronaves aún pueden usar la trayectoria de planeo, en ft MSL
* **sepFromAdjacent** - Una forma de especificar manualmente la separación necesaria entre esta pista y una pista adyacente, en NM

Las pistas se definen por pares porque una pista puede usarse en cualquiera de los dos sentidos. Esto hace que definirlas sea algo delicado, así que conviene prestar especial atención a cómo se organizan los datos. En cada propiedad, el primer valor se considera parte de la primera pista y el segundo, de la segunda. Si tomaras el ejemplo anterior y extrajeras las propiedades de cada pista, obtendrías los dos objetos siguientes:

```json
// Runway 16L
{
    "name": "16L",
    "end": [
        [47.463767, -122.307749, "432.5ft"]
    ],
    "ils": false
}

// Runway 34R
{
    "name": "34R",
    "end": [
        [47.431201, -122.308035, "346.8ft"]
    ],
    "ils": true
}
```

### Aerovías

```json
"airways": {
    "J100": ["HEC", "CLARR", "LAS", "NORRA", "BCE"],
    "J146": ["LAS", "NOOTN"],
    "J9": ["HEC", "CLARR", "LAS", "NORRA", "AVERS", "URIAH", "BERYL",  "MLF"],
    "J92": ["BTY", "BLD", "KADDY", "PRFUM", "CADDU", "DRK"],
    "Q15": ["CHILY", "DOVEE", "BIKKR"],
    "V8": ["PHYLI", "MMM", "MEADS", "ACLAM", "WINDS", "LYNSY", "SHUSS", "GFS", "HEC"]
},
```

Cada fijo de cada aerovía, en orden sucesivo (el sentido no importa). Y, por supuesto, todos los fijos introducidos aquí deben estar definidos en la sección `fixes`.

## Procedimientos instrumentales

Los procedimientos instrumentales admitidos actualmente son solo SID y STAR, y cada uno consta de tres componentes:

1. Entrada: el punto de inicio del procedimiento (puede incluir muchos puntos de entrada distintos)
2. Cuerpo: tramo compartido que seguirán todas las aeronaves de la ruta
3. Salida: el punto final del procedimiento (puede incluir muchos puntos de salida distintos)

Esta estructura se usa para trabajar tanto con SID como con STAR dentro de la aplicación. Aunque no es importante conocerla para un archivo de aeropuerto, conviene tenerla presente.

### Símbolos de instrucción de los fijos

Los fijos de un tramo pueden incluir una instrucción y/o restricciones. Los fijos pueden definirse de varias formas:

```json
// solo el nombre del fijo
"16L": ["IMB", "SUNED", "YKM"]

// nombre del fijo con instrucción de sobrevuelo
"16L": ["IMB", "^SUNED", "YKM"]

// nombre del fijo con instrucción de espera
"16L": ["IMB", "@SUNED", "YKM"]

// nombre del fijo con restricción de altitud
"16L": ["IMB", ["SUNED", "A70"], "YKM"]

// nombre del fijo con restricción de velocidad
"16L": ["IMB", ["SUNED", "S200"], "YKM"]

// nombre del fijo con restricciones de altitud y velocidad «a o por debajo» y «a o por encima»
"16L": ["IMB", ["SUNED", "A70+|S250-"], "YKM"]

// nombre del fijo con restricciones de altitud y velocidad en rango
"16L": ["IMB", ["SUNED", "A70+|A100-|S210+|S250-"], "YKM"]
```

Estas definiciones pueden usarse en cualquier tramo `entryPoints`, `body` o `exitPoints` de un procedimiento.

### SID

Todas las propiedades de esta sección son obligatorias para cada definición de ruta

```json
"sids": {
    "SUMMA1": {
        "icao": "SUMMA1",
        "name": "Summa One",
        "altitude": 7000,
        "rwy": {
            "KSEA16L": ["NEVJO"],
            "KSEA16R": ["NEVJO"],
            "KSEA34L": [["NEZUG", "A40+"], "^_NEZUG070PAE139", "_SUMMA326017"],
            "KSEA34R": [["NEZUG", "A40+"], "^_NEZUG070PAE139", "_SUMMA326017"]
        },
        "body": [],
        "exitPoints": {
            "BKE": ["SUMMA", "BKE"],
            "LKV": ["SUMMA", "LKV"],
            "SUMMA": ["SUMMA"]
        },
        "draw": [
            ["NEVJO", "SUMMA"],
            ["NEZUG", "_NEZUG070PAE139", "_SUMMA326017", "SUMMA"],
            ["SUMMA", "LKV*"],
            ["SUMMA*", "BKE*"]
        ]
    }
},
```

SID es la sigla de _Standard Instrument Departure_ (salida instrumental normalizada).

* **icao** - identificador icao de la ruta; debe coincidir con la clave del objeto en ortografía y mayúsculas/minúsculas

```json
"SUMMA1": {
    "icao": "SUMMA1"
}
```

* **name** - nombre hablado de la ruta, usado en las colaciones.
* **altitude** - (número) autorización de ascenso inicial (opcional).
* **rwy** - (array 2D de cadenas) se considera la `Entrada`. Cada clave corresponde a una pista que puede usarse para entrar en la ruta.
* **body** - (array 2D de cadenas) nombres de fijos del tramo `Cuerpo`. Puede estar vacío, pero debe estar presente.
* **exitPoints** - (array 2D de cadenas) se considera la `Salida`. Cada clave corresponde a una transición de salida de una ruta.
* **draw** - (array 2D de cadenas) array de líneas (arrays) que se dibujan en azul entre los fijos indicados. El nombre de la SID se mostrará sobre el fijo que lleva un `*` detrás (por ejemplo, `["SUMMA", "LKV*"]`). _Ten en cuenta que el array 'draw' debe contener al menos un array, aunque esté vacío: `"draw": [[]]`_

**Toda combinación posible de rwy/body/exitPoint debe dar como resultado al menos un fijo.**
**Debe haber al menos un exitPoint, y no puede estar vacío.**

### STAR

Todas las propiedades de esta sección son obligatorias para cada definición de ruta

```json
"stars": {
    "CHINS2": {
        "icao": "CHINS2",
        "name": "Chins Two",
        "entryPoints": {
            "CHINS": [],
            "IMB": ["IMB", "SUNED", "YKM"],
            "PDT": ["PDT", "BRUKK", "SUNED", "YKM"],
            "SUNED": ["SUNED", "YKM"]
        },
        "body": ["CHINS"],
        "rwy": {
            "KSEA16L": [["RADDY", "A160+|S270"], ["HUMPP", "A150-"], ["AUBRN", "A120|S250"], "#343"],
            "KSEA16R": [["RADDY", "A160+|S270"], ["HUMPP", "A150-"], ["AUBRN", "A120|S250"], "#343"],
            "KSEA34L": [["RADDY", "A120|S250"], "HUMPP", "AUBRN", "#250"],
            "KSEA34R": [["RADDY", "A120|S250"], "HUMPP", "AUBRN", "#250"]
        },
        "draw": [
            ["IMB*", "SUNED*", "YKM"],
            ["PDT*", "BRUKK", "SUNED", "YKM"],
            ["YKM", "CHINS*", "RADDY", "HUMPP", "AUBRN"]
        ]
    }
},
```

STAR es la sigla de _Standard Terminal Arrival Route_ (llegada normalizada de área terminal).

* **icao** - identificador icao de la ruta; debe coincidir con la clave del objeto en ortografía y mayúsculas/minúsculas

```json
"CHINS2": {
    "icao": "CHINS2"
}
```

* **name** - nombre hablado de la ruta, usado en las colaciones.
* **entryPoints** - (array 2D de cadenas) se considera la `Entrada`. Cada clave corresponde a una transición de la ruta que puede usarse para entrar en ella.
* **body** - (array 2D de cadenas) nombres de fijos del tramo `Cuerpo`. Puede estar vacío, pero debe estar presente.
* **rwy** - (array 2D de cadenas) se considera la `Salida`. Cada clave corresponde a una pista que puede usarse desde esta ruta
* **draw** - (array 2D de cadenas) array de líneas (arrays) que se dibujan en rojo entre los fijos indicados. El nombre de la STAR se mostrará sobre el fijo que lleva un `*` detrás (por ejemplo, `["PDT*", "BRUKK"]`)

### Spawn Patterns

_Se necesita al menos un `spawnPattern` para que aparezcan aeronaves en la aplicación_

```json
"spawnPatterns": [
    {
        "origin": "KSEA",
        "destination": "",
        "category": "departure",
        "route": "KSEA.SUMMA1.BKE",
        "altitude": "",
        "speed": "",
        "method": "random",
        "rate": 9,
        "airlines": [
            ["aal", 4],
            ["aca", 1],
            ["asa", 3]
        ]
    },
    {
        "origin": "",
        "destination": "KSEA",
        "category": "arrival",
        "route": "PDT.CHINS2.KSEA",
        "altitude": [18000, 36000],
        "speed": 320,
        "method": "random",
        "rate": 15,
        "airlines": [
            ["aal", 4],
            ["aca", 1],
            ["asa", 3]
        ]
    },
    {
        "origin": "",
        "destination": "",
        "category": "overflight",
        "route": "PDT..PSC..ELN..RADDY..AUBRN..GIGHR..ELMAA..HQM",
        "altitude": [18000, 36000],
        "speed": 320,
        "method": "random",
        "rate": 15,
        "airlines": [
            ["aal", 4],
            ["aca", 1],
            ["asa", 3]
        ]
    }
],
```

Contiene los parámetros que determinan cómo y dónde aparecen las aeronaves en la simulación. Se necesita al menos un `spawnPattern` para poder añadir aeronaves a la simulación.

_ver [spawnPatternReadme.md](spawn-patterns.md) para descripciones más detalladas de la forma y el formato de los datos de un spawnPattern_

Un spawn pattern con `"runwayConfiguration": "<name>"` solo se usa mientras esa configuración de pista (ver `runwayConfigurations`) está activa.

### Mapas

_Se necesita al menos un `map` para que el aeropuerto se cargue en la simulación._ Además de los mapas, la propiedad `defaultMaps` debe referenciar al menos un `name`. Los mapas que no figuren en `defaultMaps` no se dibujarán por defecto.

```json
"maps": [
    {
        "name": "Base Map",
        "lines": [
            ["N47.46706920", "W122.43465440", "N47.46816390", "W122.43651330"],
            ["N47.46635080", "W122.43369000", "N47.46706920", "W122.43465440"],
            ["N47.46975860", "W122.43977560", "N47.47109720", "W122.44296940"],
            ["N47.46816390", "W122.43651330", "N47.46975860", "W122.43977560"],
            ["N47.46549330", "W122.43386170", "N47.46635080", "W122.43369000"]
        ]
    }
]
```

Marcas en la pantalla de radar que representan distintas características del espacio aéreo. Cuando está disponible, será un mapa de vídeo de radar real usado por la instalación real.

---

## Referencia

### Latitud, longitud, elevación

Para los valores `lat, lon, elev`, se aceptan estos formatos:

* [40.94684722, -76.61727778, "866ft"]
* ["N40.94684722", "W76.61727778", "866ft"]
* ["N40d56.811", "W076d37.037", "866ft"]
* ["N40d56m48.65", "W076d37m02.20", "866ft"]

*Nota: para los valores `lat, lon`, simplemente omite la elevación.*

### Identificadores ICAO e IATA

Los identificadores son códigos únicos que sirven para distinguir aeropuertos, fijos, aeronaves, etc. (por ejemplo, «KSFO» para el aeropuerto de San Francisco). La OACI (ICAO, Organización de Aviación Civil Internacional) es una autoridad aeronáutica internacional que fija normas de seguridad y coherencia que hacen más uniforme el transporte aéreo mundial. La OACI mantiene muchas listas de elementos a los que asigna sus propios identificadores (como los designadores de tipo de aeronave, los identificadores de aeropuerto, etc.). Siempre que guardamos esos identificadores, llevan la etiqueta «icao».

IATA es otra organización aeronáutica internacional (como la OACI) que mantiene su propio conjunto de identificadores. Incluimos los identificadores IATA de los aeropuertos en todos los archivos `.json` de aeropuerto, aunque por ahora no se usan para nada.

### Nivel de vuelo

Los niveles de vuelo se describen con un número, que es la altitud nominal (o altitud de presión) en cientos de pies, siendo un múltiplo de 500 ft y, por tanto, acabando siempre en 0 o en 5. Así, una altitud de presión de, por ejemplo, 32 000 pies se denomina «nivel de vuelo 320».

Los niveles de vuelo suelen designarse por escrito como FLxxx, donde xxx es un número de dos o tres dígitos que indica la altitud de presión en unidades de 100 pies. En las comunicaciones por radio, FL290 se pronunciaría «nivel de vuelo dos nueve cero». La expresión «nivel de vuelo» deja claro que se refiere a la altitud de presión normalizada.
