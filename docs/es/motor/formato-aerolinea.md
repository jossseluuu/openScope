# Formato de aerolínea

Las aerolíneas especifican un nombre, un indicativo de radio, los parámetros de generación del número de vuelo
y una o más flotas de aeronaves.

## Ejemplo

Esto especifica la aerolínea Air Canada con una flota predeterminada, una flota de largo recorrido y otra de
corto recorrido.

```json
{
    "icao": "aca",
    "name": "Air Canada",
    "callsign": {
        "name": "Air Canada",
        "callsignFormats": [
            "####",
            "###",
            "##"
        ]
    },
    "fleets": {
        "default": [
            ["A319", 18],
            ["A320", 42],
            ["A321", 15],
            ["A333", 8],
            ["B38M", 15],
            ["B763", 8],
            ["B77L", 6],
            ["B77W", 19],
            ["B788", 8],
            ["B789", 27],
            ["E190", 25]
        ],
        "long": [
            ["A333", 8],
            ["B763", 8],
            ["B77L", 6],
            ["B77W", 19],
            ["B788", 8],
            ["B789", 27]
        ],
        "short": [
            ["A319", 18],
            ["A320", 42],
            ["A321", 15],
            ["B38M", 15],
            ["E190", 25]
        ]
    }
}
```

## Flotas

Las flotas sirven para elegir un subconjunto de aeronaves que podrían volar con el nombre de un operador dado.
Se introdujeron para los aeropuertos a los que un operador solo vuela en largo recorrido. Para elegir una flota
concreta en un aeropuerto, añade una barra y el nombre de la flota al código de la aerolínea: `ACA/long`.

Debe definirse una flota `default`, que en general debería contener todas las aeronaves que el operador
volaría.

Para una selección más fina se sugieren los nombres de flota `long`, `medium` y `short`, que se refieren a
vuelos de largo, medio y corto recorrido respectivamente. El nombre de una flota puede ser cualquier cadena.

Las aeronaves de una flota se ponderan unas respecto de otras. Una ponderación sencilla es el simple número de
aeronaves de la flota del operador.

Ejemplo:

```json
...
    "fleets": {
        "default": [
            ["A319", 20],
            ["A320", 40],
            ["A388", 5]
        ],
        "long": [
            ["A388", 5]
        ]
    }
```

Lo anterior especifica una flota predeterminada en la que un A320 tiene el doble de probabilidades de aparecer
que un A319 y ocho veces más que un A388. También se especifica una flota de largo recorrido que siempre
generará un A388.

## Otras opciones

### Name

El nombre común de la aerolínea.

Ejemplo: `"name": "American Airlines"`

### Callsign

Especifica el identificador de radio y la composición del indicativo alfanumérico.

Ejemplo:

```json
"icao": "baw",
...
"callsign": {
    "name": "Speedbird",
    "callsignFormats": [
        "####",
        "###@",
        "#@@",
        ...
    ]
...
}
```

Cada `#` indica un número aleatorio y cada `@` indica una letra aleatoria.

- `####` da un indicativo con 4 números aleatorios: `BAW3845` `BAW6544` `BAW1028`
- `###@` da un indicativo con 3 números aleatorios y una letra aleatoria al final: `BAW384H` `BAW654X` `BAW102M`
- `#@@` da un indicativo con 1 número aleatorio y dos letras aleatorias al final: `BAW3AH` `BAW6YX` `BAW1WM`

### ICAO (opcional)

El designador ICAO de 3 letras de la aerolínea.

Ejemplo: `"icao": "ACA"`
