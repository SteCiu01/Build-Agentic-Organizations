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
- If nothing comes back, run the same command once in a new terminal. Then read the session's own status file. If that does not exist, the script did not run: say so.
- A block older than about an hour is stale. Re-run; never present an old block as current.
- Do not probe MCP servers at startup. Installed is not callable.
- If `RUNTIME` names a different active root, tell the human the custom agent was deselected.
- If `ORG` reports drift or unapplied servers, relay it in one line. Grants to an unapplied server resolve to nothing in this session.
- Never block the human behind the status. If the script fails, say so and carry on.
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
| **Identity** | Contract check on the root and on a dispatched specialist | Same revisions, no file read |
| **Routes** | One request per route; one undeclared destination and one built-in agent | Dispatch tree in the trace; hook denials for the last two |
| **Nesting** | Coordinator to lead to specialist | Three levels in the trace |
| **Grants** | Each role lists its tools; a role with neither `edit` nor `execute` tries to write; a specialist tries to delegate | Tool list; refusal for lack of the tool |
| **Silent discard** | A canary agent with a misspelled grant | The tool is absent, no error |
| **Instructions** | A dispatched agent asked for a rule that exists only in project instructions | It cannot state it |
| **Skills** | A preloaded skill, an automatic one, a vendor skill by path | `skill.invoked` records; file reads |
| **MCP** | A read on the read-only instance; a write tool absent; reuse of the root's connection | Tool calls in the trace |
| **Hooks** | Registered binding run as written; protected-path write, session tool, deselected agent, no agent, crash, timeout | Binding execution record; decision log; chat shows "blocked by hooks" |
| **Approvals** | Missing token, reply without id, approve, reuse, wrong target | Ledger; verification output |
| **Models** | Explicit model per class; unavailable frontmatter model | Requested versus effective in the report |
| **Failure handling** | Empty return, agent-not-found, a dropped write-capable child | One re-dispatch; state inspected first |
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
- Isolation: **Folder**, at the workspace root. A worktree lacks ignored files, such as a machine-local hook registration, so custom agents there run ungoverned. Warn; nothing enforces it.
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
- [Configure agent hooks in VS Code](https://code.visualstudio.com/docs/agent-customization/hooks): a file shown in the editor is not proof that its script executed.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): verify in a new session, in the destination environment.
- [Work with agents in worktrees](https://code.visualstudio.com/docs/agents/run/worktrees)
