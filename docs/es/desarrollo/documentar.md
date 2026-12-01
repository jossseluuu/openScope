# Cómo documentar

La documentación es código: vive en `docs/`, se revisa en los pull requests y CI la comprueba.

La documentación existe en dos idiomas con el mismo árbol: `docs/en/` (inglés, el predeterminado) y
`docs/es/` (español). Una página debe estar en la misma ruta relativa en ambos.

## Dónde va cada cosa

| Carpeta | Contenido |
|---|---|
| `docs/en/guia-jugador/`, `docs/es/guia-jugador/` | Cómo jugar: comandos, puntuación, emergencias, voz y copiloto |
| `docs/en/aeropuertos/`, `docs/es/aeropuertos/` | Formato de aeropuerto, validador, guías por aeropuerto (`guias/`, que la build mete en la app) |
| `docs/en/motor/`, `docs/es/motor/` | Arquitectura y funcionamiento interno del simulador |
| `docs/en/especificacion/`, `docs/es/especificacion/` | Hoja de especificaciones: **se genera** desde `reglas.yaml` |
| `docs/en/bots/`, `docs/es/bots/` | Bots A, B y C, razonamiento, matriz de comandos (**generada**), entrenamiento |
| `docs/en/desarrollo/`, `docs/es/desarrollo/` | Testing, CI/CD, procesos, flujo de git |
| `docs/en/adr/`, `docs/es/adr/` | Registros de decisiones de arquitectura |

## Una sola fuente, tres sitios

```mermaid
flowchart LR
    D["docs/en y docs/es (Markdown)<br/>fuente única"] --> G["GitHub<br/>se lee en el repositorio"]
    D --> M["MkDocs Material<br/>jossseluuu.github.io/openScope/docs/"]
    D --> W["Wiki de GitHub<br/>generada por wiki-sync.yml"]
```

- **La Wiki no se edita a mano.** `wiki-sync.yml` la regenera desde `docs/` en cada push a `main` que toque
  `docs/` o `mkdocs.yml`; cualquier cambio hecho en la Wiki se pierde.
- **Primera vez:** GitHub no crea el repositorio de la Wiki hasta que alguien guarda su primera página
  (pestaña Wiki → *Create the first page* → *Save*). Mientras no exista, `wiki-sync.yml` termina en verde
  con un aviso; después se relanza a mano (Actions → wiki-sync → *Run workflow*).
- Las páginas generadas (`especificacion/*.md`, `bots/matriz-comandos.md`, `bots/parametros.md`) llevan un
  comentario al principio y se generan en los dos idiomas (`docs/en/` y `docs/es/`). Se cambian editando su
  fuente y ejecutando el generador.

## Previsualizar

```sh
python -m venv .venv-docs
.venv-docs/Scripts/python -m pip install -r docs/requirements.txt   # Windows
.venv-docs/Scripts/python -m mkdocs serve                             # http://127.0.0.1:8000
```

## Generadores

```sh
npm run docs:generate   # hoja de especificaciones, matriz de comandos y parámetros de los bots
npm run docs:check      # falla si alguna página generada no está al día (lo ejecuta CI)
```

## Estilo

- Frases cortas, términos aeronáuticos habituales (los nombres de comandos, archivos y clases, en su forma
  original). Cada página se escribe en inglés (`docs/en/`) y en español (`docs/es/`).
- Una página por tema; enlaces relativos entre páginas (`../motor/bucle.md`).
- Diagramas en Mermaid (ver [diagramas](diagramas.md)).
- Si la página explica una regla con valor, enlaza su identificador de la
  [hoja de especificaciones](../especificacion/index.md) en lugar de repetir el número.
- Al terminar una funcionalidad: su página, su diagrama si cambia la arquitectura y la entrada en
  `CHANGELOG.md`.
