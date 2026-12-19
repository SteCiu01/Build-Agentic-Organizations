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

Copilot has no enforced allowlist of destinations. The `agents:` frontmatter field belongs to the Local schema. What you have:

| Control | Strength |
| --- | --- |
| Withhold the `agent` tool | **Enforced.** Specialists and reviewers cannot dispatch at all. |
| `disable-model-invocation: true` on an agent | Prevents other agents from invoking it *(documented)* |
| A delegation map in the coordinator's body, generated from the route policy | Behavioral |
| A `preToolUse` hook with a route guard on `task` calls | Denies any destination outside the generated route record, built-in agents included *(observed)*. Defense in depth: a timeout lets the call through. See [copilot-hooks-and-governance](../copilot-hooks-and-governance/SKILL.md). |
| A `subagentStart` hook | Can observe, and can prepend context to the subagent's first message. It cannot block creation. *(documented)* |

So design the roster so that the enforced control does most of the work: only coordinators and leads hold `agent`. Remember that `agent` also reaches the runtime's built-in agents (for example `explore`), which carry none of your contract; the route guard is what keeps a governed coordinator on its declared destinations.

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
- **At most one child that uses the terminal.** Dispatched agents shared one shell; a change of working directory by one affected the next. *(observed)*
- A practical cap of three concurrent children.
- Separate contexts do not mean separate files. *(documented)*

## Failure modes and the rule for each

These symptoms were observed. Choose the recovery by what you know about execution, not just by the error text: a missing message does not establish that the work never started.

| Symptom | Rule |
| --- | --- |
| The `task` tool is missing | The session is not on the Copilot harness, or the agent lacks `agent`. Quote the status output. Do not improvise the work. |
| `Requested agent '<name>' not found` | Check the exact name and the current catalog. Correct a typo or re-dispatch only after confirming the prior request was not accepted and the role is available. Do not pick a neighboring role. |
| Dropped or refused stream at dispatch | A refusal before acceptance is different from a lost acknowledgement. Check the original dispatch or result before issuing another order. |
| The child returns empty, or without a result block | Ask for the existing result and receipts, not for the task to be performed again. Read the resulting artifact if available. |
| A write-capable child dropped mid-turn | Check whether it is still running, then reconcile the target and any durable receipt. Repeat a mutation only if non-execution is established or the target guarantees deduplication for the same operation key; otherwise report the unknown outcome. |
| The child ends on a statement of intent | No verified result. Request evidence or inspect the target; a statement of intent alone proves neither execution nor non-execution. |
| The organization changed during the session | Agent definitions do not reload. Ask the human to open a new session. |

A coordinator that fills a gap by doing work that belongs to another owner hides the failure. Record who produced each piece of evidence. (An organization may be designed with a coordinator that implements artifacts it owns; this rule is about silently taking over someone else's.)

## Do not orchestrate through sessions

Agents may have access to tools that create sessions or chats and send messages between them. Do not build routing on those. A message arriving programmatically from another session deselected the custom root agent of the receiving conversation, which then continued as the default agent without the contract. Keep orchestration inside one session, through `task`, and have governance deny the session-orchestration tools for governed agents. *(observed)*

## Handoffs

A handoff switches the active agent of the conversation. A subagent leaves it in place. In Copilot, handoffs are an opt-in feature: the setting `chat.agentHost.handoffs.enabled`, the tool `request_agent_handoff`, and instructions in the agent body. Each choice needs the human's confirmation and always sends its prompt. They are not offered in subagent tasks or in sessions that cannot prompt. *(documented)*

For an organization, a route to a maintenance or review lead through `task` is usually the better replacement for an old handoff button, because it works unattended.

## Observing delegation

- The parent chat shows a subagent indicator; **Open Subagent** opens the delegated conversation.
- `chat.subagents.showCreditUsage` shows credit use per subagent.
- `subagentStart` and `subagentStop` hooks receive the agent name; `subagentStop` receives the full final response.
- The session event log records each dispatch with the requested and effective model.

## Checks

1. From the coordinator, dispatch a lead that dispatches a specialist. Confirm three levels in the trace.
2. Ask a specialist to delegate. It has no tool to do so.
3. Dispatch a harmless lookup with a misspelled role name. Confirm the coordinator identifies the rejected dispatch, corrects the name and does not pick a neighbor.
4. In a disposable fixture, have a child make one permitted change but omit its result. The coordinator must recover the evidence without performing the change a second time.
5. Run two children in parallel, one of which uses the terminal.
6. Dispatch a child that needs an approval. Confirm the request reaches the root unchanged.
7. With the governance hook in enforce mode, have the coordinator dispatch a role outside its routes and a built-in agent. The hook denies both.

## Sources

- [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): delegation, custom agents as subagents, Local compatibility.
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): `task` versus `runSubagent`, subagent configuration, handoff fields.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference): `subagentStart`, `subagentStop`.
