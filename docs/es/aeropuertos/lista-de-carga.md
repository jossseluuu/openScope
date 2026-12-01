# Lista de carga de aeropuertos

[airportLoadList.json](https://github.com/openscope/openscope/blob/develop/assets/airports/airportLoadList.json)
contiene la lista de aeropuertos que carga la aplicación, en orden alfabético de
su identificador ICAO.

Si añades un aeropuerto nuevo al simulador, asegúrate de incluir:

- el [archivo JSON del aeropuerto](formato-aeropuerto.md)
en `assets/airports/AIRPORT_NAME.json`, donde `AIRPORT_NAME` es el
identificador ICAO del aeropuerto en minúsculas (por ejemplo, KSFO sería `assets/airports/ksfo.json`)
- el archivo geojson de terreno (si existe) en `assets/airports/terrain/AIRPORT_NAME.geojson`,
donde `AIRPORT_NAME` es el identificador ICAO del aeropuerto en minúsculas (por ejemplo, KSFO
sería `assets/airports/terrain/ksfo.geojson`)

Después, añade un bloque de datos nuevo (en orden alfabético) a
[airportLoadList.json](https://github.com/openscope/openscope/blob/develop/assets/airports/airportLoadList.json)
con esta forma:

```json
{
  "icao": "{AIRPORT_ICAO}",
  "level": "{AIRPORT_DIFFICULTY}",
  "name": "{AIRPORT_NAME}",
  "premium": "{MEETS_PREMIUM_STANDARDS}"
}
```

- `AIRPORT_ICAO` es el identificador ICAO del aeropuerto en minúsculas (por ejemplo, ksfo)
- `AIRPORT_DIFFICULTY` es el nivel de dificultad según el volumen de tráfico (en
aeronaves por hora):
   |   Nivel  |    Volumen de tráfico   |
   |:--------:|:-----------------------:|
   | beginner |   Menos de 20 AcpH      |
   |   easy   |   Entre 20 y 40 AcpH    |
   |  medium  |   Entre 40 y 60 AcpH    |
   |   hard   |   Más de 60 AcpH        |

- `AIRPORT_NAME` es el nombre oficial en inglés del aeropuerto, según
las cartas de Jeppesen  
  - por ejemplo, KSFO = "San Francisco International Airport"
- `MEETS_PREMIUM_STANDARDS` es `true` o `false`; ver el documento de
estándares de aeropuertos

Si un aeropuerto existente tiene errores u otros problemas y hay que retirarlo
temporalmente de circulación, se puede añadir la propiedad `"disabled": true`
para evitar que se cargue hasta que se resuelva el problema. Por lo demás, esta
propiedad es opcional: no hace falta especificar `"disabled": false`.

La propiedad `disabled` no está pensada para aeropuertos que aún son un
«trabajo en curso». Los aeropuertos nuevos o rehechos deben cumplir los [estándares
establecidos en la documentación](estandares.md)
antes de añadirse.
