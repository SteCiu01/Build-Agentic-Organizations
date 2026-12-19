---
name: copilot-harness-foundations
description: Understand what the GitHub Copilot harness in VS Code is and what an agent organization can rely on - session target, Agent Host, native file locations, what loads at session start, folder versus worktree isolation, trust, and which mechanisms are enforced versus advisory. Use before building or reviewing any organization on the Copilot harness, or when behavior differs between sessions.
---

# Copilot harness foundations

Every other skill in this folder assumes the facts on this page. Statements marked **documented** come from the VS Code or GitHub documentation linked at the end. Statements marked **observed** come from qualifying a large organization (more than fifty agents) on Copilot runtime 1.0.x in VS Code in late 2026. Verify them on your version.

## What the harness is

The harness is the software that runs an agent session: it prepares the model's context, coordinates tool calls and approvals, and keeps session state. In VS Code you choose it with the **Session Target** control before the first prompt.

| Term | Meaning |
| --- | --- |
| **Copilot harness** | The shared runtime (Copilot SDK) used by VS Code, GitHub Copilot CLI and the GitHub Copilot app |
| **Local harness** | The older editor-specific implementation. Deprecated; Microsoft plans to remove it in February 2027. "Local" is its name, not a statement about where code runs. |
| **Agent Host** | The process that runs Copilot sessions. Sessions outlive the editor window while the application stays running. |
| **Root** | The agent the human selected for the conversation. Everything else is dispatched. |

Changing the model, the agent or the window does not change the harness. Selecting a Claude model inside a Copilot session is still the Copilot harness.

## Where an organization lives

![Where an organization lives in the Copilot harness](../../../assets/copilot-harness-map.png)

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

## What holds, and how strongly

| Mechanism | Strength |
| --- | --- |
| `tools` list in an agent file | **Enforced** tool visibility. An agent without the `agent` tool cannot delegate. *(observed)* |
| No `edit` while `execute` is granted | **Not a write restriction.** The edit tools are absent; a shell can still write. Behavioral, plus whatever a hook recognizes. |
| `tools` list of a server in `.mcp.json` | **Enforced**: only listed tools exist for the session *(documented)* |
| A server started in read-only mode | **Enforced** by the server, independent of the agent |
| Permission level, sandbox, administrator policy | **Enforced** by the runtime and the operating system *(documented)* |
| `preToolUse` hook | **Defense in depth.** A command hook error denies the call; a timeout lets it through to normal permissions. *(documented)* |
| Agent body, embedded contract, instructions files | **Behavioral.** Holds while the model follows it. |
| `agents:` allowlist in frontmatter | **Not part of the Copilot schema.** Do not rely on it. *(documented)* |

Write this table into your own organization's documentation, with your mechanisms in it.

## Session facts to design around

- **Definitions load at session start.** After changing agents, hooks or MCP configuration, open a new session. A running session keeps what it loaded. *(observed)*
- **Delegation is native.** The runtime's `task` tool dispatches custom agents, and a dispatched agent that holds the `agent` tool can dispatch again. No editor setting is involved. *(`task` documented; nesting observed)*
- **Only the root meets the human.** In the sessions observed, dispatched agents could not ask a question, answer a sign-in or receive an approval. Design the approval flow around that, and re-check it after a runtime update. *(observed)*
- **Project instructions reach the root.** `.github/copilot-instructions.md` did not reach dispatched agents in the sessions observed. Treat it as orientation for the selected agent and put binding rules in every agent body, which holds whichever way a later version behaves. *(observed)*
- **Unknown tool names are ignored.** A misspelled or unavailable grant produces no error. The agent simply lacks the tool. *(documented)*
- **The custom agent can be deselected mid-session.** The conversation continues with the default agent and none of your contract. Decide what governance does then. *(observed)*
- **Session records exist.** Each session keeps an event log under `~/.copilot/session-state/<id>/`. Its format is undocumented and useful. See [copilot-session-qualification](../copilot-session-qualification/SKILL.md). *(observed)*

## Isolation and trust

- **Folder isolation** applies edits to the open workspace. **Worktree isolation** gives the session a separate working directory based on committed state. A worktree is not a security boundary, and it does not contain uncommitted or ignored files. If your hook registration or local settings are excluded from version control, a worktree session runs without them. Pick one supported mode and state it. *(isolation documented; the consequence observed)*
- **Workspace trust** gates repository hooks: they need a trusted working folder. *(documented)*
- **Runtime folder trust** is separate. It is the `trustedFolders` list in the Copilot home's `config.json` *(documented)*. The Copilot runtime loaded workspace `.mcp.json` only for a folder in that list, and subfolders inherited that trust. Trust exactly the workspace root, by an explicit owner action, never from an agent. *(observed)*
- **Sandboxing** limits file system and network access at operating-system level and is the place for a real boundary. *(documented)*

## Permission levels and Autopilot

A Copilot session runs at **Manual**, **Assisted** or **Allow all** permissions. **Autopilot** is a mode that keeps the agent working; it is not a permission level. None of them is the organization's authorization: approving a tool call is not approving a deletion. See [copilot-approvals-and-authorization](../copilot-approvals-and-authorization/SKILL.md).

## Checks

- The session target shows Copilot, and the status output names the runtime version.
- Each building block appears in **Chat: Open Customizations** from a native location, without file errors.
- A new session after a regeneration shows the new configuration revision; the old session does not.

## Sources

- [Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses) · [Choose an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses)
- [Move from the Local to the Copilot harness](https://code.visualstudio.com/docs/agents/run/move-to-copilot)
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference) · [Custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference)
- [Manage approvals and permissions](https://code.visualstudio.com/docs/agents/run/approvals) · [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference)
- [Copilot customization cheat sheet](https://docs.github.com/en/copilot/reference/customization-cheat-sheet)
