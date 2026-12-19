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
- **Verify mode** takes the expected session, work-order and candidate identities, issuing actor and parent dispatch, tool-call id and required class. Pass only on the unique effective-model event correlated to that exact issued call, with all bindings consistent and the model satisfying the intended class. A verified model outside the permitted class fails; missing, duplicate, inconsistent or unrelated evidence yields UNKNOWN, not a verdict on which model ran. One nearby event with the same agent name is not evidence for the missing intended call.

Practical details:

- Record the UTC issue time as a freshness and ordering check; it cannot substitute for call identity. Record the expected binding when issuing the call, using its runtime call id where exposed and session-bound order/parent/candidate and actor provenance. If the necessary correlation is not available, report UNKNOWN.
- Bind verification to the caller's own session and its issued order. The runtime exposed the session id to tool processes in an environment variable; an unrelated event in the same or another session is never accepted.
- The assigned verifier owner is the root; actual filesystem and runtime restrictions must be qualified separately. A dispatched lead lists intended class, requested model and bound dispatch identifiers per order in its result so the root can check them.
- A no-write planning dispatch verifies **that dispatch only**. Requesting the same model for a writer is not evidence that the writer got it. If the effective class is a prerequisite for a high-risk change, require an enforceable runtime binding or independently confirm the actual writer before enabling the write. If neither is available, hold the write and escalate. A log read after the change is audit evidence, not a preventive gate.
- Routine dispatches need no per-call check.
- Qualify the collector with missing intended calls, nearby same-name replacement events, wrong actor/parent/order/session/candidate and duplicate ids. If the intended evidence is absent or ambiguous, the answer is UNKNOWN.

Record in the model policy the runtime version and date the behavior was verified on, and give the maintenance role the job of re-verifying model ids when the catalog changes.

## Pitfalls seen in practice

- **A class configured in frontmatter and never checked.** It fell back silently.
- **A premium root with default children.** Every bounded change ran on the premium model.
- **Asking the human to confirm the model.** The checkpoint was skipped under time pressure. An explicit dispatch model and a log check need no human.
- **Model ids typed into role files.** A catalog change then touches the whole organization.
- **`model-policy: required` taken as a runtime guarantee.** It limits the picker for the selected agent only.

