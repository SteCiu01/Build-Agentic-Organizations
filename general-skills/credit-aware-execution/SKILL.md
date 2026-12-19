---
name: credit-aware-execution
description: Keep an agent organization affordable by measuring cost per accepted result and removing the usual waste - unnecessary dispatches, duplicated reading, repeated discovery, unbounded retries and oversized always-on context. Use when a multi-agent run costs more than expected, when comparing a delegated route with a direct one, or before publishing any efficiency claim.
---

# Credit-aware execution

Multi-agent work adds separate model requests and context for each dispatched agent. It may still reduce the total cost through better routing, parallel work or less rework. Measure the cost of the full accepted result rather than assuming it is higher or lower.

## The measure

Optimize **cost per accepted result**: the total attributable cost of all attempts in a defined comparable population divided by the number independently accepted. Include coordinator calls, children (without double counting), retries, validation, review and rework. If cost attribution or the denominator is incomplete, report unavailable; a zero accepted count does not yield a finite cost per accepted result.

The cheapest first response is not the cheapest result. A route that skips a required review looks efficient until the rework arrives.

Report tokens, provider credits and money separately. A proxy is not a bill. Measure latency on its own: more parallel agents can shorten the wait while raising the cost.

## Where the waste is

Choose the smallest authorized route. Pass established facts to children, read references once per relevant revision, keep always-on text to binding rules, choose model class explicitly, run objective checks deterministically and probe integrations on first use. Reuse objective evidence only while artifact, inputs, dependencies, environment and covered behavior remain equivalent. Add QA by risk. Use bounded orders and classify failures before retries. When analyzing cost, read [the waste inventory](references/efficiency-checklists.md#where-the-waste-is).

## Budgets

State them in the policy: maximum delegation depth, maximum parallel children, retries per step, and where the harness supports it, a cap on turns or spend per task. Distinguish a budget you can only observe from one the runtime enforces.

Give the coordinator explicit effort rules, because agents judge effort poorly. For example: a factual question is answered directly; a one-owner change is one dispatch; a cross-domain feature is a plan plus one dispatch per owner plus one review.

## Failure classification

Before any retry, name the cause:

| Cause | Retry? |
| --- | --- |
| Transient transport error | One bounded retry for a harmless read or proven nonexecution. After a submitted write, reconcile its outcome before deciding. |
| Missing input | No. Ask for it. |
| Missing capability or permission | No. Report it. |
| Wrong approach | Not the same way. Change the premise or escalate. |
| Environment (tool absent, network block) | Only use a documented, independently authorized fallback if no effect was submitted; otherwise reconcile the original operation. |

An identical retry of a deterministic failure buys the same failure twice.

## Comparing routes fairly

1. Use the same input, the same starting state and the same acceptance checks.
2. Compare only routes that respect the same ownership and security rules. A route that bypasses ownership is not a cheaper version of one that does not.
3. Define the question, protocol, oracle, methods, repeat count, stop rule and metrics before testing. Record requested/effective models, context and tool calls only where measurable; distinguish end-to-end wall time from active reasoning time.
4. Use matched fresh runs and vary order where feasible; report sample size, dispersion, limits and possible cache/order effects.
5. Count every attempt, failure, rejection, rework and accepted outcome in the declared denominator. If a route cannot be compared fairly, label the protocol unexecuted or exploratory rather than manufacturing a result.

Do not publish a general saving from one pair of runs. See the [evidence register and limits](../../evidence/REGISTER.md) for the distinction between historical, synthetic and independently reproduced observations.

## Pitfalls seen in practice

Check for unnecessary routing hops, inherited expensive models, unwarranted regression repeats and excessive tool lists. When diagnosing cost or tool limit problems, read [observed cost pitfalls](references/efficiency-checklists.md#pitfalls-seen-in-practice).

## Acceptance checks

- A cost figure states what it includes, the number of runs and the acceptance criteria used.
- The cheaper route meets identical acceptance and security requirements.
- For a sample task, you can list every dispatch and say why it was needed.

## Sources

- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): token use of multi-agent systems and scaling effort to the task.
- OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist): evaluating cost and latency before deployment.
- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): a smaller main context does not mean lower total usage.
