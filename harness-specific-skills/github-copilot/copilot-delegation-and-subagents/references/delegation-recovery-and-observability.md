# Copilot Delegation And Subagents: reference details

Use with [copilot-delegation-and-subagents](../SKILL.md). The core skill defines the operating rules; these sections retain the detailed reference material.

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


## Observing delegation

- The parent chat shows a subagent indicator; **Open Subagent** opens the delegated conversation.
- `chat.subagents.showCreditUsage` shows credit use per subagent.
- `subagentStart` and `subagentStop` hooks receive the agent name; `subagentStop` receives the full final response.
- The session event log records each dispatch with the requested and effective model.
