# Shared workspace hygiene: cleanup policy

## Cleanup

Routine closeout prevents new clutter; maintenance deals with existing or aged files. Working files accumulate fast. One workspace reached thousands of files before anyone looked.

Use a deterministic helper for maintenance, preferably with a read-only preview and a distinct authorized execution step. The maintenance owner proposes a retention policy; the human approves it. An age threshold is a candidate filter, never proof that a file is disposable. Four useful classes are:

| Class | Examples | Action |
| --- | --- | --- |
| Disposable candidate | Closed task scratch past the configured retention period, ownership verified, no evidence dependency | Preview, then quarantine only with the exact approval |
| Ambiguous | Untracked legacy files, unknown ownership, uncertain value | Separate owner decision naming the plan, files, count and size; default keep |
| Potential secret | File flagged by a credential pattern | Report path and type, never the value; restrict access, request rotation and separately authorize disposition |
| Protected | Tracked files, user files, open/suspended/unknown task state, evidence under retention, backups, archives, reusable/shared tools, links or unreadable paths | Exclude; never swept by cleanup |

- **Preview first.** Inventory only configured roots; do not follow links or traverse into unrelated repositories. Record canonical paths, identities, classification, sizes, timestamps or hashes, policy revision, plan id and expiry. If tracking or ownership cannot be checked, default to protected. Preview writes only its own report, not the candidates.
- **Bind approval to the plan.** The root obtains the human's authorization for the exact target and plan; separate approval is needed for ambiguous items and secret-flagged files. A qualified helper must not trust a mutable plan or an agent's assertion as proof of approval. Treat the approval as separate from service/runtime permissions; see [governance and authorization](../../governance-and-authorization/SKILL.md).
- **Recheck at execution.** Reject stale or altered plans, unsafe paths (including traversal, links and junctions), new activity, changed files, collisions and protected content. Skip or stop with reasons rather than widen the scope. Move only the unchanged approved candidates to a plan-specific quarantine, preserving relative paths and recording what moved. A repeat is idempotent and reports already moved items.
- **Restore before purge.** Restore without overwriting existing files, including on partial recovery; keep a journal. Permanently purge only the identified quarantine contents after the agreed retention and a distinct, explicit approval. Do not schedule automatic purge or silently delete on expiry.
- **Separate decisions from effects.** Have a distinct preview/review and executor where the risk warrants it; for a small organization the human reviews and authorizes the helper. Never delete what you do not own. Keep the receipt and remaining exceptions.

A useful acceptance fixture includes approved closed scratch, fresh scratch, open or unknown tasks, evidence, backups, tracked and user-owned files, a link escaping the root, and a file changed after preview. Run the helper against a disposable copy, not real user files.
