---
name: copilot-custom-agents
description: Write custom agent files for the Copilot harness in VS Code - location, frontmatter fields the runtime honors, the tools grammar, picker visibility versus subagent invocation, model fields, preloaded skills, body structure and a lint list of grants that silently resolve to nothing. Use when creating or reviewing .agent.md files for Copilot, or when an agent has tools it should not have or lacks tools it was granted.
---

# Copilot custom agents

A custom agent is a Markdown file with YAML frontmatter, stored in `.github/agents/` (workspace) or `~/.copilot/agents/` (user), named `<something>.agent.md`. The frontmatter configures the role. The body is its instructions.

General practice for the content of a role is in [agent-instruction-writing](../../../general-skills/agent-instruction-writing/SKILL.md). This skill is about what the Copilot runtime does with the file.

## Frontmatter that matters in Copilot

| Field | Use | Notes |
| --- | --- | --- |
| `name` | Display name and **dispatch name** | Other agents invoke it by this exact string. Keep it stable. |
| `description` | What it does and when to use it | Required by the Copilot schema. Coordinators choose from it. |
| `tools` | The tools the role requests | Omitted requests all available tools; `[]` requests no optional tools. Check what the runtime actually exposes. |
| `user-invocable` | Show in the agent picker | Default `true`. `false` hides a dispatched-only role. |
| `disable-model-invocation` | Prevent other agents from invoking it | Default `false`. Leave `false` for anything that must be dispatched. |
| `model` | Preferred model, or an ordered list | First available wins. See [copilot-model-selection](../copilot-model-selection/SKILL.md). |
| `reasoning-effort` | Initial effort for the selected model | Only where the model supports it |
| `skills` | Skill names to load into the agent's context | Copilot only. See [copilot-skills-and-knowledge](../copilot-skills-and-knowledge/SKILL.md). |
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

- **`execute` is write access.** A shell can write files and call APIs. Never describe an agent holding it as read-only.
- **`agent` is the delegation switch.** Without it an agent cannot dispatch at all. This is the one routing limit the runtime enforces.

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

## Body

When the agent is selected, its body is added after the custom instructions and wins on conflict. When it is dispatched, assume the body is all it has. So the body carries everything binding:

1. Identity line: role, class, contract and configuration revisions.
2. The organization contract, verbatim.
3. The class contract.
4. A generated capabilities section: what the grants mean in words.
5. For coordinators: the delegation map, with the exact `name` of every allowed destination, and the model policy.
6. Knowledge rules and the role's skill list.
7. Role guidance: playbook, validation, tool ladder, avoid.

Do not use Local references such as `#file:` or `#tool:` in a Copilot agent body. Use ordinary Markdown links and the `tools` field. GitHub documents a 30,000-character limit for the prompt of a custom agent in its own surfaces; large generated bodies worked in VS Code, but keep the embedded contract tight because every dispatch pays for it.

Two shortened rendered examples are in [references/agent-file-example.md](references/agent-file-example.md). They illustrate the synthetic Web App Studio and are not installable agent definitions or a required roster. When using this skill to build an organization, derive its roles, ownership, tool grants, routes, model classes, skills and file locations from that organization's own requirements and available runtime. Do not create Studio roles or copy its names, paths, policy, permissions or placeholder skills unless they actually belong to the requested design. Generate and qualify the resulting definitions; see [copilot-organization-as-code](../copilot-organization-as-code/SKILL.md).

## Checks

1. The agent appears under **Agents** in **Chat: Open Customizations** without file errors.
2. Selectable roles are in the picker; dispatched-only roles are not.
3. In a new session, ask the agent for a contract check without reading a file. Compare the reported revisions with generated provenance and a harmless behavior unique to the expected contract. The reply alone is not proof of what loaded.
4. Ask it to list the tools it can call and compare with the generated grants.
5. Ask a role with neither `edit` nor `execute` to change a file, and a role without `agent` to delegate. Both must fail for lack of the tool, not by choice. A role that lacks `edit` but holds `execute` proves nothing here: whether it writes is then a matter of behavior, hooks and file permissions.
6. Dispatch the same role from a coordinator and repeat checks 3 to 5.

## Sources

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): fields, tools, harness compatibility, fields not forwarded.
- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): creation, verification, handoffs.
- [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration): tool aliases, unrecognized names ignored, prompt size.
