# Copilot model selection: detailed references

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

## Pitfalls seen in practice

- **A class configured in frontmatter and never checked.** It fell back silently.
- **A premium root with default children.** Every bounded change ran on the premium model.
- **Asking the human to confirm the model.** The checkpoint was skipped under time pressure. An explicit dispatch model and a log check need no human.
- **Model ids typed into role files.** A catalog change then touches the whole organization.
- **`model-policy: required` taken as a runtime guarantee.** It limits the picker for the selected agent only.

