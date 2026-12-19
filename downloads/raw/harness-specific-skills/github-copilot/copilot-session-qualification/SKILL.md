---
name: copilot-session-qualification
description: Prove that an organization behaves as designed in real Copilot sessions - a one-call session status script, the fresh-session rule, a qualification campaign for routes, grants, hooks, approvals and models, evidence from the session event log, qualified runtime versions and RECERTIFY. Use before releasing or upgrading an organization on the Copilot harness, after a VS Code or Copilot update, or when a session behaves differently from the files on disk.
---

# Copilot session qualification

General practice is in [organization-validation](../../../general-skills/organization-validation/SKILL.md) and [organization-lifecycle](../../../general-skills/organization-lifecycle/SKILL.md). This skill is the Copilot-specific part: what to check in a live session and where the evidence is.

A valid `.agent.md` is not proof that a tool is visible at run time. Runtime behavior is accepted only from fresh, owner-driven sessions.

## The session status script

Run one root-only status script on the first message of the session, bound to its own session id; a dispatched agent never runs it. Re-run a block older than its declared freshness window (about an hour is an example), or when session, candidate, configuration, dependency or material evidence changes. On resumption verify the identity and freshness before reuse. If no result returns, inspect the fresh session-specific status file; absence is unknown, not proof it did not run. Retry the probe once only if safe to repeat and cannot start another operation. Do not probe MCP servers at startup; installed is not callable.

Report any deselected root, configuration drift, unapplied server or missing fact in one line. Keep helping only with authorized explanation and read-only work independent of that fact. Hold a gated write unless its root, trust, permissions and required hook are verified; resume only once the prerequisite is established. To implement or diagnose the status script, consult [the status block schema and exact handling rules](references/session-status-and-qualification-matrix.md#the-session-status-script).

## The fresh-session rule

Agent definitions, hooks and MCP configuration are read when a session starts. After regenerating, installing a hook, changing `.mcp.json` or granting folder trust:

1. Open a **new** Copilot session.
2. For MCP changes, quit the application once so the Agent Host reloads. Folder trust is granted with every runtime closed; see [copilot-mcp-and-tool-grants](../copilot-mcp-and-tool-grants/SKILL.md).
3. Ask for a contract check and compare the configuration id with the generated provenance.

Testing a change in the session that made it tests the old organization.

## Qualification campaign

Before accepting real behavior, run [the complete qualification matrix](references/session-status-and-qualification-matrix.md#qualification-campaign) in a canary copy with harmless fixtures: Copilot target, Folder isolation, workspace root. Cover root/child identity, declared and denied routes, nesting, exact grants, silent discard, instruction delivery, skill invocation, MCP read-only and connection reuse, hook policy and failures, approval identity/duplicate/revocation/unknown outcome, models, failure handling, concurrency and modes.

Do not infer enforcement from file definitions. Distinguish hook denial from a downstream permission denial. Qualify command `preToolUse` crashes/nonzero exits separately from timeouts and successful exits with invalid JSON. In the documented command mechanism a crash or nonzero exit denies, whereas timeout or absent valid output on successful exit leaves the decision to normal permissions. For supported HTTP hooks, network errors, timeouts and non-success responses also fall through. Record allowed, prompted or denied; fall-through is not evidence that the hook enforced the policy. Verify the destination boundaries independently. With approval fixtures verify at most one effect for a valid approval, none when revocation wins before the atomic execution claim, and no retry while the outcome is unknown. A post-claim revocation stops further authorized work but may not cancel an in-flight effect; reconcile the actual target and retain the claim. Distinguish `NOT STARTED`, `CONFIRMED SUCCESS`, `CONFIRMED FAILURE` and `OUTCOME UNKNOWN` from task status and communication state. Reconcile against the actual target and still-valid authorization before retrying any mutation.

Repeat the relevant cases in Manual, Assisted, Allow all and Autopilot. Then check clean install, upgrade, rerun, rollback and a second machine. Use the matrix for the exact evidence and acceptance criterion for each row; do not mark unexecuted checks passed.

## Evidence sources

Use actual session, hook, ledger, provenance, validator/test and editor-discovery evidence. Qualify the collector before relying on its verdict: include complete, missing, stale, duplicate, ambiguous, wrongly attributed, wrong-session and wrong-candidate receipts, and known true positive/negative outcomes. Unreliable or missing evidence yields unknown, not product PASS or FAIL. Use the [evidence classification](../../../evidence/README.md); provider documentation is not runtime qualification, and a synthetic log exercise is not a live session. For gathering or comparing evidence, consult [the source-and-evidence map](references/session-status-and-qualification-matrix.md#evidence-sources).

## Qualified runtimes and RECERTIFY

An organization depends on runtime behavior that no document promises. Keep the list in the organization's own README and re-verify it after every Copilot or extension update:

- how tool grants are parsed, and that unknown names are dropped silently;
- how the model resolver falls back and how the cost guard behaves;
- the format and ordering of `events.jsonl`;
- what `decision: block` and `permissionDecision: deny` do in each event;
- the resume path that can skip the prompt hook;
- the namespaces and tool lists of extension-provided servers;
- how consent-gated MCP tools behave in each client mode.

Record the runtime versions you qualified in the session policy. With each version, record the VS Code versions the evidence was observed on. Hooks, MCP loading, folder trust and consent prompts depend on the host as well as the runtime, so a runtime version alone does not qualify a host. On an unrecorded host the status says so. On any other version:

- the status line shows `RECERTIFY`, and the hook adds a visible notice;
- **every check keeps running**. Enforcement is never silently relaxed, and nobody describes it as relaxed;
- results on that version are not claimed as qualified until a targeted recertification adds it to the list.

Recertification re-runs the campaign rows tied to the list above, not the whole campaign.

## Supported configuration

State it in `AGENTS.md` and check it in the status script:

- Session target: **Copilot**.
- Isolation: **Folder**, at the workspace root, for this qualification. A new worktree omits ignored files by default, which may include a machine-local hook registration. A worktree separates working files, not security permissions. If you support worktrees, provision only approved, safe configuration and verify the actual binding with a harmless canary in that worktree. Until then, hold operations that depend on the hook; do not copy credentials or grant broader trust to make the check pass.
- A window opened at the workspace root. In a multi-root window the terminal may start elsewhere, which is why scripts resolve their own location.
- Other Copilot clients (CLI, app, cloud) read the same files but are separate surfaces. A pass in VS Code qualifies VS Code.

## Pitfalls seen in practice

Test in a fresh session, read configuration before claiming it is missing, never present stale status as current, distinguish environment failures and bind the actual runtime version to release evidence. If diagnosing these symptoms, read [observed qualification pitfalls](references/session-status-and-qualification-matrix.md#pitfalls-seen-in-practice).

## Sources

- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): verify availability and results; editor feedback is not runtime proof.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference): command hook failures, timeouts and the normal permission flow.
- [Configure agent hooks in VS Code](https://code.visualstudio.com/docs/agent-customization/hooks): a file shown in the editor is not proof that its script executed.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): verify in a new session, in the destination environment.
- [Work with agents in worktrees](https://code.visualstudio.com/docs/agents/run/worktrees)
