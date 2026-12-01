# Estándares de los archivos de aeropuerto

## Visión general

Este documento es una lista de comprobación para quienes contribuyen con aeropuertos, para asegurar que su archivo está «a la altura». Hay dos niveles de aeropuerto: `Standard` y `Premium`; este último se reserva para nuestros aeropuertos más impecables, completos, realistas y bien documentados. Para que un aeropuerto nuevo se fusione, debe cumplir como mínimo todas las especificaciones `Standard` de la sección siguiente. Si no cumple estos requisitos, necesitará trabajo adicional antes de fusionarse. A menudo hace falta un equipo de personas para completar un aeropuerto, por la gran variedad de tareas que implica.

> **Nota del fork:** si necesitas ayuda con un aeropuerto, [abre una issue](https://github.com/jossseluuu/openScope/issues/new/choose) con la plantilla de aeropuerto. Las contribuciones se hacen con un fork y una pull request contra `main`, sin pedir acceso a ninguna organización: ver [CONTRIBUTING.md](https://github.com/jossseluuu/openScope/blob/main/CONTRIBUTING.md). Las referencias de este documento al Slack y a la organización de openScope son del proyecto original y no se aplican aquí.

---

## Requisitos estándar

### Archivo GeoJSON de terreno

Aunque esté vacío, hay que incluir un archivo de terreno en la pull request. Pedimos que los archivos de qGIS usados para generar el GeoJSON de terreno se suban también al repositorio [openscope/airport-modeling](https://github.com/openscope/airport-modeling). Así, si cambia un límite del espacio aéreo, podemos regenerar el terreno en mucho menos tiempo. Generarlo lleva mucho tiempo y es bastante engorroso, pero puedes pedir ayuda en una issue. En los materiales de referencia hay una guía paso a paso para generar el terreno con qGIS.

### Límite poligonal del espacio aéreo

El límite del espacio aéreo debe definirse con coordenadas GPS. Antes se admitía solo un «centro del espacio aéreo» y un «radio del espacio aéreo», pero ahora el espacio aéreo debe tener un borde definido.

### Todas las SID y STAR

Todos los procedimientos de un aeropuerto deben incluirse en la pull request. No todos tienen que _usarse_ para algo, pero (en la medida de lo posible) todas las SID y STAR deben estar presentes en el archivo.

### Nivel de tráfico realista (y datos que lo respalden)

El nivel de tráfico debe ser acorde con los niveles reales, con sus tasas de llegadas y salidas. Un aeropuerto puede estar muy tranquilo a algunas horas y muy ocupado a otras; por eso, el tráfico incluido en el archivo del aeropuerto será:

- no menor que `operaciones anuales / 8760` (tasa horaria media de un año)
- no mayor que `3x operaciones anuales / 8760` (tasa horaria media de un año)

Debe aportarse un enlace de referencia que confirme el número anual de operaciones, para que quien revise pueda comprobar que el nivel de tráfico es adecuado.

### Mapa de vídeo base

Todos los aeropuertos deben llevar un «mapa de vídeo». Para la mayoría de los aeropuertos de EE. UU. se encuentran fácilmente consultando al ARTCC correspondiente dentro de VATUSA en VATSIM. En muchos otros países, sin embargo, no están a disposición del público. Si no se pueden obtener los originales, hay que crear un mapa de vídeo adecuado y bien pensado. Lo mejor es usar qGIS (ver los materiales de referencia). Si necesitas ayuda para crear un mapa de vídeo, no dudes en preguntar en una issue.

### Espaciado

Para mantener la uniformidad en todos los archivos de aeropuerto, solo deben usarse espacios simples.

La _única_ excepción a esta regla está en la sección `fixes`, donde todos los fijos de cinco caracteres o menos deben tener los dos puntos alineados, como en el ejemplo aceptado siguiente:

```json
"CUSBU": ["N47d29.91m0", "W122d19.05m0"],
"CVO"  : ["N44d29.97m0", "W123d17.62m0"],
"GRIFY": ["N47d46.15m0", "W122d24.12m0"],
"HAROB": ["N47d14.60m0", "W123d02.45m0"],
"HAWKZ": ["N46d47.08m0", "W122d44.34m0"],
"HETHR": ["N47d33.54m0", "W122d08.70m0"],
"HISKU": ["N44d30.00m0", "W122d56.65m0"],
"HQM"  : ["N46d56.82m0", "W124d08.96m0"],
"LACEE": ["N47d02.82m0", "W122d48.35m0"],
"LIINE": ["N46d50.65m0", "W122d40.11m0"],
"LKV"  : ["N42d29.57m0", "W120d30.42m0"],
"MARNR": ["N48d02.33m0", "W122d50.99m0"]
```

Los fijos RNAV personalizados, como `_RWY22L05DME`, usarán espacios simples.

### Saltos de línea en los corchetes

Para mantener la uniformidad en todos los archivos de aeropuerto, sigue las mismas convenciones de saltos de línea que el archivo de ejemplo del documento de formato de aeropuerto (ver los materiales de referencia).

### Orden de las claves

Para mantener la uniformidad en todos los archivos de aeropuerto, todas las claves usadas en el archivo deben aparecer en el mismo orden que en el documento de formato de aeropuerto (ver los materiales de referencia).

- Todos los fijos deben ordenarse alfabéticamente.
- El primer objeto del array `airspace` debe representar el _perímetro exterior_ del espacio aéreo, que engloba todas las demás secciones.
- Todas las pistas deben ordenarse numéricamente (y luego L-C-R) por su cabecera principal.
- Todas las SID/STAR deben ordenarse alfabéticamente por ID.
- Los spawn patterns deben tener exactamente la forma descrita en el documento de formato de spawn patterns (ver los materiales de referencia).
  - Ten en cuenta que `spawnPatterns` debe incluir todas las claves, incluso las que no se usen.

### Guía del aeropuerto

También hay que incluir una guía del aeropuerto, para dar a los usuarios algo de conocimiento sobre la posición que controlan. La guía debe contener la información siguiente:

- Datos generales de la posición (ubicación y operaciones anuales)
- Extensión y estructura del espacio aéreo (límites laterales y verticales)
- Detalles de los procedimientos instrumentales del aeropuerto principal
- Lista de posiciones/sectores del espacio aéreo
- Información sobre los distintos aeropuertos controlados por la posición (ubicación, operaciones anuales, tipo de tráfico)
- Recursos adicionales (documentos, vídeos, archivos, etc.)

En los materiales de referencia hay un ejemplo de guía de aeropuerto.

---

## Requisitos para la designación «Premium Airport»

### Aerovías

Las aerovías relevantes, se usen o no en procedimientos o spawn patterns, deben incluirse como parte del aeropuerto. Esto incluye:

- Todas las aerovías dentro del límite lateral del espacio aéreo
  - Deben extenderse un mínimo de 50 millas desde el límite del espacio aéreo
- Todas las aerovías _conectadas a_ cualquier aerovía que atraviese el espacio aéreo
  - Deben extenderse un mínimo de 50 millas desde el límite del espacio aéreo

### Documentación completa del espacio aéreo de la instalación

Según el país de origen, esto puede ser difícil de obtener o de generar. Pero, en la medida de lo posible, hay que redactar documentación sobre los flujos generales de tráfico, los procedimientos y convenciones locales relevantes, las rutas estándar, aceptables e inaceptables, los acuerdos con sectores o instalaciones vecinas y cualquier otra información inusual propia de esta instalación que un usuario necesite para operar el espacio aéreo de forma realista.

### Diagramas del espacio aéreo y de los flujos de tráfico

Junto con la documentación escrita, deben aportarse diagramas como ayuda visual que muestren la estructura del espacio aéreo, la alineación de las SID/STAR, los corredores de llegada y salida (si procede) y la sectorización del espacio aéreo (incluido qué «sector(es)» simulamos _nosotros_).

### Estratificación precisa del espacio aéreo

El espacio aéreo del aeropuerto presentado debe tener la misma estratificación (también llamada «escalonamiento») que la instalación real. Esto significa que, si una sección pertenece desde SFC hasta 8000 y otra desde 4000 hasta 8000, deben tener entradas separadas dentro de la etiqueta `airspace` del archivo del aeropuerto. Los usuarios podrán examinar la estratificación del espacio aéreo _en el juego_ con un botón que activa y desactiva los contornos de las secciones del espacio aéreo, con los rangos de altitud indicados en texto dentro de ellos.

### Realismo excepcionalmente alto (sujeto al conocimiento local)

En general, para alcanzar la categoría «Premier Airport», el aeropuerto debe ser fiel a su contraparte real en el máximo grado posible dentro de las limitaciones actuales del simulador. Este requisito es subjetivo y a menudo exigirá encontrar a personas que conozcan el espacio aéreo y puedan verificar su autenticidad. Por eso, al elegir un aeropuerto para llevarlo al nivel «Premium», elige uno del que sepas que podemos obtener opinión de personas que controlan (o vuelan) en ese espacio aéreo de forma habitual.

---

### Materiales de referencia adicionales

- [Documento de generación de terreno](terreno.md)
- [qGIS (para modelado con referencia GPS)](http://www.qgis.org/en/site/)
- [Documento de formato de aeropuerto](formato-aeropuerto.md)
- [Documento de formato de spawn patterns](spawn-patterns.md)
- [Ejemplo de guía de aeropuerto para KSEA](guias/ksea.md)
