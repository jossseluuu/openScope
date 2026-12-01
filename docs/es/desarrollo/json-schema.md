# Estándares de JSON Schema

## Visión general

### Motivación

Usamos muchos archivos JSON para guardar distintos tipos de datos, entre ellos el contenido del simulador (aeronaves,
aerolíneas y aeropuertos), pero también configuración (por ejemplo, la lista de aeropuertos que se cargan) y otras
funcionalidades, como el autocompletado y el tutorial. Existe documentación para desarrolladores que detalla la
estructura y el formato de algunos de estos archivos, pero incluso esa se queda a veces desfasada a medida que se
implementan funcionalidades nuevas.

La [issue #1777](https://github.com/openscope/openscope/issues/1777) es una iniciativa para adoptar la validación
automática de JSON como parte de nuestro flujo de desarrollo. Ayudará a detectar problemas en los archivos JSON, que
hasta ahora se han basado sobre todo en la revisión manual de las pull requests y en las pruebas de juego.

### Qué es JSON Schema

[JSON Schema](https://json-schema.org/understanding-json-schema/about.html) es una especificación que permite
describir la estructura de los datos JSON. Está escrita en JSON y ofrece un método legible por personas y por
máquinas para codificar los formatos de datos de nuestros archivos JSON. Esto sirve como documentación de nuestros
formatos de datos y puede usarse para hacer pruebas automáticas que garanticen que los datos son válidos.

### Este documento

Este documento recoge los estándares y las convenciones de JSON Schema que se usan en todo este repositorio, para dar
un mayor nivel de coherencia que el de limitarse a cumplir la especificación de JSON Schema (es decir, ser un JSON
Schema válido). Igual que las convenciones de código mejoran la legibilidad y el mantenimiento del código, este
documento ofrece una lista de comprobación para que nuestros archivos JSON Schema tengan un aspecto coherente entre
sí, e impone un nivel mínimo de información para documentar de forma significativa los formatos de datos que se
describen.

Como estamos empezando a adoptar JSON Schema, este documento es por ahora solo un punto de partida. Estas convenciones
pueden evolucionar para atender necesidades nuevas a medida que ampliemos gradualmente el uso de JSON Schema y de la
validación automática a más tipos de datos y archivos JSON.

---

### Documentos JSON Schema

Archivos con extensión `*.schema.json`; deben:

- identificar la versión del metaesquema de JSON Schema que usan, por ejemplo:  
  `"$schema": "https://json-schema.org/draft/2019-09/schema"`
- validar contra el metaesquema indicado (= ser un esquema válido)
- tener `$id` con su URI absoluta en el esquema raíz  
  debe coincidir con el patrón `http://openscope.io/assets/**/*.schema.json`
- tener un `title`; `description` es opcional
- orden: `$schema`, `$id`, `title`, `description` (opcional), `type`, luego el resto; y por último `$defs` (si hay)

### Subesquemas

Es decir, cada campo o propiedad descrita; deben:

- aportar una `description` explicativa; `title` es opcional
  - excepción: `description` es opcional al incluir en línea un subesquema reutilizable mediante `"$ref": "..."`  
    ya estarían descritos en su propia definición y tienen un nombre con significado
  - excepción: `description` es opcional en los arrays con validación de lista  
    es una lista de lo que se describa en `items`, así que puede omitirse más explicación para no ser redundante
    - ¡los arrays con validación de tupla no están exentos!
- orden: `title` (opcional), `description`, `type`, luego el resto

### Subesquemas reutilizables

Deben:

- definirse en la propiedad `$defs` del esquema raíz
  - no usar `definitions` (método obsoleto, aunque aún aparece en algunos tutoriales y documentos antiguos)
  - para facilitar la búsqueda, deben ser hijos directos de `$defs`, no estar anidados en otro sitio
- definirse bajo una clave en camelCase, por ejemplo `tutorialStep`
  - la clave es un sustantivo sencillo que describe lo que es
  - no añadir «definition»/«def», por ejemplo ~`tutorialStepDefinition`~ / ~`tutorialStepDef`~
- tener un valor `$anchor` idéntico a la clave
  - ¡no usar `$id`!
- orden: `$anchor`, `title` (opcional), `description`, `type`, luego el resto

### Comentarios

JSON no permite comentarios al estilo de JavaScript; estas son las soluciones alternativas que usamos

- `$comment`
  - esta clave la define la especificación de JSON Schema como una forma de añadir comentarios en los documentos de esquema

- `_comment`
  - clave estandarizada para usar en comentarios dentro de archivos JSON
  - debe incluirse como propiedad opcional permitida en los objetos siempre que alguien pueda querer razonablemente añadir un comentario de desarrollo sobre los datos de un archivo JSON
