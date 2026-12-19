# Credit Aware Execution: reference material

## Where the waste is

| Waste | Fix |
| --- | --- |
| **A dispatch nobody needed** | Answer informational requests directly. Use the fast path for one-owner work. See [adaptive-orchestration](../../adaptive-orchestration/SKILL.md). |
| **Rediscovery** | Pass established facts down in `context`. A child that re-derives the branch, the ids and the file layout pays for them again. |
| **Duplicated reading** | Read each reference once per relevant revision. Refresh stale facts when identity, dependencies, session or validity changes. Give roles a short curated knowledge list. |
| **Oversized always-on context** | Every agent pays for the embedded contract on every task. Keep it to binding rules; move procedures into on-demand skills. |
| **Premium models on routine work** | Set the model explicitly at dispatch. See [dynamic-model-routing](../../dynamic-model-routing/SKILL.md). |
| **A model call for an objective check** | Use a script. |
| **Repeating a deterministic check** | Reuse evidence only while the artifact, relevant inputs, dependencies, environment and covered behavior remain equivalent. |
| **Startup probing** | One status call at session start. Probe an integration on first use, not in advance. |
| **Retry loops** | Classify the failure first. Retry only when something can reasonably have changed. |
| **Review of trivial work** | Add independent QA by risk, not by habit. |
| **Vague delegation** | A child given "look into X" explores widely. Give an objective, boundaries and an output format. |

## Pitfalls seen in practice

- **Delegation required for everything.** A rule that every change go through a lead doubled the cost of small work until a fast path was added.
- **A coordinator on a premium model with default children.** The children inherited it. Nobody noticed until usage was read from the session record.
- **Full regression re-runs.** Reusing an earlier campaign was accepted only with proof that every tested file was byte-identical. Without that proof, re-run.
- **Tool lists near the session limit.** Unrelated tool groups left on pushed needed tools out and caused retries.

