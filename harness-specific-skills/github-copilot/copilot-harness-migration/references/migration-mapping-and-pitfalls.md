# Copilot Harness Migration: reference details

Use with [copilot-harness-migration](../SKILL.md). The core skill defines the operating rules; these sections retain the detailed reference material.

## What actually changes

The architecture carries over unchanged: roles, ownership, routes, the work order and result protocol, approval tokens, one writer per artifact. What changes is every mechanism underneath.

| Area | Local harness | Copilot harness | Action |
| --- | --- | --- | --- |
| **Delegation tool** | `agent/runSubagent` | Native `task`, granted by the `agent` alias | Remove references to `runSubagent` in tools and in body text |
| **Nesting** | Off by default; `chat.subagents.allowInvocationsFromSubagents`, depth five | Provided by the runtime | Remove the setting from the organization's requirements and from any shipped workspace file |
| **Destination allowlist** | `agents: [...]` enforced with the `agent` tool | No such field in the Copilot schema | Stop relying on it and remove it. Withhold `agent` from roles that must not dispatch; generate a delegation map into the body; enforce routes with a hook route guard ([copilot-hooks-and-governance](../../copilot-hooks-and-governance/SKILL.md)). |
| **Handoffs** | `handoffs:` frontmatter buttons, `send: false` drafts | `request_agent_handoff` tool behind `chat.agentHost.handoffs.enabled`; top-level interactive chats only; always sends | Replace each handoff with a `task` route, or rewrite it as tool instructions in the body |
| **Tool names** | Editor tool names, user-defined tool sets | Runtime aliases and qualified names; tool sets unsupported | Rebuild every `tools` list from the Copilot session's inventory |
| **MCP grants** | `'<server>/*'` keyed on `.vscode/mcp.json` keys or extension display names | `<server name>/<tool>` keyed on the session's server names | Regrant, with exact tools |
| **MCP config** | `.vscode/mcp.json`, top-level `servers`, `${input:}`, `envFile`, `${env:NAME}` | Workspace-root `.mcp.json`, top-level `mcpServers`, per-server `tools`, `${NAME}` | Migrate, then replace `tools: ["*"]` with exact names |
| **Skills** | `chat.agentSkillsLocations` plus native folders | Native folders; the setting is deprecated | Move house skills to `.github/skills`; read vendor catalogs by path |
| **Prompt files** | `*.prompt.md` | Not loaded | Convert to skills; rebuild any agent, model or tools selection the prompt carried |
| **User agents and instructions** | VS Code profile storage | `~/.copilot/agents`, `~/.copilot/instructions` | Move |
| **Agent body references** | `#file:`, `#tool:` | Markdown links; `tools` frontmatter | Rewrite |
| **Model field** | `<name> (<vendor>)` display names | Runtime model ids | Rewrite, or better, move ids into a policy file |
| **Hooks** | PascalCase events, `tool_name` / `tool_input`, nested `hookSpecificOutput`, exit 2 blocks | camelCase events, `toolName` / `toolArgs`, top-level `permissionDecision`, errors deny, timeouts fall through | Rewrite configuration **and** scripts |
| **Session tie** | Session ends with the editor window | Runs in the Agent Host, survives the window | Review anything that assumed the window |

Do not rely on legacy `handoffs` for Copilot runtime routing: prefer explicit routes; optional legacy translation is not delegation enforcement. Other fields the Copilot editor schema rejects are `agents`, `argument-hint`, `advancedOptions`. Fields it accepts but VS Code does not forward to the runtime: `model-policy`, `mcp-servers`, `github`, `deferred-tool-loading`, `strict-tools-list`, `include-custom-instructions`.


## New things Copilot gives you

Migration is also the moment to use what Local could not do:

| Capability | Use |
| --- | --- |
| `preToolUse` hooks that see every tool call, including inside subagents | Real runtime governance instead of advisory structure checks |
| `skills:` in agent frontmatter | Preload a role's house skill |
| A model on the dispatch call, and a session log with the effective model | A model policy you can verify |
| Per-server `tools` in `.mcp.json` | A second, enforced layer of tool restriction |
| Sandboxing and administrator policy enforced by the runtime | A real boundary |
| The same files read by the CLI and the app | One organization, several clients |


## Hook migration in detail

Hooks have no automatic conversion. A file can load in Copilot while its script reads the wrong fields.

| Local | Copilot |
| --- | --- |
| `PreToolUse` | `preToolUse` |
| `UserPromptSubmit` | `userPromptSubmitted` |
| `PostToolUse` | `postToolUse` (failures go to `postToolUseFailure`) |
| `Stop` | `agentStop` (not `sessionEnd`) |
| `tool_name`, `tool_input`, `tool_use_id` | `toolName`, `toolArgs` |
| `session_id`, ISO timestamp | `sessionId`, epoch-millisecond timestamp |
| `hookSpecificOutput.permissionDecision` | top-level `permissionDecision`, `permissionDecisionReason` |
| `updatedInput` | `modifiedArgs` |
| Exit code 2 blocks, other non-zero warns | Any error or non-zero exit denies a command `preToolUse`; a timeout falls through |
| `timeout` preferred | `timeoutSec` preferred |
| `windows` / `linux` / `osx` overrides | `powershell` / `bash`, with `command` as fallback |
| Matchers ignored | Matchers applied |

Keeping the PascalCase event name selects a compatibility payload with snake_case fields and Claude-style tool names. That is a third contract, not the old one. Choose camelCase for new work.

Tool names differ as well. Log the names a Copilot session actually sends before writing any rule that matches on them.


## Pitfalls

Seen while migrating a large organization:

- **"It loads, so it works."** Agents appeared in the picker with Local frontmatter. The allowlist restricted nothing, and grants under the old names resolved to nothing.
- **Leads could not reach workers on Local** because the nesting setting applied per window and a window opened from a saved workspace file ignored the folder's settings. On Copilot the problem disappears, and the workaround should be deleted, not carried over.
- **A body said one thing and the allowlist another.** With no allowlist in Copilot, the body is the routing source. Generate it.
- **Extension server names changed** between the two harnesses and between versions. Detect them.
- **A legacy handoff button** to the maintenance lead was replaced by a route, because handoffs are not offered in unattended sessions.

Called out in the documentation:

- **A password input on an MCP server does not migrate.** Do not paste the secret into the file. Use an environment variable provided by an approved mechanism, or OAuth.
- **A previously ignored hook file can become active.** Local discovery settings that kept a file out do not configure Copilot.
- **Original and migrated copies do not synchronize.** Never leave both active.
