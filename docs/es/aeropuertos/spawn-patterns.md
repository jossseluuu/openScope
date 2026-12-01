# Spawn Patterns

Desde la versión 3.3.0, definimos cómo entran las aeronaves en el sistema mediante **Spawn Patterns**. Los spawn patterns definen cómo, cuántas y qué tipo de aeronaves aparecen (spawn) a lo largo de una ruta concreta. Se usan tanto para llegadas como para salidas. La forma de los datos es exactamente la misma en ambos casos y se espera que se pasen siempre todas las claves.

Veamos unos ejemplos antes de continuar:

```json
// Salidas
{
     "origin": "KLAS",
     "destination": "",
     "category": "departure",
     "route": "KLAS.BOACH6.HEC",
     "commands": {
        "19L": "fh 180",
        "1R": "fh 360"
     },
     "altitude": "",
     "speed": "",
     "method": "random",
     "rate": 5,
     "airlines": [
         ["aal", 10],
         ["ual", 10],
         ["ual/long", 3]
     ]
 }

// Llegadas
{
    "origin": "",
    "destination": "KLAS",
    "category": "arrival",
    "route": "BETHL.GRNPA1.KLAS",
    "commands": {
        "19L": "cross TOROO A100",
        "1R": "cross TOROO A100"
    },
    "altitude": [30000, 40000],
    "speed": 320,
    "method": "cyclic",
    "rate": 17.5,
    "period": 75,
    "offset": 25,
    "airlines": [
        ["aal", 10],
        ["ual", 10],
        ["ual/long", 3]
    ]
}

// Sobrevuelos
{
    "origin": "",
    "destination": "",
    "category": "overflight",
    "route": "DAG.V21.MLF",
    "altitude": 9000,
    "speed": 320,
    "method": "random",
    "rate": 8,
    "airlines": [
        ["aal", 10],
        ["ual", 10],
        ["ual/long", 3]
    ]
}
```

## Descripción de las claves

* _(*) indica un campo obligatorio_
* Todas las claves deben estar presentes y pueden dejarse como cadena vacía cuando un patrón concreto no las usa; por ejemplo, `"destination": ""` en un patrón de llegadas.

### airlines*

Lista de aerolíneas y su peso de aparición. Un peso mayor aumenta la frecuencia con que se elige una aerolínea. La elección de aerolínea es aleatoria según el peso. Normalmente conviene usar el número aproximado de vuelos que esa aerolínea tendría en esa ruta en un día.

* Debe ser siempre un array bidimensional
* Debe tener siempre una de estas formas:
  * `[AIRLINE_ID, FREQUENCY_WEIGHT]`
  * `[AIRLINE_ID/AIRLINE_FLEET, FREQUENCY_WEIGHT]`

### origin (* _solo para salidas_)

* Identificador ICAO del aeropuerto de origen

### destination (* _solo para llegadas_)

* Identificador ICAO del aeropuerto de destino

### category*

* Debe ser `arrival`, `departure` u `overflight`.

### route*

* Debe tener la forma de una cadena de ruta (routeString).
  * Para rutas directas: `FIXXA..FIXXB..FIXXC..FIXXD`
  * Para rutas complejas: `FIXXA..FIXXB..ENTRY.PROCEDURE_ID.EXIT`
  * Antepón `@` al nombre de un fijo para hacer una _espera_ en ese fijo: `FIXXA..@FIXXB..FIXXC`
  * Antepón `#` a un rumbo de tres dígitos para _volar ese rumbo hasta nueva orden_

### commands

Órdenes que se pasan a una aeronave cuando aparece. Pueden servir para rumbos de salida asignados por la torre, cruces de altitud que podría asignar otro controlador, etc.
* Una entrada por pista
* La cadena de la orden puede ser cualquier orden válida según la guía de órdenes de aeronave

### altitude

Para llegadas y sobrevuelos: *altitud a la que aparece la aeronave.*
Para salidas: *altitud que la aeronave solicita en su plan de vuelo.*
 ---> En las salidas se puede omitir la altitud; la aeronave solicitará entonces la mayor altitud que pueda alcanzar.

Se puede especificar una altitud exacta o un array de dos altitudes (en cuyo caso se elegirá una altitud aleatoria dentro del rango indicado). Escribe siempre las altitudes como _número_ (por ejemplo, `18000`), _no como cadena_ (por ejemplo, `"18000"`).

* Debe ser un número, altitud MSL.
* Debe tener siempre una de estas formas:
  * un único número
  * un array `[MIN_ALTITUDE, MAX_ALTITUDE]`

### speed (* _para llegadas_)

Velocidad a la que aparece la aeronave, expresada en nudos de velocidad indicada. Debe ser un _número_ (por ejemplo, `320`), _no una cadena_ (por ejemplo, `"320"`).

### method*

Define el método usado para calcular el retraso entre apariciones de aeronaves.

* Debe ser siempre uno de: `cyclic, random, surge, wave`

*Consulta [spawnPatternMethodReadme.md](spawn-patterns-metodos.md) para más información*

### rate*

Ritmo al que aparecen las aeronaves, expresado en ACPH (aeronaves por hora). Debe ser un _número_ (por ejemplo, `15`), _no una cadena_ (por ejemplo, `"15"`).
