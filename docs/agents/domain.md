# Domain Docs

How engineering skills should consume this repo's domain documentation.

## Before exploring, read these

- `GLOSSARY.md` at the repo root, or `GLOSSARY-MAP.md` if present (read the relevant context glossaries it points to).
- `docs/adr/` for decisions relevant to the area. In multi-context repos, also check `src/<context>/docs/adr/`.

If these files do not exist, proceed silently. The domain-modeling skill creates them when terms or decisions are resolved.

## File structure

This is a single-context repo:

- `GLOSSARY.md` at the root
- `docs/adr/` for architecture decision records
- `src/` for application code

## Use the glossary's vocabulary

Use domain terms as defined in `GLOSSARY.md`. If a needed concept is missing, reconsider whether it is project terminology or note the gap for domain modeling.

## Flag ADR conflicts

If an output contradicts an existing ADR, surface the conflict explicitly rather than silently overriding it.
