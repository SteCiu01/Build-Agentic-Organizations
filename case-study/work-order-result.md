# Work order and result: workspace invitations

A worked exchange from the [Web App Studio case study](README.md). The formats come from the [inter-agent-communication](../general-skills/inter-agent-communication/SKILL.md) skill. They are a convention between agents, not a message schema of any provider, and the exchange is illustrative: no run is reported here.

## 1. The lead dispatches the frontend task

The backend contract (WEB-01) has been accepted. The delivery lead assigns the dependent task.

```
WORK ORDER
id: WEB-02
route: TEAM
goal: Implement the workspace invitation dialog and its result states.
artifact: apps/web/invitations.tsx, tests/web/invitations.test.ts; owner: frontend-engineer; accountable: delivery-lead
constraints: no change under apps/server; reuse the existing dialog component
acceptance: email is validated before submission; success and failure states match the API contract; browser tests pass. Return the test command and its output.
approvals granted: none
model class: routine
task folder: .agent-work/invitations/tasks/2026-12-16-invite-a41c
context: scratch is confined to the named order within the task folder; retain evidence. No deletion approval is granted. WEB-01 accepted. API contract at design/invitations-api.md (revision 3). Branch feature/invitations.
```

## 2. The frontend engineer returns a question, not a guess

During implementation it finds that the contract does not define the response when an invitation is already pending.

```
WORK RESULT
id: WEB-02
status: NEEDS INPUT
effects: WEB-02-draft | apps/web/invitations.tsx | CONFIRMED SUCCESS (reported) | draft inspection
changed: apps/web/invitations.tsx (draft: dialog, validation, success and generic failure states)
validation: type check PASS; browser tests NOT RUN (the pending-invitation state is undefined)
evidence: .agent-work/invitations/tasks/2026-12-16-invite-a41c/frontend-typecheck.out.txt
risks: none
housekeeping: draft and type-check evidence kept; no disposable files produced; task remains open for resume
request: design/invitations-api.md does not define the response to POST /workspace/invitations when an invitation for the same email is already pending. Owner: backend-engineer.
```

What makes this a good result: the draft is kept, the check that could not run is `NOT RUN` rather than a pass, and the request names the exact gap and its owner.

## 3. The lead reopens only that decision

The lead does not redo WEB-01 and does not answer the question itself.

```
WORK ORDER
id: WEB-01b
route: TEAM
goal: Define the response when an invitation for the same email is already pending.
artifact: design/invitations-api.md is the architect's. Yours: apps/server/invitations.ts, tests/server/invitations.test.ts; owner: backend-engineer; accountable: delivery-lead
constraints: keep the accepted behavior of WEB-01 unchanged
acceptance: the duplicate case returns a documented status and body; a server test covers it. Return the proposed wording for the API contract in your result.
approvals granted: none
model class: routine
task folder: .agent-work/invitations/tasks/2026-12-16-invite-a41c
context: WEB-01 accepted at commit 7f3a2c1. WEB-02 is waiting on this. WEB-03 is held.
```

The backend engineer returns `DONE` with the test evidence and the wording. Because `design/**` belongs to the architect, the lead sends the wording there for a one-line update of the contract, then resumes the frontend task.

## 4. The frontend task resumes

```
WORK ORDER
id: WEB-02
route: TEAM
goal: Complete the workspace invitation dialog and its result states.
artifact: apps/web/invitations.tsx, tests/web/invitations.test.ts; owner: frontend-engineer; accountable: delivery-lead
constraints: no change under apps/server
acceptance: unchanged from the first order, plus the pending-invitation state
approvals granted: none
model class: routine
task folder: .agent-work/invitations/tasks/2026-12-16-invite-a41c
context: resume WEB-02. Completed: dialog, validation, success and generic failure states (draft in place). Inspect the current state first and do not repeat completed work. New: design/invitations-api.md revision 4 defines a 409 response with code INVITATION_PENDING.
```

```
WORK RESULT
id: WEB-02
status: DONE
effects: WEB-02-completion | apps/web/invitations.tsx and tests/web/invitations.test.ts | CONFIRMED SUCCESS (reported) | candidate diff and browser suite
changed: apps/web/invitations.tsx, tests/web/invitations.test.ts
validation: browser tests PASS (14 of 14), type check PASS
evidence: .agent-work/invitations/tasks/2026-12-16-invite-a41c/frontend-tests.out.txt
risks: none
housekeeping: browser and type-check evidence kept at the named path; owned test process stopped; no disposable files produced
request: none
```

The lead records communication RECEIVED, verifies the evidence against the exact candidate and target, then releases WEB-03. If the result were missing after a mutation might have started, the receiver would separately record communication MISSING and effect OUTCOME UNKNOWN; it would inspect the original operation and target before considering a retry.

## 5. The reviewer's verdict

```
WORK RESULT
id: WEB-04
status: DONE
effects: WEB-04-report | task folder qa-report.md | CONFIRMED SUCCESS (reported) | written review report
changed: task folder qa-report.md (no product mutation)
validation: reviewed WEB-01 to WEB-03 evidence; re-ran server and browser suites on build 1.4.0+9c4e1b7 in a separate checkout; ran the expiry and duplicate-invitation scenarios
evidence: .agent-work/invitations/tasks/2026-12-16-invite-a41c/qa-report.md
risks: invitation emails are not rate-limited
housekeeping: verdict kept at the named path; test process stopped; separate checkout retained pending scoped disposal approval
request: none (maintenance follow-up recorded separately; no release or deletion authorized)
payload:
  VERDICT: ACCEPT WITH RISKS
  checked: apps/server/invitations.ts -> server suite, expiry scenario -> PASS; apps/web/invitations.tsx -> browser suite -> PASS; content/invitations.md -> matches final dialog
  defects: none blocking
  environment: aligned with feature/invitations at 9c4e1b7
  security: token expiry enforced; no rate limit on invitation requests (medium; owner: backend-engineer)
  remaining approvals: deployment
```

The coordinator verifies the reported effect and report identity, records communication RECEIVED, and relays the verdict to the owner unchanged, finding included. "Accept with risks" is not permission to deploy. That decision is the owner's, requested as `REQ-001` for exactly this build in [section 9 of the case study](README.md#9-approval-and-release). Approving it would not close the finding: it stays open with its owner.
