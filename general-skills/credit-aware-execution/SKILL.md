---
name: credit-aware-execution
description: Keep an agent organization affordable by measuring cost per accepted result and removing the usual waste - unnecessary dispatches, duplicated reading, repeated discovery, unbounded retries and oversized always-on context. Use when a multi-agent run costs more than expected, when comparing a delegated route with a direct one, or before publishing any efficiency claim.
---

# Credit-aware execution

Multi-agent work adds separate model requests and context for each dispatched agent. It may still reduce the total cost through better routing, parallel work or less rework. Measure the cost of the full accepted result rather than assuming it is higher or lower.

## The measure

Optimize **cost per accepted result**: everything spent until the outcome met its acceptance criteria, divided by one. That includes coordinator calls, every child, retries, validation, review and rework.

The cheapest first response is not the cheapest result. A route that skips a required review looks efficient until the rework arrives.

Report tokens, provider credits and money separately. A proxy is not a bill. Measure latency on its own: more parallel agents can shorten the wait while raising the cost.

## Where the waste is

| Waste | Fix |
| --- | --- |
| **A dispatch nobody needed** | Answer informational requests directly. Use the fast path for one-owner work. See [adaptive-orchestration](../adaptive-orchestration/SKILL.md). |
| **Rediscovery** | Pass established facts down in `context`. A child that re-derives the branch, the ids and the file layout pays for them again. |
| **Duplicated reading** | Read each reference once per task. Give roles a short curated knowledge list. |
| **Oversized always-on context** | Every agent pays for the embedded contract on every task. Keep it to binding rules; move procedures into on-demand skills. |
| **Premium models on routine work** | Set the model explicitly at dispatch. See [dynamic-model-routing](../dynamic-model-routing/SKILL.md). |
| **A model call for an objective check** | Use a script. |
| **Repeating a deterministic check** | Reuse evidence only while the artifact, relevant inputs, dependencies, environment and covered behavior remain equivalent. |
| **Startup probing** | One status call at session start. Probe an integration on first use, not in advance. |
| **Retry loops** | Classify the failure first. Retry only when something can reasonably have changed. |
| **Review of trivial work** | Add independent QA by risk, not by habit. |
| **Vague delegation** | A child given "look into X" explores widely. Give an objective, boundaries and an output format. |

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
3. Record model, context size, tool calls, failures and elapsed time.
4. Repeat the run. Report the number of runs and the spread.
5. Count failed attempts in the total.

Do not publish a general saving from one pair of runs.

## Pitfalls seen in practice

- **Delegation required for everything.** A rule that every change go through a lead doubled the cost of small work until a fast path was added.
- **A coordinator on a premium model with default children.** The children inherited it. Nobody noticed until usage was read from the session record.
- **Full regression re-runs.** Reusing an earlier campaign was accepted only with proof that every tested file was byte-identical. Without that proof, re-run.
- **Tool lists near the session limit.** Unrelated tool groups left on pushed needed tools out and caused retries.

## Acceptance checks

- A cost figure states what it includes, the number of runs and the acceptance criteria used.
- The cheaper route meets identical acceptance and security requirements.
- For a sample task, you can list every dispatch and say why it was needed.

## Sources

- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): token use of multi-agent systems and scaling effort to the task.
- OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist): evaluating cost and latency before deployment.
- Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): a smaller main context does not mean lower total usage.
