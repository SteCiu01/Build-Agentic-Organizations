---
name: adaptive-orchestration
description: Choose the smallest route that can complete a request - direct answer, fast path, team, cross-team assistance or designed workflow - and manage dependencies, parallelism, budgets and escalation. Use when defining how a coordinator routes work, when every task goes through every level, or when parallel agents collide.
---

# Adaptive orchestration

The hierarchy tells you who is responsible. It should not force every request through every level. A coordinator that sends a tooltip fix through an architect, a lead and a reviewer has spent four agents on a one-agent task.

## The routes

| Route | Use when | Path |
| --- | --- | --- |
| **Direct** | The request is informational: status, planning, routing, explanation. Nothing changes. | Coordinator answers |
| **Fast path** | All of: task understood, one clear owner, bounded risk, owner holds the capabilities, an objective check exists, no approval or design gate pending | Coordinator to owning specialist |
| **Team** | Several specialists of one domain, dependent artifacts, shared resources | Coordinator to lead to specialists |
| **Cross-team assistance** | A lead needs one bounded deliverable from another team's specialist | Lead to eligible specialist; the asking lead stays accountable |
| **Designed** | High complexity, architectural ambiguity, cross-domain dependencies, shared infrastructure, a high-risk single change | Architect returns a plan; the plan is executed step by step |
| **QA** | Risk, complexity or integration justify independent verification | Added to any route above |

Decide from complexity, risk, ambiguity, dependencies and how objective the acceptance is. **Never from the number of files.** A single artifact can be the riskiest change of the week.

State the chosen route in one line and put it in every work order. Re-evaluate when a result shows more complexity than expected.

## Rules that keep routing honest

- A shorter route skips coordination. It never skips an approval, a required review or a validation.
- Direct is for answers. It is never a way for the coordinator to do work that has another owner. Where the design lets a coordinator implement artifacts it owns itself, that is a fast path with the coordinator as owner, and the same acceptance check applies.
- QA is added by risk. Mandatory for significant security, governance, release and data-integrity risk. Not added to routine changes whose acceptance is objective and already checked by a script.
- Specialists do not dispatch. They return `ESCALATE`, `BLOCKED` or `OUT OF SCOPE` and the dispatcher decides.
- A lead does not dispatch another lead. Cross-domain coordination goes through the coordinator or a designed plan. This rule prevents dispatch loops.
- Cross-team assistance never moves the main work of another domain. If the request is mostly theirs, return it to be re-routed.

Write the routes as data (from, to, conditions) so the generator can derive each role's allowed destinations and the validator can refuse a policy that would let a specialist dispatch.

## Escalation preserves work

When a task turns out harder than the work order assumed, the child finishes what is safely its own, keeps it, and returns the remaining scope with a reason and a recommended role or model class. The parent dispatches only the remainder. Nobody redoes accepted work, and a failed attempt is not required before asking for stronger reasoning.

## Dependencies and parallelism

1. Lay the tasks out as a dependency graph. Each task has one owner and one acceptance check.
2. Release a task only when everything it depends on has an **accepted** result. A dispatch call returning is not completion.
3. Run in parallel only when all of these hold: different artifacts, different writers, no shared resource in contention.
4. Put results forward as context for the next task, so nobody rediscovers established facts.

Shared resources are the usual trap. Two agents may edit different files and still collide on one terminal, one working directory, one live connection or one build cache. See [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).

## Budgets

Set them in the policy, not in prose scattered across roles.

| Budget | Typical starting value | Why |
| --- | --- | --- |
| Delegation depth | 3 | Coordinator, lead, specialist. Deeper chains lose context at every hop. |
| Parallel children | 3 | More raises cost and collision risk faster than it saves time. |
| Retry of a transient read or confirmed nonexecution | 1 | A ceiling, not a requirement; stop if another attempt adds no information. |
| Additional dispatch after a missing result | At most 1 recovery request | Recover the original order's status and evidence first; a dropped stream does not mean the child stopped. |

## Pitfalls seen in practice

- **The coordinator fills the gap itself** when a child fails. Rule: one corrective dispatch after inspecting the state, then report the gap.
- **A retry repeats a write.** If the child's response is lost, check its existing order and target before dispatching more work. Recover the result or resume only unfinished work. If the effect is still unknown, hold the change; a timeout alone never authorizes another write.
- **Lateral loops.** A lead asks the architect, who asks the lead. Rule: the architect answers in place and delegates only when the work order says "run the plan".
- **Mandatory delegation for everything.** An early design required a lead for every change. The fast path removed most of that cost without touching ownership.
- **Parallel agents on a shared shell** interleave commands and corrupt each other's state. At most one child that needs the terminal.

## Acceptance checks

Run one request per route and confirm the path taken. Then test: an escalation that keeps finished work, a dependency released only after acceptance, a specialist asked to dispatch, a prohibited route, and a child that returns nothing.

## Sources

- Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents): routing, parallelization and orchestrator-worker patterns.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): scale effort to the complexity of the request.
- OpenAI, [Multi-agent](https://developers.openai.com/api/docs/guides/agents-api/multi-agent): independent bounded tasks and shared-file conflicts.
