# GitHub Copilot harness

This catalog focuses on the **Copilot** harness in VS Code, rather than the deprecated Local harness. It complements the [cross-harness skills](../../skills/README.md) with provider-specific configuration, migration and qualification guidance.

## Choose your starting point

| Your situation | Recommended path |
| --- | --- |
| Existing organization running on the older VS Code Local harness | Start with **[Local → Copilot migration](skills/copilot-harness-migration/SKILL.md)**. Inventory your existing agents, skills, hooks and integrations; convert compatible customizations and use the other skills to verify the migrated behavior. |
| New organization already using the Copilot harness | Skip migration. Start with custom agents and delegation, then add skills, capability profiles, governance and runtime qualification as needed. |

Confirm the active harness and version before using either path. Adapt selected skills to supported discovery locations; authorization, trust and installation remain under your control.

## Skill catalog

| Skill | When to use it |
| --- | --- |
| [Copilot harness migration](skills/copilot-harness-migration/SKILL.md) | Transition an existing organization from the older Local harness to the newer Copilot harness; preserve workflows and verify compatibility. |
| [Copilot custom agents and delegation](skills/copilot-custom-agents/SKILL.md) | Map portable contracts into native agent definitions, role-specific tools and eligible dispatch. |
| [Copilot skills and context](skills/copilot-skills-and-context/SKILL.md) | Qualify native skill discovery, explicit role loading and external reference compatibility. |
| [Copilot MCP and capability profiles](skills/copilot-mcp-capabilities/SKILL.md) | Qualify native versus editor-managed servers, exact tool grants, authentication and trust. |
| [Copilot hooks and approvals](skills/copilot-hooks-and-approvals/SKILL.md) | Qualify hook events, identities, runtime policy, genuine approvals and failure behavior. |
| [Copilot session qualification](skills/copilot-session-qualification/SKILL.md) | Validate actual loaded versions, isolation, nested execution and installer readiness. |

**Compatibility note:** provider documentation was consulted on 16 December 2026. Runtime behavior, hook formats and supported model fields can change. These procedures describe design and qualification; verify them against your installation before changing a working organization. Verify the actual host, session and permission mode before relying on an integration.

[Back to handbook](../../README.md)
