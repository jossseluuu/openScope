# Listas de comprobación de los procesos de desarrollo

> **Nota del fork:** este documento describe el proceso del proyecto original openScope (GitFlow con `develop` y `master`, Slack, publicación mensual). Este fork trabaja con ramas de funcionalidad → pull request a `develop`; `develop` → `main` solo para versiones verificadas; ver [CONTRIBUTING.md](https://github.com/jossseluuu/openScope/blob/develop/CONTRIBUTING.md). Se conserva como referencia histórica.

## Procesos de cada sprint

**Nota**: para completar todos los pasos siguientes, un usuario necesitará:

- ser miembro del equipo `openscope-admins` dentro del equipo openScope en GitHub
- tener acceso al pipeline de openScope en Heroku

Se considera que cada sprint pasa por estas tres fases. Más adelante hay más detalles de cada fase. La fase de desarrollo ocupa la mayor parte del sprint; los dos primeros días se reservan a la fase de inicialización y los tres últimos a la fase de pruebas.

1. __Fase de inicialización__ _(primeros dos días)_
1. __Fase de desarrollo__
1. __Fase de pruebas__ _(últimos tres días)_

Las listas de comprobación siguientes deben completarse al comienzo de la fase a la que dan nombre.

_Nota: salvo en la primera fusión de una rama hotfix/bugfix/feature, usa siempre `git merge branchName` con las ramas locales actualizadas, y no `git pull origin branchName`, porque este último fuerza una fusión sin avance rápido (non-FF), que a menudo no es deseable._

En total, cada ciclo de sprint incluirá las siguientes acciones, en este orden:

1. [Procedimiento de cierre del sprint](#procedimiento-de-cierre-del-sprint)
1. [Lista de comprobación previa a la fase de desarrollo](#lista-de-comprobación-previa-a-la-fase-de-desarrollo)
1. Continuar con el desarrollo de acuerdo con los [Procedimientos de desarrollo](#procedimientos-de-desarrollo)
1. [Lista de comprobación de la fase de pruebas](#lista-de-comprobación-de-la-fase-de-pruebas)
1. [Procedimiento de publicación de versiones](#procedimiento-de-publicación-de-versiones)

---

## Procedimiento de cierre del sprint

1. Limpiar el tablero del sprint y el hito (milestone).
    - Asegurarse de que solo contienen elementos resueltos.
    - Mover los elementos que no se hayan resuelto.
1. Cerrar el sprint (Zube) y el hito (GitHub).

## Lista de comprobación previa a la fase de desarrollo

1. Cambiar a `develop` (checkout).
1. Intentar fusionar `master` en `develop` con `git merge master`.
    - Por diseño, develop no debería contener cambios, de modo que git responde `Already up-to-date`.
1. Si _sí_ se fusionaron cambios, hacer push a origin.
1. Borrar la rama de versión _anterior_ y dejar solo la rama de versión _más reciente_.

## Procedimientos de desarrollo

1. Fusión de ramas feature y bugfix:
    - Usar fusiones non-FF en `develop` mediante «el botón verde» o cualquiera de los comandos siguientes:
        - `git pull origin feature/###` (fusiona la última versión de la rama remota)
        - `git merge --no-ff feature/###` (fusiona la versión local de la rama)
    - Fijar o corregir el mensaje del commit de fusión con la forma siguiente:
        - Incluir el resumen `Merge [category]/### (#[PRNumber])`.
        - Incluir una descripción que explique muy brevemente el propósito de esa rama.
1. Fusión de ramas hotfix:
    - Usar fusiones non-FF en `master` mediante «el botón verde» o cualquiera de los comandos siguientes:
        - `git pull origin hotfix/###` (fusiona la última versión de la rama remota)
        - `git merge --no-ff hotfix/###` (fusiona la versión local de la rama)
    - Fijar o corregir el mensaje del commit de fusión con la forma siguiente:
        - Incluir el resumen `Merge hotfix/### (#[PRNumber])`.
        - Incluir una descripción que explique muy brevemente el propósito de esa rama.
    - Fusionar `master` en `develop` con `git merge master`.
        - Ten en cuenta que esta fusión _tendrá_ conflictos por los distintos números de versión y por el CHANGELOG. Resuélvelos y permite el commit de fusión.
        - Incluir el resumen `Merge hotfix/### (#[PRNumber]) from master`.
        - Incluir la misma descripción en la segunda línea.

## Lista de comprobación de la fase de pruebas

Al menos tres días antes del final del sprint, crearemos una rama `release` que representa el estado del simulador tras el trabajo del sprint en curso. Esta rama de versión es temporal y tiene una vida corta. Existe únicamente para ofrecer un entorno de pruebas separado tanto de la versión de desarrollo como de la de producción de la aplicación.

1. Cambiar a `develop` (checkout).
1. Crear la nueva rama `release/#.#.#` a partir de `develop`.
1. Abrir una pull request de `release/#.#.#` a `master`.
    - Poner como título el número de versión, por ejemplo 'v#.#.#'.
    - Incluir una descripción copiada del `CHANGELOG`.
1. En Heroku, cambiar la aplicación de staging para que apunte a esta nueva rama de versión.
1. Anunciar la publicación de la aplicación de pruebas y pedir comentarios o informes de errores. Cualquier error debe comunicarse en la sala `#bugs` de Slack y se clasificará desde allí.
1. Fusionar en `release/#.#.#` las ramas bugfix que correspondan.
    - Incluir el resumen `Merge bugfix/ (#[PRNumber])`
    - Después, en `develop`, ejecutar `git merge release/#.#.#` (resulta en un FF) y hacer push.

_Durante esta fase solo se pueden fusionar ramas bugfix (a `release/#.#.# --> develop`)._

## Procedimiento de publicación de versiones

1. Cambiar a `release/#.#.#` (checkout).
1. Hacer commit y push a origin de las siguientes finalizaciones en la rama de versión.
    - Fijar el número de versión de la nueva versión en `package.json`.
    - Limpiar el archivo de changelog.
        - Quitar las líneas vacías sobrantes de cada sección.
        - Actualizar el número de versión y la fecha de publicación del sprint en curso.
    - Usar el mensaje de commit `ARCH - Finalize CHANGELOG and set version number for v#.#.# release`
1. Fusionar `release/#.#.#` en `master` aceptando la pull request existente de la rama `release/#.#.#`.
    - Incluir el resumen `Deploy v#.#.# (#[PRNumber])`.
1. Cambiar a `master` (checkout).
1. Crear y subir una nueva etiqueta de versión.
    - `git tag v#.#.#` y `git push origin v#.#.#`
1. En la página de [etiquetas](https://github.com/openscope/openscope/tags) del repositorio, buscar la etiqueta recién creada y añadir las notas de la versión.
    - Poner como título el número de versión, por ejemplo `v#.#.#`.
    - Incluir una descripción copiada del `CHANGELOG`.
1. En Heroku, poner la aplicación de staging en modo de mantenimiento.
1. Cambiar a `develop` (checkout).
1. Fusionar `master` en `develop` con `git merge master` (resulta en un FF).
1. Hacer commit con `ARCH - Prepare CHANGELOG and set beta version for upcoming sprint` y push.
    - Fijar el número de versión al número previsto para este sprint, más `-BETA`, por ejemplo `v#.#.#-BETA`.
    - Preparar el changelog del siguiente sprint añadiendo secciones y espacios en blanco.

_Durante la fase de inicialización solo se pueden fusionar ramas hotfix (a `master --> develop`). Añade siempre etiquetas y notas de versión con cada hotfix._
