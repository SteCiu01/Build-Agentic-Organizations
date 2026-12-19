# Shared workspace hygiene: workspace layouts and pitfalls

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

## Pitfalls seen in practice

- **A root scripts folder as a dumping ground.** One-off generators, compiled helpers and empty logs mixed with the managed scripts until nobody knew which were safe to delete.
- **Chat as the only state.** Without task folders or session ids, a second conversation could not tell what the first had done.
- **A dispatched agent used the terminal against the rule.** Only the working directory changed, but nobody could say who did it. Fewer terminal holders, and a boundary check on writes afterwards.
- **Windows path limits** broke file operations in deeply nested task folders. Keep names short.
