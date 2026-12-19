---
name: copilot-model-selection
description: Control which model each agent runs on in the Copilot harness - the model, model-policy and reasoning-effort fields, why entry-point roles carry no model, setting the model on the dispatch call, fallback and cost-guard behavior, and verifying the effective model from the session event log. Use when assigning models to Copilot agents, when a dispatched agent runs on an unexpected model, or when you need evidence of which model did the work.
---

# Copilot model selection

General practice is in [dynamic-model-routing](../../../general-skills/dynamic-model-routing/SKILL.md). This skill covers what the Copilot harness does with model settings.

## The fields

| Field | Effect |
| --- | --- |
| `model` | A model id, or an ordered list. Selecting the agent applies the first available one. Omitted: the currently selected model is used. |
| `model-policy` | `preferred` (default): the human may pick another model. `required`: only models from the list; if none is available, sending is blocked. VS Code enforces this for the agent selected in chat. It is not forwarded to the runtime and is not a runtime-wide restriction. |
| `reasoning-effort` | Initial effort for the selected model, where the model supports it |

Use the model identifiers the editor's completions insert with the Copilot harness selected. They are runtime model ids, and they differ from the Local harness's display-name format.

## Two rules for frontmatter

**1. Entry-point roles carry no `model`.** For a role the human selects, the model is the human's choice for that conversation. A `model` field would override it every time the agent is selected. Lint for it.

**2. Dispatched-only roles carry the model list of their default class.** That gives a sensible default when a dispatch does not name a model. The ids come from the model policy file, never typed into an agent source.

## Set the model on the dispatch

The reliable control is the dispatch itself. The `task` call accepts a model, and where supported a reasoning effort. *(observed)*

The rule for every coordinator and lead:

1. Decide the class from the work.
2. Set the model explicitly to the first model of that class that appears **in the model list of your own dispatch tool**. That list is the catalog actually available to the account.
3. Do this for routine dispatches too when you run on a premium model. Omit the override only when the class is routine and you yourself run on a routine-class model.
4. Set reasoning effort only where the class defines one.
5. Put `model class:` in the work order and record intended class, requested model and verification result in the ledger.

If the required model is unavailable, choose an equivalent model or a stronger class **only inside the owner's authorized model, provider and spending policy**. Availability in a picker is not spending approval. If there is no permitted option, return `BLOCKED` with the missing capability or budget decision; continue independent work. Do not silently downgrade a non-routine task or switch to an unapproved provider.

## What the runtime did with model requests

All observed on runtime 1.0.x. Re-verify when the runtime or the model catalog changes.

| Situation | Behavior |
| --- | --- |
| A model set on the dispatch call | Took precedence over the agent's `model` field |
| A frontmatter model that is not available | **Silently fell back** to the session model |
| A frontmatter model much costlier than the session model, on a plan without token billing | **Ignored** above roughly three times the session's cost multiplier |
| Auto model selection | Never upgraded to a stronger model on its own |
| Configured reasoning effort | Visible as requested. The effective effort was not exposed. |

The first three rows are why "it is in the frontmatter" is not evidence. A premium class configured only in frontmatter can run on the routine session model with nothing in the chat to show it.

## Verifying the effective model

Each session writes an event log at `~/.copilot/session-state/<session id>/events.jsonl`. Its format is undocumented. In the observed version it contained:

| Event | Useful fields |
| --- | --- |
| `session.start` | Runtime version, working directory, selected model |
| `session.model_change`, `session.resume` | New selected model |
| `subagent.selected` / `subagent.deselected` | The active custom root |
| `tool.execution_start` | Tool call id, parent call id, arguments (for `task`: requested model and effort) |
| `subagent.started` | Tool call id, agent name, **effective model** |
| `subagent.completed` | Tool call id, end time |
| `skill.invoked` | Skill name and source |

A small read-only script turns this into evidence:

- **Report mode** lists every dispatch of the session: time, agent, requested model, effort, effective model.
- **Trace mode** prints the dispatch tree with tool and MCP calls per agent.
- **Verify mode** takes `<agent name>=<class>` and passes only when **exactly one** matching dispatch after a given time has an effective model that meets the class. More than one match is ambiguous and fails.

Practical details:

- Note the UTC time immediately before a non-routine dispatch and pass it to the verifier.
- Bind verification to the caller's own session. The runtime exposed the session id to tool processes in an environment variable; a match found in another session is never accepted.
- Only the root can run the verifier. A dispatched lead lists intended class and requested model per dispatch in its result so the root can check them.
- A no-write planning dispatch verifies **that dispatch only**. Requesting the same model for a writer is not evidence that the writer got it. If the effective class is a prerequisite for a high-risk change, require an enforceable runtime binding or independently confirm the actual writer before enabling the write. If neither is available, hold the write and escalate. A log read after the change is audit evidence, not a preventive gate.
- Routine dispatches need no per-call check.
- If the log is missing, the answer is "no evidence".

Record in the model policy the runtime version and date the behavior was verified on, and give the maintenance role the job of re-verifying model ids when the catalog changes.

## Cost visibility

- `chat.subagents.showCreditUsage` shows AI credit use in subagent indicators.
- Subagents make their own model requests. A smaller main context does not mean lower total use.
- The session log's usage records give per-session totals for comparing routes.

## Pitfalls seen in practice

- **A class configured in frontmatter and never checked.** It fell back silently.
- **A premium root with default children.** Every bounded change ran on the premium model.
- **Asking the human to confirm the model.** The checkpoint was skipped under time pressure. An explicit dispatch model and a log check need no human.
- **Model ids typed into role files.** A catalog change then touches the whole organization.
- **`model-policy: required` taken as a runtime guarantee.** It limits the picker for the selected agent only.

## Checks

1. Dispatch one harmless task per required class within the approved budget. Compare each requested class with the effective model for that dispatch. Pass on a permitted match, not on three different model names.
2. Put an unavailable model in a dispatched role's frontmatter and dispatch without an override. Observe what ran.
3. From a premium root, dispatch a routine task. The effective model is the routine one.
4. Run the verifier with a wrong class. It fails.
5. Run two matching dispatches after the same timestamp. The verifier reports ambiguity.
6. In a model-policy fixture, make the only suitable fallback exceed the allowed budget. The route holds without making a paid request.

## Sources

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): `model`, `model-policy`, `reasoning-effort`, fields not forwarded.
- [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): model preference for a helper, credit usage display.
- [Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses): model access and harness are separate choices.
