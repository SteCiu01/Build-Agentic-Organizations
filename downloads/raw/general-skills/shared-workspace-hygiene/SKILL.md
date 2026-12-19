---
name: shared-workspace-hygiene
description: Design an agent working-files home and keep shared workspaces clean - task folders, individual closeout, durable evidence, isolated test resources, concurrent sessions and approval-gated housekeeping. Use when building an organization, assigning work, closing a task, reviewing old files or qualifying workspace hygiene.
---

# Shared workspace hygiene

Separate agent contexts do not imply isolated resources. Depending on the harness, agents may share working directories, shells, mutable caches, ports, connections or services. Map the actual resources before permitting parallel work.

## Design the working-files home

Resolve the working-files root on the current machine, and embed the root, helper, ownership, retention and deletion authority in the contract. Use an ignored, confined workspace-local root only when appropriate; otherwise prefer a per-user external local root, especially for versioned or synchronized workspaces. Never use product paths, workspace roots, unrelated repositories or arbitrary user folders, and validate the root and ignore rules before starting. Ignore rules are not security controls. Product deliverables belong with their owner, and durable evidence may live in a separate access-controlled store with a ledger pointer. Keep secrets out. When designing the tree or assigning storage, use the [layout choices and illustrative structure](references/workspace-layouts-and-pitfalls.md#design-the-working-files-home).

## Task folders and closeout

1. The selected root or accountable coordinator arranges a unique, marked task folder before any working files are needed, using an approved path-confined helper if it cannot write directly. It passes the resolved path in every work order. A read-only answer that creates no state needs no task folder.
2. Each agent writes only its explicitly assigned scratch paths. Use unique names such as `<agent>-<purpose>-<timestamp>.<ext>`; never overwrite another order's evidence. Parallel children get separate scratch paths. Record owned test processes, ports, temporary copies and state as they are created.
3. Before **every** work result (including partial, failed or blocked work), stop only resources that this agent started and whose identity it can verify, remove only named disposable files for which deletion was already authorized, and keep the draft, logs, test evidence, decisions and state needed to resume, review or audit. If a necessary operation is not authorized or cannot be verified, leave it confined and report the exact remainder. Do not turn a task cleanup rule into blanket permission to delete.
4. Return a `housekeeping` line in the [work result](../inter-agent-communication/SKILL.md): removed/closed resources, retained evidence and path, and outstanding cleanup or reason for retention. `none` is valid only when there was nothing to clean or retain.
5. The coordinator reconciles every work result, verifies that evidence remains accessible, records pending work and closes the marked task only when no active child or resume dependency remains. Closeout is not a request to erase the task tree. A blocked or interrupted task stays open or is explicitly suspended; it is not eligible for age-based cleanup.

A test run is another task resource. Use an isolated, uniquely marked lab or checkout with synthetic fixtures for destructive tests, capture the result before teardown, stop only the lab's own verified process, and scope removal to that lab and its machine-local state. Compare the candidate/workspace with its pre-test snapshot to detect accidental changes. An approved teardown of the exact lab is not permission to remove anything outside it.

The coordinator owns closeout, not unrestricted filesystem access. Assign a maintenance owner for old files and shared utilities; a small organization can use an existing role or its human owner. It does not need a new agent for every cleanup. Do not broaden a coordinator's, specialist's or reviewer's grants merely to make housekeeping convenient.

## The shared terminal

Treat a genuinely shared, stateful shell as a single-user resource. For separate processes or shells, establish independent working directories and resource ownership before allowing concurrent use.

- **One simple command per call**, run synchronously.
- **One holder per shared shell.** Isolated shells or processes may run in parallel when their artifacts and dependencies cannot collide, or when their concurrency controls have been qualified.
- **Multi-statement work goes into a script** in the task folder, run by path with output redirected to a file beside it. Long one-liners are where variables get mangled and the shell is left waiting on an unclosed block.
- **Do not rely on an inherited current directory.** In a shared shell another agent may have changed it. Use absolute paths, or a script that resolves its own location.
- **No output is not proof of a hang.** Check the process, its exit status and the target without changing it. Repeat a harmless read if needed. If a write may have run, reconcile it before any retry.
- **Use the recorded path of a tool**, not whatever is first on `PATH`.
- **Do not kill processes** you did not start. Stop and report.

Know your shell's quirks and write them into one skill instead of rediscovering them: chaining operators that an older shell lacks, success messages printed on the error stream, how the shell flattens a single-element array, path-length limits.

## Shared resource decisions

- One writer per artifact; separate scratch directories and independent process identities. A shared mutable build cache or temporary directory needs isolation, a qualified lock or serialization.
- Qualify port allocation, shared configuration, quotas and process contention. Do not equate separate processes with separate permissions.
- For a shared database or external service, use the actual authorization, transaction and concurrency guarantees; qualify conflicting updates and readback freshness. If these guarantees are unknown, hold conflicting operations or serialize access.

See [resource decision examples](references/workspace-layouts-and-pitfalls.md#resource-decisions-illustrative).

## Live connections

A connection opened in one agent's turn may be visible to all of them.

- Assign each connection an explicit lifecycle owner. Where only the root can answer sign-in or consent, it owns that step. Keep authentication and permissions within existing authorization.
- Every call names the connection it uses. A call without a name may reach whichever connection was used last.
- Close by name. An unnamed disconnect can close everyone's.
- A connection may cache or hold a snapshot. Establish its actual visibility and consistency semantics; verify written state with an authoritative fresh read or a qualified refresh/reconnect when necessary.

## Concurrent sessions

Two conversations in the same workspace will meet eventually.

- Each session picks an id at start and uses it for its status file and task folders.
- "Latest" files (the last status, the last result) describe whichever session wrote last. Read your own.
- One writer per artifact holds across sessions as well as within one.
- Suites that share a temporary folder do not run at the same time.

## Cleanup

Routine closeout is separate from aged-file maintenance. The maintenance owner proposes a retention policy for human approval. Age is only a candidate filter. Classify closed owned scratch with no evidence dependency as a disposable candidate; ambiguous files default to keep and require a separate exact owner decision; possible secrets are reported by path and kind, never value, with access restricted and rotation and disposition separately addressed. Tracked, user-owned, active, suspended, unknown, retained evidence, backup, archive, shared-tool, linked and unreadable content is protected.

Use a read-only preview within configured roots, with no link traversal and canonical target identity, classification, sizes, timestamps or hashes, policy revision, plan identifier and expiry. The root binds explicit human approval to the exact target and plan, separately from runtime permissions. The qualified helper must not trust a mutable plan or an agent’s assertion as proof of approval. Recheck at execution: refuse stale or altered plans, traversal, links, junctions, new activity, changed files, collisions and protected content. Quarantine only unchanged approved candidates, preserving paths and recording outcomes; repeats are idempotent. Restore without overwriting and keep a journal. Permanently purge only exact identified quarantine content after retention and distinct explicit approval; no automatic purge. Separate review and execution where risk warrants it; never delete what you do not own. Keep the receipt and exceptions. Before proposing, executing or qualifying maintenance, read the [complete cleanup policy and fixture](references/cleanup-policy.md#cleanup).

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

Separate reusable scripts from scratch; retain task and session identifiers; serialize genuinely shared stateful shells and check write boundaries. Keep paths short. For workspace-collision examples, consult [failure patterns](references/workspace-layouts-and-pitfalls.md#pitfalls-seen-in-practice).

## Acceptance checks

- After a task, no new working files exist outside the configured working-files home or the approved durable evidence store.
- Test two parallel children with separate processes and isolated resources; verify no collisions. Separately test shared-shell serialization and protection of a shared mutable artifact, cache or port. Neither depends on an inherited current directory.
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
