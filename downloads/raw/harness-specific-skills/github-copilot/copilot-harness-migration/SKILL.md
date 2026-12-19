---
name: copilot-harness-migration
description: Migrate an existing agent organization from the deprecated VS Code Local harness to the Copilot harness - inventory, an item-by-item mapping for delegation, agent frontmatter, tool names, MCP configuration, skills, prompt files, instructions, hooks and settings, a canary procedure and retirement of the old setup. Use when an organization built with runSubagent, agents allowlists, handoffs, .vscode/mcp.json or chat.agentSkillsLocations must run on the Copilot harness ahead of Local's planned removal in February 2027.
---

# Local to Copilot harness migration

Microsoft has deprecated the Local harness and plans to remove it in **February 2027**. Selecting **Copilot** as the session target converts nothing by itself: an organization written for Local will load, look plausible, and behave differently. This skill is the path from one to the other.

If you are starting a new organization on Copilot, skip this and begin with [copilot-harness-foundations](../copilot-harness-foundations/SKILL.md).

![From the Local harness to the Copilot harness](../../../assets/local-to-copilot-migration.png)

## What actually changes

Preserve the architecture as a hypothesis, not a guarantee: retain roles, ownership, routes, work orders/results, approval tokens and one writer per artifact only where the destination demonstrates equivalent required properties. Rebuild the runtime mechanisms: replace Local delegation with native `task` via `agent`; remove Local nesting, allowlists and handoffs as enforcement; use exact runtime tool/MCP grants, native `.mcp.json` and skill paths, convert prompts and user assets, replace `#file:`/`#tool:`, use runtime model IDs, rewrite hook contracts and account for sessions outliving the editor. Withhold `agent` to restrict the qualified native dispatch path; use a generated route map and hook guard as defense in depth. Do not rely on unsupported or unforwarded frontmatter. Before mapping any item, read [the detailed reference](references/migration-mapping-and-pitfalls.md#what-actually-changes); it contains the exact migration matrix and unsupported fields.

## New things Copilot gives you

Evaluate runtime governance hooks, preloaded role skills, dispatch-model evidence, per-server tool restrictions, sandbox and portable native files. Use [the detailed reference](references/migration-mapping-and-pitfalls.md#new-things-copilot-gives-you) when assessing the new controls; do not mistake a hook for a security boundary.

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

Move the hook from `observe` to `enforce` only after qualifying its recognized decisions and failures.

**Architectural equivalence gate.** Compare ownership, authorization/revocation, resource and context isolation, identity, routing, preventive controls, effective capabilities and evidence provenance against the baseline. For each property record its required behavior, source and destination mechanism, positive and negative checks, observed limitations and disposition (equivalent, redesigned and qualified, or unresolved). Equivalent outputs alone do not pass. If a necessary property is unsupported, redesign roles, grants, resource boundaries or approval flow and requalify before cutover; if still unresolved, hold that workflow. See [migration details](references/migration-mapping-and-pitfalls.md#what-actually-changes).

### 6. Cut over and retire

- Apply to the live workspace between sessions, and open a new session.
- Check for duplicates: the same hook from user and repository sources, a server in both `.vscode/mcp.json` and `.mcp.json`, a skill in two locations, an agent in the profile and in `~/.copilot/agents`.
- Remove the old settings and files only after the migrated organization passes. Keep the backup until then.
- Write down what Copilot cannot do that Local did, and the decision taken for each.

## Hook migration in detail

Rebuild both hook configuration and script; no automatic conversion. Use camelCase events for new work; PascalCase selects a distinct compatibility payload. Check exact fields, actual tool names, timeout behavior, matcher semantics and platform binding. Errors deny a command `preToolUse`, while timeouts fall through to normal permissions. Before migrating any hook, read [the detailed reference](references/migration-mapping-and-pitfalls.md#hook-migration-in-detail).

## Pitfalls

Loading does not prove grants or routes work. Remove Local-only workarounds, regenerate body routing, detect actual server names, replace interactive handoffs with routes where appropriate and test for newly active hooks. Never paste an unmigrated password input into config; use approved environment injection or OAuth. Never leave original and migrated copies active. Before canary qualification and cutover, review [the detailed reference](references/migration-mapping-and-pitfalls.md#pitfalls).

## Checks

Use the [migration checklist](../../../general-skills/organization-lifecycle/references/migration-checklist.md), plus:

1. No agent file contains `agents:`, `handoffs:`, `runSubagent`, `#file:` or `#tool:`.
2. No organization server remains in `.vscode/mcp.json`, and no `.mcp.json` server lists `*`.
3. No requirement on `chat.subagents.allowInvocationsFromSubagents` or `chat.agentSkillsLocations` remains in documents or scripts.
4. The baseline tasks give equivalent results in a new Copilot session without restating guidance, and the architectural equivalence register has no unresolved required property.
5. Three-level delegation works with the editor's nesting setting off.
6. The old setup is removed, and the backup is kept until the owner accepts.

## Sources

- [Move from the Local to the Copilot harness](https://code.visualstudio.com/docs/agents/run/move-to-copilot): deprecation, what changes, compatibility checklist.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): migration list, MCP values, prompt conversion, hook contracts and event mapping.
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): harness compatibility of each field.
- [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): Local `runSubagent` versus native delegation.
- [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration): portable versus editor-managed format.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference)
