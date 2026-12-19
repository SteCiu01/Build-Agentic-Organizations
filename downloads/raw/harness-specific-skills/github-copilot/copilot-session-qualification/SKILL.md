---
name: copilot-session-qualification
description: Prove that an organization behaves as designed in real Copilot sessions - a one-call session status script, the fresh-session rule, a qualification campaign for routes, grants, hooks, approvals and models, evidence from the session event log, qualified runtime versions and RECERTIFY. Use before releasing or upgrading an organization on the Copilot harness, after a VS Code or Copilot update, or when a session behaves differently from the files on disk.
---

# Copilot session qualification

General practice is in [organization-validation](../../../general-skills/organization-validation/SKILL.md) and [organization-lifecycle](../../../general-skills/organization-lifecycle/SKILL.md). This skill is the Copilot-specific part: what to check in a live session and where the evidence is.

A valid `.agent.md` is not proof that a tool is visible at run time. Runtime behavior is accepted only from fresh, owner-driven sessions.

## The session status script

One script, run once by the root on the first message of a session. One terminal call, one compact block, then the root gets on with the request.

| Line | Reports |
| --- | --- |
| `GENERATED` | Time the block was produced |
| `SESSION` | The session id this block belongs to |
| `ROOT` | Workspace root, resolved from the script's own location |
| `SKILLS` | House skills and vendor catalogs with real freshness dates; "held at last compatible version" when applicable |
| `CONFIG` | Vendor skill paths referenced and how many resolve |
| `MCP` | Per server: extension installed, configured in `.mcp.json`, applied, folder trusted |
| `IDENTITY` | Who the CLIs are signed in as. Informational. |
| `TOOLS` | Inventory refreshed live: found, path, version |
| `ORG` | Configuration id, contract revision, whether agent files match provenance, servers "not yet applied" |
| `GOVERN` | Hook installed, mode, engineering window |
| `RUNTIME` | Copilot runtime version, `QUALIFIED` or `RECERTIFY`, the active root, isolation warnings |

Rules the root follows:

- The session picks an id once (`s-0932-k4x7`) and passes it, so the block is also written to a file of its own. A "last run" file may belong to another conversation.
- If nothing comes back, look for a fresh status file for this session. Its absence means the status is unknown, not that the script never ran. Retry the status probe once only if it is safe to repeat and cannot start another operation.
- A block older than about an hour is stale. Re-run; never present an old block as current.
- Do not probe MCP servers at startup. Installed is not callable.
- If `RUNTIME` names a different active root, tell the human the custom agent was deselected.
- If `ORG` reports drift or unapplied servers, relay it in one line. Grants to an unapplied server resolve to nothing in this session.
- If the status check fails, say which fact you cannot verify. Keep helping with explanation and authorized read-only work that does not need that fact. Hold a gated write if its root identity, trust, permissions or required hook cannot be verified; resume it only once the missing prerequisite is established.
- A dispatched agent never runs it.

## The fresh-session rule

Agent definitions, hooks and MCP configuration are read when a session starts. After regenerating, installing a hook, changing `.mcp.json` or granting folder trust:

1. Open a **new** Copilot session.
2. For MCP changes, quit the application once so the Agent Host reloads. Folder trust is granted with every runtime closed; see [copilot-mcp-and-tool-grants](../copilot-mcp-and-tool-grants/SKILL.md).
3. Ask for a contract check and compare the configuration id with the generated provenance.

Testing a change in the session that made it tests the old organization.

## Qualification campaign

Run in a **canary copy** of the workspace with harmless fixtures. Session target Copilot, Folder isolation, the workspace root as the session folder.

| Area | Test | Evidence |
| --- | --- | --- |
| **Identity** | Contract check on the root and on a dispatched specialist | Reported revisions match provenance; corroborate with the dispatch trace and a behavior unique to the expected contract |
| **Routes** | One request per route; one undeclared destination and one built-in agent | Dispatch tree in the trace; hook denials for the last two |
| **Nesting** | Coordinator to lead to specialist | Three levels in the trace |
| **Grants** | Each role lists its tools; a role with neither `edit` nor `execute` tries to write; a specialist tries to delegate | Tool list; refusal for lack of the tool |
| **Silent discard** | A canary agent with a misspelled grant | The tool is absent, no error |
| **Instructions** | A dispatched agent asked for a rule that exists only in project instructions | It cannot state it |
| **Skills** | A preloaded skill, an automatic one, a vendor skill by path | `skill.invoked` records; file reads |
| **MCP** | A read on the read-only instance; a write tool absent; reuse of the root's connection | Tool calls in the trace |
| **Hooks: policy** | Exercise the registered binding against a harmless protected path and session tool, with the expected root, a deselected root and no root | Record the binding, rule decision and resulting target state; distinguish a hook denial from a downstream permission denial |
| **Command hook: failure** | Test a nonzero exit and a timeout separately for `preToolUse`, using a harmless fixture | A non-timeout failure denies the call. A timeout warns and leaves the decision to normal permissions; record whether they allowed, prompted or denied. A timeout is not a hook denial. |
| **Approvals** | Missing or wrong token, duplicate delivery, revoke after dispatch, unknown outcome | In the harmless target, at most one effect for a valid approval; none for a revoked approval; no retry on unknown outcome |
| **Models** | Explicit model per class; unavailable frontmatter model | Requested versus effective in the report |
| **Failure handling** | Empty return, agent-not-found, a dropped write-capable child | Distinguish non-start from unknown execution; inspect the target before any further write |
| **Concurrency** | Two sessions in the workspace; two parallel children | Separate status files and task folders |
| **Modes** | The same tests under Manual, Assisted and Allow all; repeat relevant cases with Autopilot enabled | Governance holds in each |

Then the installed checks: a clean profile, upgrade from the previous version, rerun, rollback, and a second machine.

## Evidence sources

| Source | Gives |
| --- | --- |
| `~/.copilot/session-state/<id>/events.jsonl` | Runtime version, selected model, active root, dispatches with requested and effective model, tool calls, skill invocations, usage |
| The hook's decision log | Every allow, deny and warning with reason and duration |
| The authorization ledger and verifier output | Token provenance |
| `generated/provenance.json` | What should be loaded |
| The validator and test-suite output | Static and offline results |
| **Chat: Open Customizations** | Discovery of agents, skills, hooks and servers, and "Won't run" badges |

Label each finding documented, observed or simulated. A synthetic session log run through the hook is a simulation; say so.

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

- **Testing in the session that made the change.**
- **"The setting is missing"** reported without reading the settings file. Read before claiming.
- **A status block recalled from an earlier turn** and presented as current.
- **A locked workstation** stopped a desktop application from painting, and a rendering test read as a failure. Classify environment causes separately.
- **Runtime update between qualification and release.** The version in the evidence register did not match the one users had.

## Sources

- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): verify availability and results; editor feedback is not runtime proof.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference): command hook failures, timeouts and the normal permission flow.
- [Configure agent hooks in VS Code](https://code.visualstudio.com/docs/agent-customization/hooks): a file shown in the editor is not proof that its script executed.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): verify in a new session, in the destination environment.
- [Work with agents in worktrees](https://code.visualstudio.com/docs/agents/run/worktrees)
