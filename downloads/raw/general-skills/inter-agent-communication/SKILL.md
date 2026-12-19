---
name: inter-agent-communication
description: Define the messages agents exchange - work order, work result, status vocabulary, plan and verdict payloads, approval requests and resume instructions. Use when agents return prose instead of results, lose scope across handoffs, invent outcomes, or when a coordinator cannot tell done from blocked.
---

# Inter-agent communication

What a dispatched agent starts with varies. Depending on the provider, the harness, the session type and the configuration, a child may begin with a fresh context or inherit part of the conversation, may or may not receive workspace instructions, may or may not be able to ask the human something, and may return one message or a stream its parent can read.

The protocol below is a deliberate design that does not depend on any of that. It assumes the narrowest case: the child has its own definition and the dispatch message, and the parent receives one result. Two fixed blocks make that channel reliable, and they stay correct on a harness that passes more context or allows more interaction. Record what your harness actually does in its harness-specific skills, with the version it was seen on.

## Work order (parent to child)

```
WORK ORDER
id: <short id, unique in the session>
route: DIRECT | FAST PATH | TEAM | CROSS-TEAM | DESIGNED | QA | ESCALATION
goal: <one sentence, the requester's words preserved>
artifact: <exact paths or objects>; owner: <the child>; accountable: <requesting coordinator>
constraints: <style, naming, environment, must-not-touch>
acceptance: <objective criteria and the evidence to return>
approvals granted: <none | exact approval tokens>
model class: <routine | complex | architecture | high-assurance>
task folder: <path for working files, or none>
context: <facts already established: branch, ids, earlier results, evidence>
```

Omit nothing the child needs. Never include a secret. A work order cannot grant a capability or an approval the dispatcher does not hold.

## Work result (child to parent)

```
WORK RESULT
id: <work order id>
status: DONE | DONE WITH RISKS | NEEDS APPROVAL | NEEDS INPUT | NEEDS ARCHITECT | BLOCKED | ESCALATE | OUT OF SCOPE | FAILED
effects: <operation id | exact target | NOT STARTED / CONFIRMED SUCCESS / CONFIRMED FAILURE / OUTCOME UNKNOWN | evidence or unknown; one per operation, or none>
changed: <files or objects, or none>
validation: <what was run and the outcome>
evidence: <paths, hashes, command output or ids that prove it>
risks: <or none>
housekeeping: <owned resources closed and authorized scratch removed; evidence/resume paths kept; pending cleanup and reason | none>
request: <exact approval, missing input, capability, escalation target or correct owner>
payload: <a plan or a verdict, verbatim, when the role produces one>
```

By contract, the result block is the child's **final message**, whatever else the harness lets a parent see. A turn that ends without it, or on a statement of intent, fails result delivery. The parent records `communication: MISSING` (or `INVALID` for a malformed result) and may classify task completion as `FAILED`; neither establishes whether an effect occurred.

## Separate task, delivery and effect states

Task status reports progress against the work order. The receiver records communication as `RECEIVED`, `MISSING` or `INVALID` in the parent ledger; the child cannot certify its own delivery. Record effect state per operation, not per conversational turn:

| Effect | Meaning |
| --- | --- |
| `NOT STARTED` | Evidence establishes that execution did not start |
| `CONFIRMED SUCCESS` | The intended effect is independently verified |
| `CONFIRMED FAILURE` | The operation failed, as evidenced; partial effects may remain |
| `OUTCOME UNKNOWN` | Submission or resulting state is not established |

A received result is still a claim until reconciled. A missing result, timeout or dispatch error defaults to `OUTCOME UNKNOWN` if a mutation might have started. Keep the original operation id, target and authorization; read back authoritative operation and target state before considering a retry. Confirm nonexecution or independently qualify safe idempotent replay of the same operation within still-valid authority. A failure label alone does not permit a retry. Hold dependent mutations until resolved; independent authorized work can continue.

## One status, one reaction

| Status | Meaning | Parent does |
| --- | --- | --- |
| `DONE` | Accepted criteria met, evidence attached | Confirm the evidence exists, consolidate |
| `DONE WITH RISKS` | Complete, with stated residual risk | Same, and surface the risk. A rejecting verdict inside it is **not** acceptance. |
| `NEEDS APPROVAL` | A gated action was not executed | Record it, continue independent work, ask the human once |
| `NEEDS INPUT` | A required input is missing | Same procedure, as a question |
| `NEEDS ARCHITECT` | A design decision blocks the work | Get the decision, then continue |
| `BLOCKED` | A required capability is not held or not available | Report the gap. Never route around it. |
| `ESCALATE` | Harder or riskier than assumed | Keep finished work, dispatch only the remainder |
| `OUT OF SCOPE` | Belongs to another owner | Re-route to the named owner |
| `FAILED` | Could not complete | Reconcile communication and effects; dispatch only confirmed unfinished work within budget, otherwise report the gap |

For individual checks, use the [qualification vocabulary](../organization-validation/SKILL.md): `PASS`, `FAIL`, `UNKNOWN`, `BLOCKED`, `DEFERRED`, `NOT RUN`. Use `UNKNOWN` when execution evidence is insufficient to establish the check outcome; distinguish a known blocker, an explicit deferral and a check not run. None is a pass.

## Payloads travel verbatim

The architect returns a `PLAN` and the reviewer returns a `VERDICT` in the work result payload. They travel unchanged through every coordinator. Never summarize away a rejection. Before producing either payload, use the [exact PLAN and VERDICT formats](references/message-patterns.md#payloads-travel-verbatim).

## Requests go up, answers come down

By contract, a dispatched child does not ask the human, even on a harness where it technically could. It writes the exact need in `request`. Each parent relays `request` upward unchanged. Only the root talks to the human, and it asks once, with everything that is pending. One voice keeps the human from answering the same question from three agents, and it keeps the design working on harnesses where a child cannot be reached at all.

For an approval, the request line carries enough to decide without a follow-up:

```
NEEDS APPROVAL: action=<ACTION> target=<exact id or path> environment=<…> integration=<tool or CLI>
impact=<one line> token=APPROVED:<ACTION>:<target> status=NOT EXECUTED depends=<what waits for it>
```

When the answer arrives, the root re-dispatches **the same agent** with the approval in `approvals granted` and a resume note: what is already complete, and "inspect the current state first; do not repeat completed work".

## Rules for the coordinator

- Pass every relevant result down as `context`. Rediscovery is the most common waste.
- Keep a short ledger in your replies: request, route, agents and models dispatched, artifacts changed, evidence, approvals, open items. Reuse it for follow-ups and never ask for the same approval twice.
- A result is a claim until reconciled with its evidence. Reconcile its housekeeping entry too: protect evidence and active or suspended tasks, record outstanding cleanup, then close the task when safe. See [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).
- Keep reviewer findings somewhere durable. A finding that exists only in a past chat turn cannot be reassessed at the next review.

## Pitfalls seen in practice

For an empty return, reconcile the original order and target before resuming; never repeat an unresolved write. Inspect your own commands before attributing unexpected changes, and report only evidence-based causes. For concrete examples, including fixed verdict lines and sufficiently specific dispatches, see [failure patterns](references/message-patterns.md#pitfalls-seen-in-practice).

## Acceptance checks

Exercise: a partial result, a missing input, a denied approval, an escalation that keeps finished work, a child that returns nothing after a successful mutation, a malformed result, a confirmed failed operation with partial effects, a reviewer rejection relayed through two levels, and a resume after approval that does not repeat work.

See the [worked example](../../case-study/work-order-result.md).

## Sources

- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): each subagent needs an objective, an output format, tool guidance and clear boundaries.
- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): one harness's description of what a subagent receives and returns. Other harnesses differ.
