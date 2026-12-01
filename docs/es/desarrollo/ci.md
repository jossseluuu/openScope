# Integración y despliegue continuos (GitHub Actions)

Los workflows están en `.github/workflows/`. El trabajo diario entra en `develop` mediante pull requests; `main`
solo recibe versiones verificadas, y cada push a `main` que pasa los tests se publica en GitHub Pages.

```mermaid
flowchart LR
    PR[Pull request a develop o main] --> T
    PUSH[Push a develop o main] --> T
    PR --> B[build.yml<br/>build + artefacto]
    PR --> Q[codeql.yml<br/>análisis de seguridad]
    subgraph T[test.yml]
        L[lint de las líneas cambiadas]
        U[tests unitarios<br/>Node 22 y 24]
        V[validación de assets]
        D[docs EN + ES]
        H[headless<br/>5 aeropuertos]
        P[tests de Python]
        E[navegador<br/>Playwright]
    end
    T -->|verde en main| DEP[pages.yml<br/>publica en GitHub Pages]
    TAG[Etiqueta vX.Y.Z] --> R[release.yml<br/>release de GitHub]
    CRON[Cada noche 03:00 UTC] --> N[nightly.yml<br/>todos los aeropuertos<br/>+ regresión de los bots A y C]
    N -->|empeora| ISSUE[Issue automática]
```

| Workflow | Nombre en Actions | Cuándo | Qué hace |
|---|---|---|---|
| `test.yml` | Tests | Pull requests y pushes a `develop` y `main`, o a mano | Lint de las líneas cambiadas, tests unitarios con cobertura (Node 22 y 24), validación de assets, docs generadas + Mermaid + build estricto de MkDocs (EN + ES), simulador headless en 5 aeropuertos, tests de Python, test de navegador |
| `build.yml` | Build | Pull requests y pushes a `develop` y `main`, o a mano | Build de producción del simulador, que se sube como artefacto durante 7 días |
| `codeql.yml` | CodeQL | Pull requests y pushes a `develop` y `main`, cada lunes | Análisis de seguridad del código JavaScript y Python (Security → Code scanning) |
| `pages.yml` | Deploy GitHub Pages | Cuando **Tests** termina bien en un push a `main`, o a mano | Construye el simulador y la documentación bilingüe y los publica en <https://jossseluuu.github.io/openScope/> |
| `release.yml` | Release | Al subir una etiqueta `v*` | Crea la release de GitHub con la build (ZIP) y la sección del CHANGELOG de esa versión |
| `nightly.yml` | Nightly | Cada noche a las 03:00 UTC, o a mano | Vuela todos los aeropuertos activos y pasa la regresión completa de los bots A y C. Si un bot empeora, abre una issue (solo una mientras siga abierta) |
| `wiki-sync.yml` | Sync wiki | Pushes a `main` que cambian la documentación | Regenera la Wiki de GitHub desde `docs/en/` |
| `labels.yml` | Sync labels | Cuando cambia `.github/labels.yml` | Crea, renombra (`from_name`) o actualiza las etiquetas del repositorio; nunca borra |

`.github/dependabot.yml` propone cada semana actualizaciones de las GitHub Actions (pull requests a `develop`).
Para npm y pip solo avisa de vulnerabilidades: las dependencias del motor son antiguas y se actualizan a mano.

## Detalles

- **Lint:** solo se revisan las líneas cambiadas (`lint-diff`), porque el código heredado tiene errores
  antiguos. En un PR se compara con la rama base; en un push, con el commit anterior.
- **Finales de línea:** el repositorio guarda los archivos con LF. En Windows, Git puede convertirlos a CRLF en
  la copia de trabajo, y entonces ESLint en local da errores de `linebreak-style` que en CI no aparecen. En
  local: `npx eslint --rule 'linebreak-style: off' <archivos>`.
- **Cobertura:** el informe (`coverage/`) se sube como artefacto del trabajo de Node 24 y se guarda 14 días.
- **Python en CI:** PyTorch se instala solo para CPU; en local se usa la versión con CUDA (ver
  `bots/python/requirements.txt`).
- **Analítica:** `pages.yml` pasa al build la variable del repositorio `GA_MEASUREMENT_ID`. Si está vacía, el
  juego publicado no tiene analítica ni aviso de cookies (ver [eventos de analítica](eventos.md)).
- **Concurrencia:** un push nuevo a la misma rama cancela la ejecución anterior del mismo workflow.

## Protección de las ramas (configuración manual en GitHub)

En *Settings → Rules → Rulesets → New branch ruleset*, un ruleset para `main` y otro para `develop`:

1. Exigir pull request antes de integrar (para `main`, solo desde `develop`).
2. Exigir que pasen estas comprobaciones: `Lint (changed lines)`, `Unit tests (Node 22)`, `Unit tests (Node 24)`,
   `Asset validation (airports, aircraft, airlines)`, `Documentation (EN + ES)`,
   `Headless simulator (5 airports, 20 min)`, `Python tests (bots)`, `Browser tests (Playwright, Chromium)`
   y `Build simulator`.
3. Bloquear los force push y el borrado.

## Ejecutar lo mismo en local

```sh
npm run lint-diff -- HEAD~1..HEAD
npm test
npm run validate:assets
npm run docs:check
npm run test:headless
npm run test:py
npm run build && npm run test:e2e
```

Ver también [Testing](testing.md).
