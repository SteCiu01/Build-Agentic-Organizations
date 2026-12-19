---
name: copilot-hooks-and-governance
description: Build runtime governance for an organization on the Copilot harness with hooks - file format, sources, events and payloads, decisions, exact failure behavior, and a governance hook that checks root identity, enforces routes, protects the organization's files, guards coordinator writes and gates token-requiring operations, with observe, warn and enforce modes. Use when instructions alone are not enough, when writing or migrating a Copilot hook, or when assessing what a hook really guarantees.
---

# Copilot hooks and governance

General practice is in [governance-and-authorization](../../../general-skills/governance-and-authorization/SKILL.md). This skill is the Copilot implementation of its second layer.

A hook is a command the runtime runs at a lifecycle event, without the model asking for it. A registered, supported `preToolUse` hook can inspect the tool calls delivered to it before the call proceeds; qualify the binding and coverage before relying on its decisions.

## Configuration

Use version-1 JSON with explicit events, cross-platform or OS-specific commands and `timeoutSec`. All hook sources run together. Repository hooks need trusted workspace folders; `chat.useHooks` disables repository and agent hooks, not user/plugin/policy hooks. Read JSON on stdin; emit one JSON object on stdout, diagnostics on stderr. Choose event naming explicitly: camelCase and PascalCase produce different payload contracts. Before installing or editing hook registration, consult [the detailed reference](references/hook-configuration-and-events.md#configuration) for the exact source table, schema example and event payload details.

## Events an organization uses

Use `sessionStart` for context/logging and `userPromptSubmitted` for root identity checks; put binding denies on `preToolUse` (includes calls inside subagents). `postToolUse` records outcomes but cannot undo them. `subagentStart` can add context, not block creation; stop events may request another turn. `preCompact` and `sessionEnd` preserve state/cleanup. Do not rely on prompt blocking: observed 1.0.x behavior conflicts with documented output handling, so enforce on `preToolUse`. Record runtime versions; payload shapes and tool names change, and `toolArgs` has appeared as both JSON object and string. Read [the detailed reference](references/hook-configuration-and-events.md#events-an-organization-uses) when writing event handlers or qualifying runtime changes.

## Decisions and failure behavior

For `preToolUse`, write a top-level decision:

```json
{ "permissionDecision": "deny", "permissionDecisionReason": "Protected path: .github/agents/" }
```

- `{}` means no decision. It is not an approval.
- `deny` needs a reason. The agent sees it.
- `ask` needs someone to ask. In Autopilot and in non-interactive runs it is denied.
- `allow` approves the call from the hook. A governance hook should not return it: return `{}` and let the normal permission flow decide.

**Failure behavior, as documented:**

| Case | Result for a command `preToolUse` hook |
| --- | --- |
| Crash or non-zero exit | The tool call is **denied** |
| **Timeout** | The call **proceeds** through normal permissions, with a warning |
| Output that is not valid JSON | Treated as no output |

A timed-out hook is not a denial: ordinary runtime permissions still apply. Keep a decision budget well inside the timeout, measure every decision, and say in your documentation that the hook is defense in depth and not a security boundary. For a real boundary use the sandbox, service permissions and file-system permissions.

## A governance hook: what to check

One script handles all three events and reads its policy from a JSON file, so behavior changes without editing code. The design below is the one the observations come from; the reference skeleton is a simplified illustration of it. Each rule exists only where code implements it: a line in the policy file that no code reads protects nothing.

**1. Identity.** The active root must be one of the organization's selectable agents.

| Session state | Decision in enforce mode |
| --- | --- |
| A legitimate custom agent is selected | Governed, allowed |
| The custom agent was deselected | Tools limited to read-only ones; prompt blocked where the runtime honors it |
| No custom agent was ever selected | Same, unless an engineering window is open |
| A registered engineering session | Ungoverned, allowed until it expires |

**2. Guard.**

- **Protected paths.** Agent files, the organization's sources, hooks, instructions, skills, `AGENTS.md`, `.mcp.json`, `.vscode/mcp.json`, `.github/copilot/`, `.claude/` and the tool inventory are writable only by the maintenance team. Repository settings files are on the list because their hook entries take effect without a trust check. This guard sees file tools. Shell writes to these paths are recognized only if you add patterns for them, and then only in the forms the patterns cover, so pair it with file permissions or review of changes to those paths where it matters.
- **Route guard.** On a `task` call, read the destination from the arguments (`agent_type` on runtime 1.0.73) and deny it unless it is in the caller's generated route record. This includes the runtime's built-in agents, such as `explore`, which run without the organization's contract. Deny a dispatch whose destination cannot be read. This is a defense-in-depth route check for the qualified native mechanism, not the same guarantee as Local's `agents:` list; the delegation map in the body stays as the instruction. In a fresh session the guard allowed a declared route and denied both an undeclared custom agent and `explore`. *(observed)*
- **Session orchestration.** Deny tools that create sessions or send cross-session messages from governed agents.
- **Coordinator write guard.** A lead, selected or dispatched, may write with file tools only into an open task folder, and recognizable shell writes to product artifacts are denied. Unrecognized shell writes are not: for a coordinator or lead that holds `execute`, "does not write product files" remains a behavioral rule with this guard as a net under it.
- **Runtime state.** Deny writes to the runtime's user configuration and commands that set allow-all or trust options. Protect both the effective `COPILOT_HOME` and the default `~/.copilot`: a runtime started with the other value reads the other one.

**3. Authorization gate.** Operations the policy recognizes as token-requiring are denied unless the task folder's authorization ledger holds a matching token whose provenance verifies against the owner's own messages. See [copilot-approvals-and-authorization](../copilot-approvals-and-authorization/SKILL.md).

**4. Runtime version.** If the runtime is not on the qualified list, add a visible `RECERTIFY` notice and keep every check running.

Policy shape and a script skeleton are in [references/governance-hook.md](references/governance-hook.md). The skeleton is illustrative and incomplete by design: it shows the control flow, names the six functions you have to write, and says which policy fields it reads and which it does not.

## Modes and recovery

Start in `observe` (log only), use `warn` (prompt warning, tool-time log only), then `enforce` when qualified. Only the owner switches modes or removes the hook; maintenance-only access to the installer. Engineering windows expire and permit sessions without a custom agent only for work on the organization itself; a registered engineering session exempts one exact session. Use absolute command paths. When installing on Windows or recovering a refused script, follow [the detailed reference](references/hook-configuration-and-events.md#modes-and-recovery); never switch execution policy to `Bypass` or `Unrestricted`.

## Known limits

Write these next to the hook, in the policy file itself. All observed.

- The **first** `userPromptSubmitted` of a session can fire before the session log exists. Identity is then enforced at the first tool call.
- A resumed session can skip the prompt hook. `preToolUse` still covers it.
- **Shell inspection is best effort.** A command built at run time, held in a variable, run from a script file, sent through another interpreter, or nested more than one wrapper deep is not recognized. Encoded commands can be denied outright.
- **Prompt blocking is undocumented** for command hooks, as noted above.
- A dispatched agent's identity came from the session event log, whose format is undocumented.
- The ledger and session log are mutable and not cryptographic. Treat them as corroborating evidence, not proof of identity or authorization; qualify the collector and bind receipts to the actual verified effect.
- A worktree session lacks ignored files, including a machine-local hook registration.
- `warn` has no visible channel at tool time.

## Agent-scoped hooks

A `hooks` map in an agent's frontmatter runs only while that agent is active, in addition to other hooks. It needs every folder of the session trusted, and it does not run for remote or organization-hosted agent definitions. A scoped `Stop` hook on a subagent runs at `SubagentStop`. Verify that it fires; an agent listed without warnings proves nothing.

## Testing a hook

1. **Offline.** Feed the script recorded or synthetic event JSON on stdin for every rule, in all three modes, including malformed input. Check the exit code and the exact stdout.
2. **Timing.** Measure decisions against the budget.
3. **Binding.** Run every command registered in the hook file exactly as written, the way the runtime starts it, with event JSON on stdin. On runtime 1.0.73 under Windows the observed form was `powershell.exe -nop -nol -c "<registered command>"`. Confirm that a deny case actually prints a deny decision. Record the result with hashes of the hook file and the script. A passing offline test of the script does not prove that the registered command starts: quoting, paths and the execution policy fail here.
4. **Live.** In a disposable workspace: a protected-path write, a denied shell command, a declared route, an undeclared route and a built-in agent, a deselected agent, a session with no agent, an approved and an unapproved gated operation.
5. **Failure.** Make the script crash and make it hang. Confirm deny on crash and fall-through on timeout.
6. **Sources.** Check **Chat: Open Customizations** > **Hooks** for a "Won't run" badge and for duplicate hooks from user or plugin sources.

## Sources

- [Configure agent hooks in VS Code](https://code.visualstudio.com/docs/agent-customization/hooks): sources, trust, control, troubleshooting.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference): events, payloads, decision control, fail-closed errors and fail-open timeouts.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): Local versus Copilot hook contracts.
