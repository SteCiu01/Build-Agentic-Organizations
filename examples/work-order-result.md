# Work order and result — workspace invitations

The [Web App Studio case study](README.md) uses this protocol to coordinate the frontend and backend engineers. The payloads show the intended interaction; they are not native provider message schemas.

## WORK ORDER

The delivery lead has accepted the backend contract and assigns the dependent frontend task.

```yaml
task_id: WEB-02
objective: Implement the workspace invitation dialog and result states.
owner: frontend-engineer
artifacts: [apps/web/invitations.tsx, tests/web/invitations.test.ts]
allowed_actions: [read, edit-owned-files, run-local-tests]
environment: disposable-local
inputs:
  - API contract for POST /workspace/invitations
  - WEB-01 accepted backend decision
dependencies: [WEB-01]
approval: none-required-for-scoped-local-edits
acceptance:
  - The dialog validates email input before submission.
  - Success and failure states match the API contract.
  - Browser-side tests pass.
assurance: targeted-review
stop_conditions:
  - Backend behavior required outside the agreed contract.
  - Live access or deployment required.
```

## WORK RESULT

During implementation, the frontend engineer discovers that the API contract does not define the response when an invitation is already pending and returns a partial result instead of guessing.

```yaml
task_id: WEB-02
status: PARTIAL
changes: [apps/web/invitations.tsx]
validation: static inspection only
unmet_criteria:
  - Duplicate invitation response behavior unresolved
  - Browser-side tests not run
dependencies:
  - Backend owner must clarify duplicate invitation handling.
approval_requests: []
next_action: ask the delivery lead to reopen only the affected backend decision
```

## Coordinator response

Preserve the frontend draft, reopen the unresolved contract detail with the backend engineer and hold the UX/content update that depends on the final interface. Once the revised backend contract is accepted, return the precise outstanding scope to the frontend engineer. Independent authorized work may continue. Do not mark the feature complete until every required acceptance check has passed.

The messages describe a worked design scenario; no runtime test result is implied.
