---
name: copilot-harness-migration
description: Migrate an existing agent organization from the deprecated VS Code Local harness to the Copilot harness - inventory, an item-by-item mapping for delegation, agent frontmatter, tool names, MCP configuration, skills, prompt files, instructions, hooks and settings, a canary procedure and retirement of the old setup. Use when an organization built with runSubagent, agents allowlists, handoffs, .vscode/mcp.json or chat.agentSkillsLocations must run on the Copilot harness ahead of Local's planned removal in February 2027.
---

# Local to Copilot harness migration

Microsoft has deprecated the Local harness and plans to remove it in **February 2027**. Selecting **Copilot** as the session target converts nothing by itself: an organization written for Local will load, look plausible, and behave differently. This skill is the path from one to the other.

If you are starting a new organization on Copilot, skip this and begin with [copilot-harness-foundations](../copilot-harness-foundations/SKILL.md).

![From the Local harness to the Copilot harness](../../../assets/local-to-copilot-migration.png)

## What actually changes

The architecture carries over unchanged: roles, ownership, routes, the work order and result protocol, approval tokens, one writer per artifact. What changes is every mechanism underneath.

| Area | Local harness | Copilot harness | Action |
| --- | --- | --- | --- |
| **Delegation tool** | `agent/runSubagent` | Native `task`, granted by the `agent` alias | Remove references to `runSubagent` in tools and in body text |
| **Nesting** | Off by default; `chat.subagents.allowInvocationsFromSubagents`, depth five | Provided by the runtime | Remove the setting from the organization's requirements and from any shipped workspace file |
| **Destination allowlist** | `agents: [...]` enforced with the `agent` tool | No such field in the Copilot schema | Stop relying on it and remove it. Withhold `agent` from roles that must not dispatch; generate a delegation map into the body; enforce routes with a hook route guard ([copilot-hooks-and-governance](../copilot-hooks-and-governance/SKILL.md)). |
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

## Procedure

### 1. Baseline

- Commit or back up the workspace, user settings and any profile-stored agents and instructions.
- Record the running VS Code and extension versions.
- Choose three to five representative tasks that work today: a question, a one-owner change, a multi-level delegation, a refused action, an approval. Record the expected result, the tools used and the approvals asked.

### 2. Inventory

List everything the organization uses, including what is easy to forget:

- agent files, with every frontmatter field and every tool name;
- instruction files, prompt files, chat modes;
- skills and every entry of `chat.agentSkillsLocations`, workspace and user;
- `.vscode/mcp.json`, profile `mcp.json`, extension-provided servers, any `${input:...}`;
- hooks in files, settings, agents and plugins, with their scripts, and which are disabled;
- settings the organization requires, especially the nesting setting and any workspace file that exists only to carry it;
- text in agent bodies and documents that names a Local mechanism.

Then open **Chat: Open Customizations** > **Migrations** with Copilot selected, and compare its list with yours.

### 3. Map

Mark every item keep, convert, replace, retire or unknown, using the table above. Decide the unknowns by test, in the canary.

### 4. Build in a canary

Work in a copy of the workspace, never in the live one.

1. Create the source layout of [copilot-organization-as-code](../copilot-organization-as-code/SKILL.md) and move the shared contract out of the agent files into it.
2. Regenerate agents with Copilot frontmatter: no `agents`, no `handoffs`, exact tools, `model` only on dispatched roles.
3. Rebuild grants from a **Copilot session's** tool inventory. Do not translate names by guesswork. In the qualified organization `search` became `grep` and `glob`, and every MCP grant changed.
4. Migrate MCP servers to `.mcp.json`. Review what the migration could not carry: password inputs, `envFile`, `cwd`, development mode, per-server sandbox settings, disabled state. Replace `tools: ["*"]`.
5. Move skills to native folders. Stop registering vendor catalogs; name their paths in role bodies.
6. Convert prompt files to skills and check each one: conversion adds `disable-model-invocation: true` and drops `agent`, `model` and `tools`.
7. Rewrite hooks. Stage the new configuration as `*.json.disabled` and the new script under a new name until direct tests pass, so the old and the new never run together.
8. Add what Local never had: the governance hook in `observe` mode, the model policy, the session status lines for runtime, governance and trust.
9. Rewrite `AGENTS.md` and `copilot-instructions.md`: supported harness and isolation, no editor setting required, how approvals work.

### 5. Qualify

Run the campaign in [copilot-session-qualification](../copilot-session-qualification/SKILL.md) in new Copilot sessions. Then repeat the baseline tasks and compare result, tool activity and approvals with what you recorded.

Move the hook from `observe` to `enforce` only after reading its log.

### 6. Cut over and retire

- Apply to the live workspace between sessions, and open a new session.
- Check for duplicates: the same hook from user and repository sources, a server in both `.vscode/mcp.json` and `.mcp.json`, a skill in two locations, an agent in the profile and in `~/.copilot/agents`.
- Remove the old settings and files only after the migrated organization passes. Keep the backup until then.
- Write down what Copilot cannot do that Local did, and the decision taken for each.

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

## Checks

Use the [migration checklist](../../../general-skills/organization-lifecycle/references/migration-checklist.md), plus:

1. No agent file contains `agents:`, `handoffs:`, `runSubagent`, `#file:` or `#tool:`.
2. No organization server remains in `.vscode/mcp.json`, and no `.mcp.json` server lists `*`.
3. No requirement on `chat.subagents.allowInvocationsFromSubagents` or `chat.agentSkillsLocations` remains in documents or scripts.
4. The baseline tasks give equivalent results in a new Copilot session without restating guidance.
5. Three-level delegation works with the editor's nesting setting off.
6. The old setup is removed, and the backup is kept until the owner accepts.

## Sources

- [Move from the Local to the Copilot harness](https://code.visualstudio.com/docs/agents/run/move-to-copilot): deprecation, what changes, compatibility checklist.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): migration list, MCP values, prompt conversion, hook contracts and event mapping.
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): harness compatibility of each field.
- [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): Local `runSubagent` versus native delegation.
- [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration): portable versus editor-managed format.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference)
