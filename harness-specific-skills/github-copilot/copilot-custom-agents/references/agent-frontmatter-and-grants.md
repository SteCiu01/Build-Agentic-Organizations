# Copilot Custom Agents: reference details

Use with [copilot-custom-agents](../SKILL.md). The core skill defines the operating rules; these sections retain the detailed reference material.

## Frontmatter that matters in Copilot

| Field | Use | Notes |
| --- | --- | --- |
| `name` | Display name and **dispatch name** | Other agents invoke it by this exact string. Keep it stable. |
| `description` | What it does and when to use it | Required by the Copilot schema. Coordinators choose from it. |
| `tools` | The tools the role requests | Omitted requests all available tools; `[]` requests no optional tools. Check what the runtime actually exposes. |
| `user-invocable` | Show in the agent picker | Default `true`. `false` hides a dispatched-only role. |
| `disable-model-invocation` | Prevent other agents from invoking it | Default `false`. Leave `false` for anything that must be dispatched. |
| `model` | Preferred model, or an ordered list | First available wins. See [copilot-model-selection](../../copilot-model-selection/SKILL.md). |
| `reasoning-effort` | Initial effort for the selected model | Only where the model supports it |
| `skills` | Skill names to load into the agent's context | Copilot only. See [copilot-skills-and-knowledge](../../copilot-skills-and-knowledge/SKILL.md). |
| `hooks` | Hooks active only while this agent is active | Needs trusted folders. Verify they fire. |
| `target` | `github-copilot` or `vscode` | Changes how the **editor** validates the file, not which harness runs it |

Picker visibility and subagent invocation are separate switches. A hidden agent (`user-invocable: false`) is still invocable by any agent that can delegate.

### Fields to leave out

| Field | Why |
| --- | --- |
| `agents` | A Local-harness allowlist. The Copilot schema does not accept it, so it restricts nothing. Put the delegation map in the body. |
| `handoffs` | Local buttons. Copilot translates them only when an opt-in setting is on, and they never fire inside subagent tasks. |
| `argument-hint`, `advancedOptions` | Local only |
| `mcp-servers`, `github`, `model-policy`, `strict-tools-list`, `deferred-tool-loading`, `include-custom-instructions` | The editor validates them, but VS Code does not forward them when converting the file for the runtime. Configure MCP servers in `.mcp.json`. |
| `infer` | Deprecated. Use the two visibility fields. |

Editor validation is not runtime support. A file with no warnings can still carry a field the runtime never sees.


## The `tools` list

Three kinds of entry:

| Kind | Form | Examples |
| --- | --- | --- |
| **Built-in alias** | bare word | `read`, `edit`, `execute`, `search`, `agent`, `web`, `todo` |
| **MCP tool** | `<server name>/<tool>` | `issues/get_issue` |
| **Client or extension tool** | qualified reference | `vscode/<tool>`, `browser/<tool>`, `<extensionId>/<tool>` |

`<server name>/*` grants every tool of a server and `*` grants everything. Both are documented and neither belongs in an organization: grant named tools.

Take names from editor completions with the Copilot harness selected, and then **verify in a session**. Unrecognized names are ignored without an error.

**What the aliases reach** *(observed on runtime 1.0.x; verify on yours)*:

| Alias | Runtime tools |
| --- | --- |
| `read` | `view` (file reading was available even without it) |
| `edit` | `create`, `edit`, `apply_patch` |
| `execute` | the shell tool family |
| `grep`, `glob` | content search, file search |
| `agent` | `task` and the tools that read and message dispatched agents |
| `search` | **resolved to nothing** in that runtime, although it is a documented alias. `grep` and `glob` worked. Test before relying on it. |

An empty list does not prove that the agent has no capabilities. The runtime can retain required tools, and VS Code does not forward `strict-tools-list` when it converts the agent file. Inspect the active session's tool inventory, then test the specific restriction with a harmless fixture. File permissions and service grants still apply.

Two consequences worth stating in your own documentation:

- **Treat `execute` as potentially write-capable.** A shell may modify files or reach services. Do not describe the role as technically read-only unless actual runtime, filesystem and service restrictions are qualified for the relevant target and execution mechanism.
- **`agent` grants native dispatch.** When the effective grant is absent, the native `task` route is unavailable in the qualified Copilot configuration. Do not equate this with the absence of all execution capabilities. Inventory effective grants and qualify security restrictions on actual services and resources.


## Lint list

Flag these before a session sees the file. An intentionally tool-limited role can have an empty list; qualify its effective permissions instead of adding a tool just to satisfy lint.

| Finding | Why it matters |
| --- | --- |
| `tools` missing | The agent gets every tool |
| `tools: []` on a role that needs a specific tool | The required grant is missing. Do not infer the effective tool inventory from this field alone. |
| `'*'` | Everything, including tools added later |
| `'<server>/*'` or a bare server name | The whole server, including tools added by an update |
| A source wildcard such as `'mcp:*'` | Broad by construction, never an exact grant |
| A misspelled tool, an unknown server | Silently ignored |
| A server's former name | Resolves to nothing after a rename |
| `search` | See the alias table |
| `agent` on a specialist or reviewer | Lets it delegate |
| A write tool on a role declared read-only | Contradiction between text and grant |
| `agents`, `handoffs`, agent-level `mcp-servers` | Not honored as written. An "advisory" `agents` list reads like a restriction and restricts nothing. |
| `model` on a role the human selects | Overrides the human's model choice |
| Quoted keys, a space before the colon, inline comments | Keep frontmatter canonical so every field is read |
