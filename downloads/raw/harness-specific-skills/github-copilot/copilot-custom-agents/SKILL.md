---
name: copilot-custom-agents
description: Write custom agent files for the Copilot harness in VS Code - location, frontmatter fields the runtime honors, the tools grammar, picker visibility versus subagent invocation, model fields, preloaded skills, body structure and a lint list of grants that silently resolve to nothing. Use when creating or reviewing .agent.md files for Copilot, or when an agent has tools it should not have or lacks tools it was granted.
---

# Copilot custom agents

A custom agent is a Markdown file with YAML frontmatter, stored in `.github/agents/` (workspace) or `~/.copilot/agents/` (user), named `<something>.agent.md`. The frontmatter configures the role. The body is its instructions.

General practice for the content of a role is in [agent-instruction-writing](../../../general-skills/agent-instruction-writing/SKILL.md). This skill is about what the Copilot runtime does with the file.

## Frontmatter that matters in Copilot

Use stable exact dispatch names and required descriptions. Declare `tools` explicitly (omitted requests all; `[]` requests no optional tools, not proof of no capability). Picker visibility and model invocation are separate: `user-invocable: false` does not prevent dispatch; `disable-model-invocation: true` does. Ordered preferred models select the first available; do not override the human's choice on selectable roles. Scope reasoning effort to supported models, preload only needed skills, and qualify scoped hooks in trusted folders. `target` affects editor validation, not harness selection.

Read [the detailed reference](references/agent-frontmatter-and-grants.md#frontmatter-that-matters-in-copilot) before authoring or reviewing fields.

### Fields to leave out

Do not rely on `agents`, Local `handoffs`, `argument-hint`, `advancedOptions`, `infer` or editor-only forwarded/omitted fields such as `mcp-servers`, `github`, `model-policy`, `strict-tools-list`, `deferred-tool-loading` and `include-custom-instructions`. Runtime support is not established by editor validation. See [field exclusions](references/agent-frontmatter-and-grants.md#fields-to-leave-out).

## The `tools` list

Grant exact names only: built-in aliases, qualified server tools and qualified client/extension tools. Never grant `*` or `<server>/*`. Take names from editor completion and qualify the effective session; unsupported names are silently ignored. On observed runtime 1.0.x, `search` resolved to nothing; `grep` and `glob` worked. An empty list can retain required tools; verify effective permissions with harmless fixtures and enforce real restrictions at file/service level.

- **Treat `execute` as potentially write-capable:** a shell may modify files or reach services. Claim read-only behavior only after qualifying effective sandbox, filesystem and service restrictions for the relevant target.
- **`agent` grants native dispatch:** omit it from roles not authorized to delegate. Confirm the effective native tool is absent; the grant alone does not establish a general execution boundary.

Read [the detailed reference](references/agent-frontmatter-and-grants.md#the-tools-list) for the exact alias mappings and examples when constructing grants.

## Lint list

Check missing or insufficient `tools`, broad/wildcard grants, misspelled or stale aliases, unqualified `search`, `agent` on specialists/reviewers, write grants on read-only roles, unsupported routing/MCP fields, model overrides on selectable roles and noncanonical YAML. Intentionally empty lists are valid only when sufficient; qualify the effective permissions rather than adding unnecessary grants. Use the complete lint table in [the detailed reference](references/agent-frontmatter-and-grants.md#lint-list) when validating files.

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
5. Use harmless fixtures to test the specific denied native operation, not merely a model refusal. Record the effective grant, mechanism and denial. Inspect other granted capabilities and qualify file/service boundaries separately; omission of `edit`, `execute` or `agent` is not proof of global inability to write or delegate.
6. Dispatch the same role from a coordinator and repeat checks 3 to 5.

## Sources

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): fields, tools, harness compatibility, fields not forwarded.
- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): creation, verification, handoffs.
- [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration): tool aliases, unrecognized names ignored, prompt size.
