# Example work order and result

A hypothetical catalog service needs a new response field. The protocol is a design template, not a native provider message schema.

## WORK ORDER

```yaml
task_id: EX-001
objective: Add availability to the catalog API response.
owner: api-worker
artifacts: [src/api/catalog.ts, tests/api/catalog.test.ts]
allowed_actions: [read, edit-owned-files, run-local-tests]
environment: disposable-local
inputs: [schema/catalog.json]
dependencies: []
approval: none-required-for-scoped-local-edits
acceptance:
  - Existing response fields remain unchanged.
  - Missing availability is represented consistently.
  - Local API tests pass.
assurance: targeted-review
stop_conditions:
  - Schema changes required outside assigned ownership.
  - Live access or deployment required.
```

## WORK RESULT

```yaml
task_id: EX-001
status: PARTIAL
changes: [src/api/catalog.ts]
validation: static inspection only
unmet_criteria: [local API tests not run]
dependencies:
  - Schema owner must confirm the new field contract.
approval_requests: []
next_action: ask coordinator to route the schema question
```

These are fictional example messages, not evidence that any work or tests occurred. The coordinator retains the completed API work, assigns the unresolved schema question to its owner, and holds final acceptance until the dependency is satisfied.
