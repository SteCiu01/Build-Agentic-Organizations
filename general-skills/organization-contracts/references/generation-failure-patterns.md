# Organization contracts: generation failure patterns

## Pitfalls seen in practice

- **Body and metadata disagree.** A lead's text said it could ask the architect; its allowed-destination list did not include the architect. Generate both from the same policy and let the validator recompute routes independently.
- **Restated rules drift.** Two files described the same test scope differently within months. One source, generated copies.
- **Hand edits to generated files** vanish at the next generation and hide in the meantime. The drift check catches them; a provenance record shows which file changed.
- **Managed files overwritten on upgrade.** Decide and document which files the organization owns and overwrites, which it merges, and which belong to the user.
