# General skills

Fifteen skills on how to design, run and maintain an agentic organization. They are harness-neutral: nothing here depends on a particular product, file location or model. For how to build each principle in a specific harness, see the [harness-specific skills](../harness-specific-skills/README.md).

Each folder holds one `SKILL.md` in the [Agent Skills format](https://agentskills.io/specification). You can read them as chapters, or copy the folders you want into your harness's skill location so your agents can load them while they help you build.

## Where to start

New organization: read the first three in order, then pick what your design needs.
Existing organization with a problem: go to the symptom.

| If this is happening | Read |
| --- | --- |
| You are not sure you need more than one agent | [organization-design](organization-design/SKILL.md) |
| The same rule is worded differently in every agent file | [organization-contracts](organization-contracts/SKILL.md) |
| An agent over-reaches, over-refuses or ignores its instructions | [agent-instruction-writing](agent-instruction-writing/SKILL.md) |
| Every task goes through every level, or parallel agents collide | [adaptive-orchestration](adaptive-orchestration/SKILL.md) |
| Agents return prose, lose scope or invent outcomes | [inter-agent-communication](inter-agent-communication/SKILL.md) |
| Dispatched agents do not know the rules, or context runs out | [context-engineering](context-engineering/SKILL.md) |
| A tool is "available" but does not work, or a role has too many tools | [capability-and-tool-design](capability-and-tool-design/SKILL.md) |
| You are unsure what stops an agent, or approvals are noisy or missing | [governance-and-authorization](governance-and-authorization/SKILL.md) |
| Hard work runs on a weak model, or you cannot tell which model ran | [dynamic-model-routing](dynamic-model-routing/SKILL.md) |
| A multi-agent run costs more than it should | [credit-aware-execution](credit-aware-execution/SKILL.md) |
| Reviews are skipped, or applied to everything | [adaptive-quality-assurance](adaptive-quality-assurance/SKILL.md) |
| You need to prove the organization itself behaves as designed | [organization-validation](organization-validation/SKILL.md) |
| You cannot reconstruct who did what, or failures are explained without evidence | [observability-and-incident-handling](observability-and-incident-handling/SKILL.md) |
| Agents scatter working files, leave test resources behind, or collide in a shared workspace | [shared-workspace-hygiene](shared-workspace-hygiene/SKILL.md) |
| You are shipping, upgrading or migrating the organization | [organization-lifecycle](organization-lifecycle/SKILL.md) |

## The catalog by discipline

| Discipline | Skill | What it gives you |
| --- | --- | --- |
| **Organization design** | [organization-design](organization-design/SKILL.md) | The decision to split, role classes, an ownership map, entry points |
| | [organization-contracts](organization-contracts/SKILL.md) | Layered contracts, generated agent definitions, revision stamps, drift checks |
| | [agent-instruction-writing](agent-instruction-writing/SKILL.md) | The parts of a role, writing rules, calibration of refusals |
| **Adaptive orchestration** | [adaptive-orchestration](adaptive-orchestration/SKILL.md) | Five routes, escalation that keeps work, dependency and parallelism rules, budgets |
| **Communication** | [inter-agent-communication](inter-agent-communication/SKILL.md) | Work order and result blocks, status vocabulary, plan and verdict payloads |
| **Context engineering** | [context-engineering](context-engineering/SKILL.md) | Loading tiers, durable state, safe use of external skill libraries |
| | [capability-and-tool-design](capability-and-tool-design/SKILL.md) | Capability profiles, exact grants, a catalog with effect classes, readiness states |
| **Governance and security** | [governance-and-authorization](governance-and-authorization/SKILL.md) | Three layers of control, approval tokens, on-demand requests, protected files |
| **Observability and efficiency** | [dynamic-model-routing](dynamic-model-routing/SKILL.md) | Capability classes, model choice at delegation, verification of the effective model |
| | [credit-aware-execution](credit-aware-execution/SKILL.md) | Cost per accepted result, the usual waste, fair route comparisons |
| | [observability-and-incident-handling](observability-and-incident-handling/SKILL.md) | Ledgers, traces, session status, operational integrity, attribution |
| **Quality and evaluation** | [adaptive-quality-assurance](adaptive-quality-assurance/SKILL.md) | Assurance by risk, the independent reviewer, verdicts and remediation |
| | [organization-validation](organization-validation/SKILL.md) | Evidence labels, a six-rung test ladder, negative fixtures, recertification |
| **Lifecycle management** | [organization-lifecycle](organization-lifecycle/SKILL.md) | Six stages, startup and recovery, file ownership, upgrade, migration |
| | [shared-workspace-hygiene](shared-workspace-hygiene/SKILL.md) | Working-files layout, per-agent closeout, retained evidence, shared resources and safe maintenance |

## How the skills are written

Every skill follows the same shape: what the problem is, a procedure or a set of rules, templates you can copy, **pitfalls seen in practice**, acceptance checks and sources.

The pitfalls come from building and running real organizations, from a handful of agents to more than fifty. The rules are what was left after the failures. Where a claim comes from a provider's documentation, the skill links to it. Where it is field experience, it says so.

Two things these skills are not. They do not install anything, and they do not grant an agent any permission. Adapt them to your environment and test before you rely on them.

[Back to the handbook](../README.md) · [See them applied in the case study](../case-study/README.md)
