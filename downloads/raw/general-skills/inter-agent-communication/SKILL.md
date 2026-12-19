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
changed: <files or objects, or none>
validation: <what was run and the outcome>
evidence: <paths, hashes, command output or ids that prove it>
risks: <or none>
housekeeping: <owned resources closed and authorized scratch removed; evidence/resume paths kept; pending cleanup and reason | none>
request: <exact approval, missing input, capability, escalation target or correct owner>
payload: <a plan or a verdict, verbatim, when the role produces one>
```

By contract, the result block is the child's **final message**, whatever else the harness lets a parent see. A turn that ends without it, or on a statement of intent, counts as `FAILED`.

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
| `FAILED` | Could not complete | Inspect the state, one corrective dispatch, else report the gap |

For individual checks use a second, smaller vocabulary: `PASS`, `FAIL`, `NOT RUN`. A check that could not run is `NOT RUN` with the reason. It is never a pass.

## Payloads travel verbatim

An architect returns a `PLAN`. A reviewer returns a `VERDICT`. Each travels unchanged inside `payload`, and every coordinator on the way up relays it without summarizing. Summaries are where a `REJECT` turns into "minor comments".

```
PLAN
summary: <what changes and why this order>
steps:
  1. route: … | owner: … | artifact: … | change: … | depends on: … | acceptance: … | model class: … | rollback: …
parallel groups: <steps that may run together>
qa: <none | targeted | full> and why
risks: …
decisions for the human: <genuine choices only, each with a recommendation>
```

```
VERDICT: ACCEPT | ACCEPT WITH RISKS | REJECT
checked: <artifact -> checks run -> evidence>
defects: <artifact | defect | severity | owning agent>
environment: <aligned | mismatch>
security: <ok | findings>
remaining approvals: <or none>
```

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

- **Empty returns.** A missing work result is not proof of nonexecution. Check the original order and target, then ask for missing evidence or resume only unfinished work. Do not repeat an unresolved write. Record who produced the evidence.
- **Vague dispatches.** "Look into the invitation flow" produces duplicated or off-target work. An objective, an output format and clear boundaries are the minimum.
- **Blaming others.** After an unexpected change, an agent attributed it to "another process" without evidence. Rule: inspect your own commands first; state a cause only when the evidence shows it; otherwise report it as unexplained.
- **Free-text verdicts.** Fixed first lines (`VERDICT: REJECT`) are easy for a coordinator and for a script to read.

## Acceptance checks

Exercise: a partial result, a missing input, a denied approval, an escalation that keeps finished work, a child that returns nothing, a reviewer rejection relayed through two levels, and a resume after approval that does not repeat work.

See the [worked example](../../case-study/work-order-result.md).

## Sources

- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): each subagent needs an objective, an output format, tool guidance and clear boundaries.
- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): one harness's description of what a subagent receives and returns. Other harnesses differ.
