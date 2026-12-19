---
name: observability-and-incident-handling
description: Make an agent organization inspectable - a coordinator ledger, dispatch traces, a decision log for runtime checks, a session status block - and handle incidents honestly, with operational integrity rules and attribution from evidence. Use when you cannot reconstruct who did what, when files change unexpectedly, or when agents explain failures without evidence.
---

# Observability and incident handling

With one agent you can read the conversation. With ten, the conversation you see is the coordinator's summary of nine others. Unless the organization records what happened, you are trusting a retelling.

## What to record

| Record | Written by | Answers |
| --- | --- | --- |
| **Ledger** | The coordinator, in its replies | What was asked, which route, which agents and models, what changed, what evidence, which approvals, what is open |
| **Dispatch trace** | Read from the harness's session record | Who called whom, requested versus effective model, tool calls per agent, which child returned nothing |
| **Decision log** | Runtime checks (hooks, gate scripts) | Every allow, deny and warning, with reason and duration |
| **Authorization ledger** | The root, in the task folder | Each approval: token, request id, time, closure |
| **Session status** | A status script at session start | Harness and version, loaded configuration revision, tool inventory, identity, governance mode |
| **Task record** | A marker file in the task folder | Task id, open or closed, files kept and removed |

Log metadata, not content. A decision log needs the tool name, the target and the decision. It does not need the prompt text, and it must never contain a credential.

## The session status block

One script, one call, at the start of a session. It prints a compact block and writes the same block to a file of its own for that session.

- Resolve the workspace from the script's own location, not from the terminal's current folder.
- Start the block with the time it was generated. Before reusing a block read from a file, compare that time with now. An old block describes an old state.
- Give each session an id and its own status file, so two conversations in the same workspace do not overwrite each other.
- Report graded states (installed, configured, callable), not "available".
- Never block the human behind it. If the script fails, say so and carry on with the cheapest fallback check.

## Using the harness's own record

Most harnesses keep a per-session event log or trace. It is the best evidence you have for the effective model, the dispatch tree and tool calls, and it is often undocumented.

- Read it with a script, read-only, and bind verification to the caller's own session.
- Record the runtime version the format was observed on. Re-verify after an update.
- If the record is missing or ambiguous, the answer is "no evidence", not a guess.

## Measure what you intend to improve

Cost per accepted result, dispatches per task, re-dispatches after an empty return, denials by reason, checks reported `NOT RUN`, time waiting for approval. A rising count of empty returns or denials for one role is a design signal, not noise.

## Operational integrity

A rule for every agent, in the organization contract:

> A file that disappeared, changed or appeared without your intended write stops your changes to that artifact at once. Preserve the evidence. Inspect your own commands of this task first: how each command resolved and which paths it touched. State a cause only when the evidence shows it. Otherwise report the change as UNEXPLAINED.

And for recovery:

- Restore only from your own recorded baseline of the same target, when identity and hash match, the restore is within your authorization and it overwrites no legitimate later change.
- Otherwise return `NEEDS INPUT`, or `ESCALATE` when safe recovery cannot be established.
- A recovery never erases the incident. Report it.

## Attribution

Agents under pressure produce plausible causes. Guard against it.

- Never blame another agent, process or session without evidence.
- A silent shell does not tell you whether the command started, failed or completed. Inspect the process, exit status, operation receipt and target with a read-only check. If a write remains uncertain, record `outcome unknown`; do not run it again to get better output.
- A network failure on one machine is not evidence that a port is blocked everywhere. Classify: tool missing, authentication, or network.
- A slow command is not evidence of a policy block.
- Record who actually produced a piece of evidence. If the coordinator ran a test because the tester returned nothing, the record says so.

## Incident procedure

1. **Stop** changes to the affected artifact.
2. **Preserve** what exists: files, logs, command history, hashes.
3. **Inspect your own actions first.**
4. **Classify** the cause from evidence, or mark it unexplained.
5. **Report** in the work result: what happened, evidence, what was and was not restored, residual risk.
6. **Learn.** Add a test row, a validator rule or a contract line, in that order of preference. A rule a script can enforce should not stay a sentence.

A suspected credential exposure is reported at once, by path and kind of secret, so the credential can be rotated. An ignored file is not a protected file.

## Pitfalls seen in practice

- **Evidence kept inside the repository.** A reports folder excluded from version control still traveled with every copy of the checkout. Keep sensitive evidence in a per-user store outside it, with the path resolved by a tool.
- **Status described from memory.** A coordinator relayed a status block from an earlier turn as current. The generated-at stamp and the staleness check fixed it.
- **The working directory changed under an agent.** Several agents shared one terminal; one changed folder and the next ran in the wrong place. See [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).
- **Disclosing late.** A skipped re-check was disclosed before approval and recorded as a residual. That is the right behavior; hiding it would have been the incident.

## Acceptance checks

- From the records alone, reconstruct one finished task: route, agents, models, changes, evidence, approvals.
- Delete a file behind an agent's back in a test fixture. It stops, reports `UNEXPLAINED` and does not blame another agent.
- Run two sessions at once and confirm their status files and task folders stay separate.

## Sources

- OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist): monitoring cost, latency and failures.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): tracing agent decisions to diagnose failures.
