# Work order and result — catalog availability

The [product catalog case study](README.md) uses this protocol to coordinate the API and schema specialists when adding an availability field. The payloads show the intended interaction; they are not native provider message schemas.

## WORK ORDER

The coordinator has accepted a schema contract from the schema owner and the engineering lead assigns the dependent API task.

```yaml
task_id: CAT-02
objective: Expose availability in the catalog API response.
owner: api-worker
artifacts: [src/api/catalog.ts, tests/api/catalog.test.ts]
allowed_actions: [read, edit-owned-files, run-local-tests]
environment: disposable-local
inputs:
  - schema/catalog.json
  - CAT-01 accepted schema contract
dependencies: [CAT-01]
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

During implementation, the API owner notices that the schema does not define the behavior for an unavailable item and returns a partial result rather than guessing.

```yaml
task_id: CAT-02
status: PARTIAL
changes: [src/api/catalog.ts]
validation: static inspection only
unmet_criteria:
  - Availability fallback behavior unresolved
  - Local API tests not run
dependencies:
  - Schema owner must clarify fallback behavior.
approval_requests: []
next_action: ask lead to reopen only the affected schema decision
```

## Coordinator response

Preserve the API draft, reopen the unresolved schema decision with the schema specialist, and hold the documentation update that depends on the final API contract. Once the revised schema is accepted, return the precise outstanding scope to the API owner. Independent work may continue. Do not mark the feature complete until every required acceptance check has passed.

The messages describe a worked design scenario; no runtime test result is implied.
