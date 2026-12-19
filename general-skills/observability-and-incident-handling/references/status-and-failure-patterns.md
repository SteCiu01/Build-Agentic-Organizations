# Observability and incident handling: status and failure patterns

## The session status block

One script, one call, at the start of a session. It prints a compact block and writes the same block to a file of its own for that session.

- Resolve the workspace from the script's own location, not from the terminal's current folder.
- Start the block with the time it was generated. Before reusing a block read from a file, compare that time with now. An old block describes an old state.
- Give each session an id and its own status file, so two conversations in the same workspace do not overwrite each other.
- Report graded states (installed, configured, callable), not "available".
- Never block the human behind it. If the script fails, say so and carry on with the cheapest fallback check.

## Evidence interpretation

A task record and an operation receipt serve different purposes. Record which session, candidate, target and operation produced each event; verify compatibility of the collector with the relevant event schema. A message being delivered is not proof of a mutation. Reconcile against a supported read of the intended target and record partial or unknown effects separately. If attribution is ambiguous, preserve evidence and mark the effect OUTCOME UNKNOWN until it can be established. A collector failure must not be reclassified as a product defect without product evidence.

## Pitfalls seen in practice

- **Evidence kept inside the repository.** A reports folder excluded from version control still traveled with every copy of the checkout. Keep sensitive evidence in a per-user store outside it, with the path resolved by a tool.
- **Status described from memory.** A coordinator relayed a status block from an earlier turn as current. The generated-at stamp and the staleness check fixed it.
- **The working directory changed under an agent.** Several agents shared one terminal; one changed folder and the next ran in the wrong place. See [shared-workspace-hygiene](../../shared-workspace-hygiene/SKILL.md).
- **Disclosing late.** A skipped re-check was disclosed before approval and recorded as a residual. That is the right behavior; hiding it would have been the incident.
