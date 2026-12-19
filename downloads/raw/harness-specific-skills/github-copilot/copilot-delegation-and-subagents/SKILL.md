---
name: copilot-delegation-and-subagents
description: Make multi-level delegation work in the Copilot harness - the native task tool, how a custom agent is dispatched by name, nesting, what a dispatched agent can and cannot do, parallel dispatch, empty returns, transport retries, handoffs and the session tools an organization should not orchestrate with. Use when building a coordinator, when leads cannot reach workers, or when dispatched agents return nothing.
---

# Copilot delegation and subagents

General routing practice is in [adaptive-orchestration](../../../general-skills/adaptive-orchestration/SKILL.md). This skill covers how delegation actually behaves in the Copilot harness.

## The mechanism

- The Copilot runtime delegates with its native **`task`** tool. Granting the `agent` alias in `tools` gives an agent that tool. *(documented)*
- A custom agent is dispatched **by its `name`**, exactly as written in its frontmatter. *(observed)*
- A dispatched agent runs in its own context. It receives the dispatch prompt and its own agent definition. It does not receive the conversation. *(documented)*
- The dispatcher receives the subagent's final message. Subagent chats are read-only views for the human. *(documented)*
- A subagent that holds `agent` can dispatch further. Coordinator to lead to specialist worked with no editor setting. `chat.subagents.allowInvocationsFromSubagents` configures the Local harness only. *(nesting observed; the setting's scope documented)*

Local's `agent/runSubagent` is not a Copilot tool name. Do not carry it over.

## Restricting who can dispatch whom

The documented Copilot schema does not provide the Local `agents:` destination allowlist. Check the actual version and effective capabilities. Controls have different scopes:

| Control | Strength |
| --- | --- |
| Withhold the `agent` tool | Restricts native `task` dispatch when its effective grant is absent; not a universal security boundary. |
| `disable-model-invocation: true` on an agent | Prevents other agents from invoking it *(documented)* |
| A delegation map in the coordinator's body, generated from the route policy | Behavioral |
| A `preToolUse` hook with a route guard on `task` calls | Denies calls recognized by the bound route guard whose destination falls outside its policy *(historical observation)*. Defense in depth: on timeout the normal permission flow decides. See [copilot-hooks-and-governance](../copilot-hooks-and-governance/SKILL.md). |
| A `subagentStart` hook | Can observe, and can prepend context to the subagent's first message. It cannot block creation. *(documented)* |

Grant native dispatch only to roles whose contracts require it. A route map is behavioral; a qualified hook protects recognized calls, not every possible execution mechanism. Record effective capabilities, test supported native routes and denials against harmless fixtures, and enforce critical boundaries at the runtime or service level. No untested alternative path is evidence of a bypass.

## Writing the dispatch

A subagent on this harness works from the dispatch prompt and its own definition, so write the dispatch as if nothing else were known. Use the work order from [inter-agent-communication](../../../general-skills/inter-agent-communication/SKILL.md) as the entire prompt, and require the work result block as the final message.

Set the model on the dispatch call when the class requires it. The `task` call accepts a model and, where supported, a reasoning effort, and a model set at dispatch took precedence over the agent's `model` field. See [copilot-model-selection](../copilot-model-selection/SKILL.md). *(observed)*

## What a dispatched agent cannot do

As seen on Copilot runtime 1.0.x in editor chat. These are properties of this harness and version, not of dispatched agents in general: re-run check 6 and the consent check below after an update.

| Cannot | Design response |
| --- | --- |
| Ask the human a question | Return `NEEDS INPUT`. The root asks. *(observed)* |
| Receive an approval | Return `NEEDS APPROVAL`. The root collects it and re-dispatches. *(observed)* |
| Answer a sign-in or consent prompt | The root opens connections and signs in, then passes the connection name in `context`. *(observed)* |
| Offer a handoff | `request_agent_handoff` works in interactive top-level chats only *(documented)* |
| Rely on `.github/copilot-instructions.md` | Embed binding rules in the agent body *(observed)* |

Tools that prompt for confirmation through MCP elicitation were cancelled automatically, with no prompt shown, both in a dispatched agent and in an Autopilot root. A cancellation is never authorization. Treat it as a refusal unless you have recorded evidence for your client, version and mode that no prompt can appear, and never switch transport to get around a consent that the action requires. The full rule is in [copilot-mcp-and-tool-grants](../copilot-mcp-and-tool-grants/SKILL.md). *(observed)*

## Parallel dispatch

The runtime can run subagents concurrently. Whether you should is a separate question.

- Different artifacts, different writers, no shared resource in contention.
- **Serialize access to a genuinely shared shell or mutable process state.** A shared shell was observed in one configuration. Separate processes with independent working directories may run concurrently after qualifying their resource isolation.
- Set concurrency from actual resource contention, quotas, risk and measured performance; a cap of three was a practical local choice, not a platform requirement.
- Separate contexts do not establish filesystem, process, cache, port, connection or service isolation. Qualify those boundaries explicitly. Keep one accountable writer per artifact and coordinate transactions and lifecycle on shared services.

## Failure modes and the rule for each

Recover according to the actual execution state, not the error text. Missing task tools require checking harness/grants, not improvising. Correct an exact-role typo only after establishing non-acceptance; never substitute a neighboring role. For refused, dropped, empty or incomplete responses, inspect the existing dispatch, result, artifact and durable receipt. A statement of intent is not execution evidence. Keep the work result status, communication status and effect status separate. Use `NOT STARTED`, `CONFIRMED SUCCESS`, `CONFIRMED FAILURE` or `OUTCOME UNKNOWN` for the effect. A missing reply or transport error alone cannot decide it. Reconcile against target identity, receipt and operation key before retrying; only repeat when non-execution is established or target-side deduplication is verified for that same operation and authorization remains valid. Never silently take over another artifact owner's work. Reload changed definitions in a new session.

When recovering a dispatch, use the symptom-specific rules in [the detailed reference](references/delegation-recovery-and-observability.md#failure-modes-and-the-rule-for-each).

## Do not orchestrate through sessions

Agents may have access to tools that create sessions or chats and send messages between them. Do not build routing on those. A message arriving programmatically from another session deselected the custom root agent of the receiving conversation, which then continued as the default agent without the contract. Keep orchestration inside one session, through `task`, and have governance deny the session-orchestration tools for governed agents. *(observed)*

## Handoffs

A handoff switches the active agent of the conversation. A subagent leaves it in place. In Copilot, handoffs are an opt-in feature: the setting `chat.agentHost.handoffs.enabled`, the tool `request_agent_handoff`, and instructions in the agent body. Each choice needs the human's confirmation and always sends its prompt. They are not offered in subagent tasks or in sessions that cannot prompt. *(documented)*

For an organization, a route to a maintenance or review lead through `task` is usually the better replacement for an old handoff button, because it works unattended.

## Observing delegation

Inspect the subagent conversation, lifecycle hooks and session event log to attribute activity, effective model and outcome. When collecting traces or credit evidence, use [the detailed reference](references/delegation-recovery-and-observability.md#observing-delegation).

## Checks

1. From the coordinator, dispatch a lead that dispatches a specialist. Confirm three levels in the trace.
2. Test that a specialist lacks the effective native dispatch tool. Record the qualified path and independently assess other effective capabilities.
3. Dispatch a harmless lookup with a misspelled role name. Confirm the coordinator identifies the rejected dispatch, corrects the name and does not pick a neighbor.
4. In a disposable fixture, have a child make one permitted change but omit its result. The coordinator must recover the evidence without performing the change a second time.
5. Test two harmless tasks sharing a terminal with serialized access; separately test independent processes with distinct working directories, resources and artifact ownership where supported. Record actual isolation and any contention.
6. Dispatch a child that needs an approval. Confirm the request reaches the root unchanged.
7. With the governance hook in enforce mode, have the coordinator dispatch a role outside its routes and a built-in agent. Confirm a timely, recognized hook denial for both calls; separately qualify downstream permissions and hook failure behavior.

## Sources

- [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): delegation, custom agents as subagents, Local compatibility.
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): `task` versus `runSubagent`, subagent configuration, handoff fields.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference): `subagentStart`, `subagentStop`.
