# Copilot Hooks And Governance: reference details

Use with [copilot-hooks-and-governance](../SKILL.md). The core skill defines the operating rules; these sections retain the detailed reference material.

## Configuration

A standalone hook file is JSON, version 1:

```json
{
  "version": 1,
  "hooks": {
    "sessionStart":        [{ "type": "command", "powershell": "<cmd> -Event sessionStart",        "bash": "<cmd> sessionStart",        "timeoutSec": 15 }],
    "userPromptSubmitted": [{ "type": "command", "powershell": "<cmd> -Event userPromptSubmitted", "bash": "<cmd> userPromptSubmitted", "timeoutSec": 10 }],
    "preToolUse":          [{ "type": "command", "powershell": "<cmd> -Event preToolUse",          "bash": "<cmd> preToolUse",          "timeoutSec": 10 }]
  }
}
```

| Source | Location |
| --- | --- |
| Repository | `.github/hooks/*.json` |
| User | `~/.copilot/hooks/*.json` |
| Inline, repository | `hooks` in `.github/copilot/settings.json` or `settings.local.json`; also `.claude/settings.json` |
| Inline, user | `hooks` in `~/.copilot/settings.json` |
| Agent-scoped | `hooks` in a custom agent's frontmatter |
| Plugin, policy | With the plugin; machine-wide policy directories |

Facts to design around, all documented:

- Hooks from **all** sources run together. A repository hook does not replace a user or plugin hook.
- Repository hooks need a **trusted** working folder. `chat.useHooks` (a User setting) switches repository and agent hooks off; it does not stop user, plugin or policy hooks.
- `command` is the cross-platform fallback; `bash` and `powershell` are per platform. Default timeout 30 seconds; use `timeoutSec`.
- The event payload arrives as **JSON on stdin**. The hook writes **one JSON object on stdout**. Anything else on stdout invalidates the output. Diagnostics go to stderr.
- **The event name selects the payload format.** `preToolUse` gives camelCase (`toolName`, `toolArgs`, `sessionId`). `PreToolUse` gives snake_case and Claude-style tool names (`Bash`, `Read`, `Edit`). Pick one and write the script for it.


## Events an organization uses

| Event | Fires | A governance hook uses it to |
| --- | --- | --- |
| `sessionStart` | New or resumed session | Log, add short context (`additionalContext`) |
| `userPromptSubmitted` | Before a prompt reaches the model | Check that the active root is legitimate and log it. Blocking the turn from a command hook was observed to work but is not documented: see the note below. |
| `preToolUse` | Before each tool call, including calls made inside subagents | Allow, deny or modify the call |
| `postToolUse` | After a successful tool call | Add context, record. Cannot undo. |
| `subagentStart` | A subagent is created | Prepend context to its first message. Cannot block. |
| `subagentStop`, `agentStop` | A subagent or the main agent finishes | Force another turn, for example when the result block is missing |
| `preCompact`, `sessionEnd` | Before compaction; at termination | Save state, clean up |

Hooks that fire inside a subagent carry `agentId`, `agentType` and `parentAgentId`.

**Prompt blocking is version-dependent.** Returning `{ "decision": "block", "reason": "..." }` from a `userPromptSubmitted` command hook stopped the turn in editor chat on runtime 1.0.x, and `additionalContext` on the same event reached the model *(observed)*. The GitHub reference says the output of a config-file `userPromptSubmitted` command hook is dropped *(documented)*. Treat the prompt check as a convenience that may stop working after an update, and put every rule that matters on `preToolUse`, whose deny decision is documented.

**Payload shapes move.** `toolArgs` is typed as unknown in the reference and has been seen both as an object and as a JSON string. Tool names (`create`, `edit`, `apply_patch`, the shell tool) are the runtime's and can change. Record the runtime version a hook was written for and re-run its offline tests after every update.


## Modes and recovery

| Mode | Behavior |
| --- | --- |
| `observe` | Log decisions only. Never block. Start here. |
| `warn` | Visible warning on prompts through `additionalContext`. Tool-time warnings are log-only. |
| `enforce` | Deny recognized calls on failed checks when the hook is bound and returns a timely decision; block prompts only where the runtime honors it |

- The owner switches mode or removes the hook from a terminal with an installer script. Agents other than maintenance are denied that script.
- An **engineering window** (hours, expiring) permits sessions with no custom agent, for work on the organization itself. An **engineering session** exempts one session id.
- Write absolute paths into the hook command at install time. The working directory of a hook is not guaranteed to be where you expect.
- On Windows, bind a PowerShell hook as `powershell -NoProfile -ExecutionPolicy RemoteSigned -File "<absolute path>" -Event <event>`. The policy applies to that one process. Local unsigned scripts run, a script that carries a Mark of the Web is refused, and a policy set by Group Policy always wins. A refused script exits non-zero, so every tool call is denied. Report the exact error to the owner, who verifies and unblocks the file. Never switch to `Bypass` or `Unrestricted` to get past it.
