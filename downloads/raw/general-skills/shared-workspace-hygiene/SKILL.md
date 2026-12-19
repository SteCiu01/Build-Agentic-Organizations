---
name: shared-workspace-hygiene
description: Design an agent working-files home and keep shared workspaces clean - task folders, individual closeout, durable evidence, isolated test resources, concurrent sessions and approval-gated housekeeping. Use when building an organization, assigning work, closing a task, reviewing old files or qualifying workspace hygiene.
---

# Shared workspace hygiene

Agents may have separate contexts, but they usually share one working folder, one terminal and one set of live connections. Most collisions in a multi-agent run happen there, not in the reasoning.

## Design the working-files home

Decide where every class of agent-created file belongs before generating the agents. Put the resolved working-files root, helper, ownership, retention and deletion authority in the organization's configuration and embed the binding rules in its contract. Two useful layouts are:

| Layout | When to use it | Example (illustrative) |
| --- | --- | --- |
| Workspace-local | The work is bound to one workspace and its local files should travel together | `<workspace>/.agent-work/` or a dedicated `Team of Agents Local Files/` directory, excluded from version control |
| External local | Several projects share an organization, or the workspace is versioned, synchronized or read-only | `<user-local-data>/<organization>/agent-work/`, e.g. a dedicated folder under the user's local profile rather than a hard-coded machine path |

Resolve the path on the current machine. Keep working files off synchronized folders where possible, and never write them to the workspace root, product directories, unrelated repositories or a user's arbitrary folder. A workspace-local home is an explicit exception to the repository-tree rule: it is ignored, confined and not a deliverable location. Validate the root and ignore rules before starting. Ignore rules are not security controls.

A small organization can use one root, with short, unique task paths. Larger ones can use a project-based structure:

```text
<agent-files>/
  <project>/
    tasks/<date>-<topic>-<session-task-id>/
      .task.json                   # owner, session, task, status, timestamps
      <agent-or-order-id>/scratch/ # one writer; disposable probes and logs
      evidence/                    # retained, uniquely named handoff evidence
    scripts/                       # reviewed reusable utilities, not scratch
    reports/                       # durable findings and accepted reports
    _archive/                      # retained closed-task records, where needed
  _shared-tools/                   # maintained shared utilities
  _housekeeping/                   # previews, quarantine, execution receipts
```

This is a pattern, not a required directory name or an installed tool. Product deliverables belong with their artifact owner, not in this tree. Durable QA and security evidence may instead live in a separate, access-controlled local report store, with a pointer in the task ledger. Keep secrets out of all of these paths.

## Task folders and closeout

1. The selected root or accountable coordinator arranges a unique, marked task folder before any working files are needed, using an approved path-confined helper if it cannot write directly. It passes the resolved path in every work order. A read-only answer that creates no state needs no task folder.
2. Each agent writes only its explicitly assigned scratch paths. Use unique names such as `<agent>-<purpose>-<timestamp>.<ext>`; never overwrite another order's evidence. Parallel children get separate scratch paths. Record owned test processes, ports, temporary copies and state as they are created.
3. Before **every** work result (including partial, failed or blocked work), stop only resources that this agent started and whose identity it can verify, remove only named disposable files for which deletion was already authorized, and keep the draft, logs, test evidence, decisions and state needed to resume, review or audit. If a necessary operation is not authorized or cannot be verified, leave it confined and report the exact remainder. Do not turn a task cleanup rule into blanket permission to delete.
4. Return a `housekeeping` line in the [work result](../inter-agent-communication/SKILL.md): removed/closed resources, retained evidence and path, and outstanding cleanup or reason for retention. `none` is valid only when there was nothing to clean or retain.
5. The coordinator reconciles every work result, verifies that evidence remains accessible, records pending work and closes the marked task only when no active child or resume dependency remains. Closeout is not a request to erase the task tree. A blocked or interrupted task stays open or is explicitly suspended; it is not eligible for age-based cleanup.

A test run is another task resource. Use an isolated, uniquely marked lab or checkout with synthetic fixtures for destructive tests, capture the result before teardown, stop only the lab's own verified process, and scope removal to that lab and its machine-local state. Compare the candidate/workspace with its pre-test snapshot to detect accidental changes. An approved teardown of the exact lab is not permission to remove anything outside it.

The coordinator owns closeout, not unrestricted filesystem access. Assign a maintenance owner for old files and shared utilities; a small organization can use an existing role or its human owner. It does not need a new agent for every cleanup. Do not broaden a coordinator's, specialist's or reviewer's grants merely to make housekeeping convenient.

## The shared terminal

Treat the shell as a single-user resource.

- **One simple command per call**, run synchronously.
- **Never while another agent may be using it.** In a parallel group, at most one child needs the terminal.
- **Multi-statement work goes into a script** in the task folder, run by path with output redirected to a file beside it. Long one-liners are where variables get mangled and the shell is left waiting on an unclosed block.
- **Do not rely on the current directory.** Another agent may have changed it. Use absolute paths, or a script that resolves its own location.
- **No output is not proof of a hang.** Check the process, its exit status and the target without changing it. Repeat a harmless read if needed. If a write may have run, reconcile it before any retry.
- **Use the recorded path of a tool**, not whatever is first on `PATH`.
- **Do not kill processes** you did not start. Stop and report.

Know your shell's quirks and write them into one skill instead of rediscovering them: chaining operators that an older shell lacks, success messages printed on the error stream, how the shell flattens a single-element array, path-length limits.

## Live connections

A connection opened in one agent's turn may be visible to all of them.

- Only the root opens and closes connections, because it is the one agent certain to be able to answer a sign-in.
- Every call names the connection it uses. A call without a name may reach whichever connection was used last.
- Close by name. An unnamed disconnect can close everyone's.
- A connection holds a snapshot. Validate a written state only on a connection opened after the last write.

## Concurrent sessions

Two conversations in the same workspace will meet eventually.

- Each session picks an id at start and uses it for its status file and task folders.
- "Latest" files (the last status, the last result) describe whichever session wrote last. Read your own.
- One writer per artifact holds across sessions as well as within one.
- Suites that share a temporary folder do not run at the same time.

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
- **Bind approval to the plan.** The root obtains the human's authorization for the exact target and plan; separate approval is needed for ambiguous items and secret-flagged files. A qualified helper must not trust a mutable plan or an agent's assertion as proof of approval. Treat the approval as separate from service/runtime permissions; see [governance and authorization](../governance-and-authorization/SKILL.md).
- **Recheck at execution.** Reject stale or altered plans, unsafe paths (including traversal, links and junctions), new activity, changed files, collisions and protected content. Skip or stop with reasons rather than widen the scope. Move only the unchanged approved candidates to a plan-specific quarantine, preserving relative paths and recording what moved. A repeat is idempotent and reports already moved items.
- **Restore before purge.** Restore without overwriting existing files, including on partial recovery; keep a journal. Permanently purge only the identified quarantine contents after the agreed retention and a distinct, explicit approval. Do not schedule automatic purge or silently delete on expiry.
- **Separate decisions from effects.** Have a distinct preview/review and executor where the risk warrants it; for a small organization the human reviews and authorizes the helper. Never delete what you do not own. Keep the receipt and remaining exceptions.

A useful acceptance fixture includes approved closed scratch, fresh scratch, open or unknown tasks, evidence, backups, tracked and user-owned files, a link escaping the root, and a file changed after preview. Run the helper against a disposable copy, not real user files.

## Version control

- Machine-specific state (tool inventory, environment maps, local overrides, logs) is ignored by the repository.
- Vendor clones and nested business repositories stay independent and ignored by the outer one.
- Stage and commit by explicit path. A broad add sweeps in working files.
- Do not use history-rewriting or state-discarding commands for undo. They destroy the owner's unrelated work. Use scoped checkpoints with preview and consent.
- Keep clones on local disk. A clone inside a synchronized folder corrupts.

## Credentials

- Never write a token, password or key to a file, a log or the terminal.
- A file excluded from version control is not protected. It is still on disk and travels with copies.
- A suspected exposure is reported by path and kind, so the credential is rotated.

## Pitfalls seen in practice

- **A root scripts folder as a dumping ground.** One-off generators, compiled helpers and empty logs mixed with the managed scripts until nobody knew which were safe to delete.
- **Chat as the only state.** Without task folders or session ids, a second conversation could not tell what the first had done.
- **A dispatched agent used the terminal against the rule.** Only the working directory changed, but nobody could say who did it. Fewer terminal holders, and a boundary check on writes afterwards.
- **Windows path limits** broke file operations in deeply nested task folders. Keep names short.

## Acceptance checks

- After a task, no new working files exist outside the configured working-files home or the approved durable evidence store.
- Two parallel children: at most one used the terminal, and neither depended on the current directory.
- The configured root is resolved on the target machine; ignored workspace-local and external layouts both avoid writing scratch into deliverable or tracked paths.
- A successful, failed and interrupted work order each report closeout; the last two preserve required resume state. A closed task retains only intentional files and recorded outstanding actions.
- The isolated test lab is torn down only within its verified boundary with the required authorization; the candidate is unchanged and evidence remains accessible.
- Preview changes no candidate. Unapproved, stale or tampered plans and changed files are refused or skipped; protected files, links and active tasks remain untouched.
- Quarantine is reversible, repeat execution makes no extra changes, restore never overwrites, and purge requires a separate approval.
- Missing ownership or version-control state fails closed; secret reports contain no secret value.
- A search of the task folder for credential patterns finds nothing.

## Sources

- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): separate contexts do not guarantee separate files.
- Microsoft, [Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses): a worktree is a code-isolation boundary, not a security boundary.
