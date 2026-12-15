# Cross-harness skills

These are reusable engineering procedures for designing and reviewing agentic organizations, regardless of provider. They describe the architecture and checks to apply, not a guaranteed runtime implementation.

Start with organization design and contracts; then select only the skills relevant to your task. Each folder contains a standalone `SKILL.md` following the [Agent Skills format](https://agentskills.io/specification). Use the files as reference material or adapt them to a discovery location supported by your harness. They do not automatically install agents or authorize operations.

| Skill | When to use it |
| --- | --- |
| [Organization design](organization-design/SKILL.md) | Choose the smallest viable organization, define roles, decision rights and a declarative blueprint. |
| [Organization contracts](organization-contracts/SKILL.md) | Compose common, class and role contracts; generate versioned definitions with explicit artifact ownership. |
| [Adaptive orchestration](adaptive-orchestration/SKILL.md) | Select direct, fast-path, team, cross-team or designed workflows without skipping mandatory controls. |
| [Inter-agent communication](inter-agent-communication/SKILL.md) | Use structured task orders, results, approvals, handoffs and honest incident attribution. |
| [Dynamic model routing](dynamic-model-routing/SKILL.md) | Select model classes and reasoning effort by task, not job title; verify effective execution. |
| [Credit-aware execution](credit-aware-execution/SKILL.md) | Measure accepted-result cost, reduce duplicated context, and bound retries and coordination overhead. |
| [Knowledge and capability architecture](knowledge-and-tool-architecture/SKILL.md) | Design progressive skill loading, precise tool profiles, versioned references and capability readiness. |
| [Governance and authorization](governance-and-authorization/SKILL.md) | Separate behavioral rules, runtime policy and security boundaries; manage scoped human approvals. |
| [Adaptive quality assurance](adaptive-quality-assurance/SKILL.md) | Apply deterministic validation first and independent review proportionate to risk. |
| [Organization lifecycle](organization-lifecycle/SKILL.md) | Design startup, session identity, safe recovery, installer packaging, upgrades and rollback. |
| [Organization validation](organization-validation/SKILL.md) | Qualify claims with reproducible tests, runtime evidence, independent review and release gates. |

For concrete VS Code Copilot guidance, use the [Copilot harness catalog](../harnesses/github-copilot/README.md).

[Back to handbook](../README.md)
