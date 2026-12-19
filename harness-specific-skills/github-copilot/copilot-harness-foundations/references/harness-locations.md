# Copilot Harness Foundations: reference details

Use with [copilot-harness-foundations](../SKILL.md). The core skill defines the operating rules; these sections retain the detailed reference material.

## Where an organization lives

![Where an organization lives in the Copilot harness](../../../../assets/copilot-harness-map.png)

| Building block | Workspace | User |
| --- | --- | --- |
| Custom agents | `.github/agents/*.agent.md` | `~/.copilot/agents/` |
| Project instructions | `.github/copilot-instructions.md`, `AGENTS.md` | `~/.copilot/copilot-instructions.md` |
| Targeted instructions | `.github/instructions/**/*.instructions.md` | `~/.copilot/instructions/` |
| Skills | `.github/skills/<name>/SKILL.md` | `~/.copilot/skills/` |
| Hooks | `.github/hooks/*.json` | `~/.copilot/hooks/` |
| Hook and other settings | `.github/copilot/settings.json` | `~/.copilot/settings.json` |
| MCP servers | `.mcp.json` at the workspace root | `~/.copilot/mcp-config.json` |

`COPILOT_HOME` replaces `~/.copilot` when set. In a remote or container session, "user" means the machine where the runtime runs.

**Use native locations.** The runtime reads them directly, and the CLI and app read the same files. Editor settings that add search locations (`chat.agentFilesLocations`, `chat.instructionsFilesLocations`) are forwarded by VS Code only. `chat.agentSkillsLocations` is deprecated. `.vscode/mcp.json` is the Local format; eligible entries can be forwarded but the runtime does not read the file.
