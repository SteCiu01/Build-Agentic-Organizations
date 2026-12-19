# Copilot session qualification: detailed references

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

## Pitfalls seen in practice

- **Testing in the session that made the change.**
- **"The setting is missing"** reported without reading the settings file. Read before claiming.
- **A status block recalled from an earlier turn** and presented as current.
- **A locked workstation** stopped a desktop application from painting, and a rendering test read as a failure. Classify environment causes separately.
- **Runtime update between qualification and release.** The version in the evidence register did not match the one users had.

