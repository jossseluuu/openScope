# Convención de nombres

> **Nota del fork:** este documento describe el proceso del proyecto original openScope (GitFlow con `develop` y `master`, Slack, publicación mensual). Este fork trabaja con ramas de funcionalidad → pull request a `develop`; `develop` → `main` solo para versiones verificadas; ver [CONTRIBUTING.md](https://github.com/jossseluuu/openScope/blob/develop/CONTRIBUTING.md). Se conserva como referencia histórica.

Cada issue y su pull request correspondiente se colocará en una de las siguientes categorías:

- `feature`: adición de una _funcionalidad completamente nueva_
- `enhancement`: _mejora o ampliación notable de una funcionalidad existente_
- `refactor`: cambios de código que _ni corrigen un defecto ni añaden funcionalidad_
- `bugfix`: corrección de un _defecto del propio simulador_ (corrección de errores habitual)
- `hotfix`: corrección de un _defecto del propio simulador_ (corrección urgente enviada directamente a producción)
- `documentation`: cambios _solo en archivos de documentación_

Todas las issues de GitHub tendrán una etiqueta que las sitúe en una de estas categorías. Todas las ramas y pull requests deben usar nombres con la forma `CATEGORÍA_DE_LA_ISSUE/NÚMERO_DE_LA_ISSUE`.

```bash
# Issue #333 de GitHub en la categoría 'bugfix'
bugfix/333

# Issue #321 de GitHub en la categoría 'feature'
feature/321

# Issue #347 de GitHub en la categoría 'refactor'
refactor/347
```

Las pull requests deben referenciar el número de la issue en la primera línea de la descripción:

```bash
Resolves #321.

Descripción breve del propósito de estos cambios
```

## Proceso Git Flow

El artículo enlazado abajo explica a fondo una estrategia de ramas de git muy eficaz. Aunque algo modificadas, nuestra estrategia de ramas y nuestras convenciones se basan en gran medida en ese texto.

[http://nvie.com/posts/a-successful-git-branching-model/](http://nvie.com/posts/a-successful-git-branching-model/)

A continuación hay un diagrama de flujo que muestra la estrategia exacta de ramas de git empleada en openScope. Puedes encontrar más información sobre las fases de nuestro ciclo de desarrollo [aquí](procesos.md).

```text
         +------------------------+-------------------------+-----------------------------------+
         |      DESARROLLO        |         PRUEBAS         |          INICIALIZACIÓN           |
         +------------------------+-------------------------+-----------------------------------+
         |                        |                         |              hotfix    hotfix     |
         |                        |                         |              o-o-o-o   o-o-o-o    |
         |                        |                         |             /       \ /       \   |
 master  +------------------------+-------------------------+------------o---------o---------o--+--→ master
         |                        |                         |           /|         |         |  |
         |    feature   bugfix    |                         |          / |         |         |  |
         |    o-o-o-o   o-o-o-o   |                         |         /  |         |         |  |
         |   /       \ /       \  |                         |        /   ↓         ↓         ↓  |
develop  +--o---------o---------o-+------------o---------o--+------ / ---o---------o---------o--+--→ develop
         |                       \|            ↑         ↑  |      /                            |
         |                        +    bugfix  | bugfix  |  |     /                             |
         |                        |\   o-o-o-o | o-o-o-o |  |    /                              |
         |                        | \ /       \|/       \|  |   /                               |
         |               release  |  o---------o---------o--+--o                                |
         |                        |                         |                                   |
         +------------------------+-------------------------+-----------------------------------+
```
