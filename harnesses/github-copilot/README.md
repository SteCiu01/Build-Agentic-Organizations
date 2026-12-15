# GitHub Copilot harness

This catalog focuses on the **Copilot** harness in VS Code, rather than the deprecated Local harness. It complements the [cross-harness skills](../../skills/README.md) with provider-specific configuration, migration and qualification guidance.

Start by confirming which harness and version are actually running. Read the migration skill if you already have customizations. The skills below are reference procedures: copy or adapt selected files to a supported discovery location only after checking compatibility. This library does not install agents, grant trust or change settings.

| Skill | When to use it |
| --- | --- |
| [Copilot harness migration](skills/copilot-harness-migration/SKILL.md) | Migrate Local-harness customizations without assuming feature or settings parity. |
| [Copilot custom agents and delegation](skills/copilot-custom-agents/SKILL.md) | Map portable contracts into native agent definitions, role-specific tools and eligible dispatch. |
| [Copilot skills and context](skills/copilot-skills-and-context/SKILL.md) | Qualify native skill discovery, explicit role loading and external reference compatibility. |
| [Copilot MCP and capability profiles](skills/copilot-mcp-capabilities/SKILL.md) | Qualify native versus editor-managed servers, exact tool grants, authentication and trust. |
| [Copilot hooks and approvals](skills/copilot-hooks-and-approvals/SKILL.md) | Qualify hook events, identities, runtime policy, genuine approvals and failure behavior. |
| [Copilot session qualification](skills/copilot-session-qualification/SKILL.md) | Validate actual loaded versions, isolation, nested execution and installer readiness. |

**Compatibility note:** provider documentation was consulted on 16 December 2026. Runtime behavior, hook formats and supported model fields can change. This initial catalog contains guidance, not a fully qualified implementation or ready-to-run migration scripts. Verify the actual host, session and permission mode before relying on an integration.

[Back to handbook](../../README.md)
