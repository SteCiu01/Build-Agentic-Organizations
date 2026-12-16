---
name: shared-workspace-hygiene
description: Keep many agents from tripping over each other in one workspace - task folders for working files, rules for a shared terminal, concurrent sessions, cleanup with preview and quarantine, and no credentials in scratch files. Use when working files pile up, when parallel agents corrupt each other's shell state, or before allowing more than one session in a workspace.
---

# Shared workspace hygiene

Agents may have separate contexts, but they usually share one working folder, one terminal and one set of live connections. Most collisions in a multi-agent run happen there, not in the reasoning.

## Task folders

Working files belong in one place per task, never in the workspace root, a deliverable folder or a repository.

- A helper creates the folder: `<agent-files>/<project>/tasks/<date>-<topic>-<id>/` with a marker file recording id, status and owner.
- The coordinator creates it, names it in every work order and closes it at the end.
- Closing records what was kept and why, and what was removed.
- Agent working folders are excluded from version control and never hold deliverables.

File names inside are unique by construction: `<agent>-<purpose>-<timestamp>.<ext>`. Unique names also defeat stale reads from a cached file viewer.

Each work result has a `housekeeping` line: temporary files removed, evidence kept and where, not cleaned and why.

## The shared terminal

Treat the shell as a single-user resource.

- **One simple command per call**, run synchronously.
- **Never while another agent may be using it.** In a parallel group, at most one child needs the terminal.
- **Multi-statement work goes into a script** in the task folder, run by path with output redirected to a file beside it. Long one-liners are where variables get mangled and the shell is left waiting on an unclosed block.
- **Do not rely on the current directory.** Another agent may have changed it. Use absolute paths, or a script that resolves its own location.
- **No output is not proof of a hang.** Re-run once in a form that forces output before concluding anything.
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

Working files accumulate fast. One workspace reached thousands of files before anyone looked.

- **Preview first.** List what would be removed, with counts and sizes.
- **Quarantine, then purge.** Move to a holding area with a retention period; delete later. Restoring from quarantine is one command.
- **Classify.** Disposable, evidence to keep, and ambiguous. Ambiguous items need a human decision, and the approval names the counts it covers.
- **Separate roles.** One role previews, another executes.
- **Never delete what you do not own**: user files, unsaved work, another session's open task folder.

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

- After a task, the workspace root and deliverable folders contain no new working files.
- Two parallel children: at most one used the terminal, and neither depended on the current directory.
- A cleanup preview matches what the execute step later removes.
- A search of the task folder for credential patterns finds nothing.

## Sources

- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): separate contexts do not guarantee separate files.
- Microsoft, [Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses): a worktree is a code-isolation boundary, not a security boundary.
