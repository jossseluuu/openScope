# 0001. Documentation as code

- **Status:** accepted (2026-11-20)

## Context

Documentation was scattered across `documentation/` (a mix of inherited English and new Spanish), with no index
or website. The user asked for a Wiki and a centralised documentation system.

## Decision

`docs/` is the **single source**. MkDocs Material publishes it to GitHub Pages (`/openScope/docs/`) and
`wiki-sync.yml` copies it to the GitHub Wiki on every push to `main`. The Wiki is not edited by hand. Pages that
depend on the code (specification sheet, bot command matrix) are generated and CI checks that
they are up to date.

## Alternatives

- Wiki only: it is not reviewed in PRs nor versioned with the code.
- Markdown in the repository only: no search or navigation.
- Wiki and `docs/` edited separately: they diverge quickly.

## Consequences

- All documentation goes through PR and CI (`mkdocs build --strict`, Mermaid, generators).
- The airport guides were moved to `docs/aeropuertos/guias/`; the build reads them from there (`tools/options.js`).
- Inherited English content is translated only when it is modified.
