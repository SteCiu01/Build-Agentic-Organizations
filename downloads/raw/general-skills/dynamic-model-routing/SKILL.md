---
name: dynamic-model-routing
description: Choose the model for each piece of work by what the work needs, using capability classes, an explicit choice at delegation, floors that cannot be lowered and verification of the model that actually ran. Use when assigning models to roles, when a coordinator runs on a different model than its workers, or when you cannot tell which model produced a result.
---

# Dynamic model routing

A specialist may need a stronger model than the coordinator that dispatched it. The right model depends on the task in hand, not on the title of the agent.

## Capability classes

Roles and work orders refer to classes. Model identifiers live in **one policy file** and nowhere else, so a catalog change is a one-file edit.

| Class | Use for |
| --- | --- |
| **Routine** | Bounded implementation, localized changes, simple scripts, routine debugging and documentation |
| **Complex** | Multi-component changes, difficult integrations, hard debugging, high-consequence technical documentation |
| **Architecture** | Design trade-offs, cross-domain plans, authoritative architecture and governance documents |
| **High-assurance** | Exceptionally difficult engineering, security analysis, high-risk review |

Each class lists one or more models in order of preference, and optionally a reasoning effort. Each role has a default class in the roster.

Classify documentation by complexity, audience and the consequence of wrong guidance. Do not downgrade it because it is not code.

## Choosing at delegation

1. The dispatcher decides the class **from the work**, not from its own model.
2. It sets the model **explicitly on the dispatch**, taking the first model of that class that is actually available to it.
3. This includes sending routine work *down*: a coordinator running on a premium model dispatches a bounded change to a routine model. Left to defaults, children often inherit the expensive one.
4. It sets reasoning effort only where the class defines one.
5. The class goes into the work order (`model class:`), so the choice is visible in the record.

The model the human picked for the conversation they started is their choice. Agents never change it.

## Floors

- Never substitute a lower class for non-routine work.
- If no model in the required class is available, choose a stronger one only within the allowed model set and budget. Otherwise return `BLOCKED` with the missing capability; do not lower the floor or spend an unapproved allowance.
- No quality, safety or release gate is weakened to get cheaper execution.
- A failed attempt is not required before asking for stronger reasoning. Complexity, ambiguity, risk, new dependencies and failed acceptance are all valid triggers. Escalation keeps completed work and dispatches only the remainder.

## Verify the model that ran

Requested and effective are different facts. Depending on the harness, a requested model can be silently replaced when it is unavailable, capped by a cost rule, or overridden by a session setting.

- Record **intended class**, **requested model** and **effective model** for every non-routine dispatch, bound to the exact dispatch/session identity and candidate.
- Read the effective model from the harness's own record (session log, trace, usage report) where one exists. Never infer it from writing style or token counts.
- If the effective model cannot be observed, write `unknown`. Do not guess.
- A verification that matches more than one dispatch is ambiguous: report effective model as `unknown` and fail the model-evidence gate when it is required. Do not infer the effective model or product failure from ambiguous attribution; qualify the collector against known wrong-session and wrong-candidate cases.
- A no-write planning run can diagnose model routing. It cannot prove which model will perform a later write. If the required class is a precondition for changing a high-risk target, use an enforceable pin or a runtime check tied to that write. If neither exists, hold the write and escalate; a log read afterwards is evidence, not a gate.
- Configured reasoning effort is a request. Few harnesses expose the effective effort.

Routine work need not have a model check on every call unless the budget or policy requires it. A stronger fallback can still exceed the allowed spend.

## Use a script instead of a model

For anything objectively decidable (schema validity, a naming rule, a hash, a test suite) run a deterministic check. It is cheaper, repeatable and does not need a class.

## Pitfalls seen in practice

Classify a failure before upgrading the model; a missing input or wrong tool will not be fixed by stronger reasoning. Keep model ids in one policy, avoid implicit inheritance and record the actual model from the runtime. When diagnosing routing drift, read [examples of model-routing pitfalls](references/routing-pitfalls.md#pitfalls-seen-in-practice).

## Acceptance checks

- The same fixture dispatched as routine, complex and high-assurance records the intended class, requested model and effective model. Verify that each effective model satisfies the required class, allowing shared models and stronger fallbacks.
- A non-routine dispatch with the required class unavailable uses an authorized stronger class within budget or returns `BLOCKED`, never a weaker one.
- A premium-model coordinator sends a routine task to a routine model.
- Comparing models uses matched fixtures, a common rubric and repeated runs, and reports incorrect answers as well as correct ones.

## Sources

- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): set a baseline with the most capable model, then swap in smaller ones where results hold.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): a stronger lead with lighter workers, and model choice as a performance factor.
- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): subagents make their own model requests.
