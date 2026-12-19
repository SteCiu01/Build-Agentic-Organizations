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
3. Run independent work in parallel only when artifact ownership is distinct and shared resources are isolated or their concurrency controls are qualified. Serialize conflicting or unqualified mutable resources, not every terminal.
4. Put results forward as context for the next task, so nobody rediscovers established facts.

Shared resources are the usual trap. Two agents may edit different files and still collide on one terminal, one working directory, one live connection or one build cache. See [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).

## Budgets

Set delegation depth, parallel children and retries in an explicit policy. Typical starting ceilings: depth 3, parallel children 3, one retry for a harmless read or proven nonexecution, and at most one recovery request for a missing result. A dropped stream does not authorize another write. Keep task, communication and operation effect separate; reconcile an `OUTCOME UNKNOWN` before any mutation retry under the original valid authority. For policy design use [budget defaults and limits](references/routing-budgets-and-pitfalls.md#budgets).

## Pitfalls seen in practice

Inspect a failed order before one corrective dispatch; the coordinator never fills the gap. Recover the result or resume only unfinished work; hold the operation while its effect is unknown. Avoid lateral loops and serialize use of a genuinely shared stateful shell, while allowing qualified isolated processes to overlap. When diagnosing route failures, read [routing failure patterns](references/routing-budgets-and-pitfalls.md#pitfalls-seen-in-practice).

## Acceptance checks

Run one request per route and confirm the path taken. Then test: an escalation that keeps finished work, a dependency released only after acceptance, a specialist asked to dispatch, a prohibited route, a child that returns nothing after a write, and an isolated parallel group versus a conflicting shared resource.

## Sources

- Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents): routing, parallelization and orchestrator-worker patterns.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): scale effort to the complexity of the request.
- OpenAI, [Multi-agent](https://developers.openai.com/api/docs/guides/agents-api/multi-agent): independent bounded tasks and shared-file conflicts.
