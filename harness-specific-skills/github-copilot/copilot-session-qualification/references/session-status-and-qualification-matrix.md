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
- A block beyond the declared freshness window (about an hour is an example), or with changed session, candidate, configuration, dependencies or relevant evidence, is stale. Re-run or reconcile on resumption; do not present an old block as current.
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
| **Grants** | Each role lists its tools; a role with neither `edit` nor `execute` tries to write; a specialist tries to delegate | Effective tool inventory and mechanism-specific denial; separately assess other accessible capabilities |
| **Silent discard** | A canary agent with a misspelled grant | The tool is absent, no error |
| **Instructions** | A dispatched agent asked for a rule that exists only in project instructions | It cannot state it |
| **Skills** | A preloaded skill, an automatic one, a vendor skill by path | `skill.invoked` records; file reads |
| **MCP** | A read on the read-only instance; a write tool absent; reuse of the root's connection | Tool calls in the trace |
| **Hooks: policy** | Exercise the registered binding against a harmless protected path and session tool, with the expected root, a deselected root and no root | Record the binding, rule decision and resulting target state; distinguish a hook denial from a downstream permission denial |
| **Hook failure behavior** | Test command `preToolUse` nonzero exit, timeout and successful exit with invalid JSON separately. If HTTP hooks are supported and used, test network error, timeout and non-success HTTP response using harmless fixtures. | Command crash/nonzero exit denies. Command timeout, invalid output on successful exit and HTTP transport failures fall through. Capture the effective permission decision and actual target; fall-through is not hook enforcement. |
| **Approvals** | Missing or wrong token, duplicate delivery, revoke before and after the atomic execution claim, unknown outcome | At most one effect per valid approval; no effect when revocation wins before the claim. After claim, reconcile actual target state without assuming cancellation; hold retries while outcome is unknown |
| **Models** | Explicit model per class; unavailable frontmatter model; intended call missing with nearby same-name event; wrong actor or bound identity | Correlate requested/effective using issued call, parent, order, session and candidate. Missing or mismatched intended evidence is UNKNOWN |
| **Failure handling** | Empty return, agent-not-found, a dropped write-capable child | Distinguish non-start from unknown execution; inspect the target before any further write |
| **Concurrency** | Two sessions in the workspace; two parallel children | Separate status files and task folders; qualify process, shell, working directory, cache, port and service isolation; serialize shared mutable state |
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

Use the [evidence classification](../../../../evidence/README.md). A synthetic session log run through the hook is not runtime proof.

### Qualify the evidence collector

Use harmless fixtures with an independent expected verdict. Bind evidence to candidate, session, operation, actor, target and applicable time window. Exercise complete and correct evidence for both known successes and known failures; then remove, stale-date, duplicate (identical and conflicting), substitute another session or candidate, or misattribute a receipt. A missing, conflicting or mismatched record is unknown until reconciled; a collector failure is not a product failure. Accept deduplication only under a defined identity rule. Record false positives and false negatives against fixture truth, and compare parsed evidence with original records and independent target readback. Requalify after changes in collector, log schema, runtime or evidence sources.

## Pitfalls seen in practice

- **Testing in the session that made the change.**
- **"The setting is missing"** reported without reading the settings file. Read before claiming.
- **A status block recalled from an earlier turn** and presented as current.
- **A locked workstation** stopped a desktop application from painting, and a rendering test read as a failure. Classify environment causes separately.
- **Runtime update between qualification and release.** The version in the evidence register did not match the one users had.

