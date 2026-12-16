![Build Agentic Organizations — Architecture, orchestration, governance and assurance](assets/cover.svg)

# Build Agentic Organizations

A practical guide and a collection of skills for designing agentic organizations that are easy to extend, maintain and govern.

I've spent quite a bit of time building agentic infrastructures, both as part of my work and in my spare time. One of the things I find particularly interesting is not just what an individual agent can do, but how we can organize several agents to work together without making the whole system unnecessarily complicated.

This repository is where I want to share what I've learned, together with useful patterns from the official documentation of the main agent providers. The idea is to keep the principles generic and provide more specific guidance when a harness requires it. My initial focus is the GitHub Copilot harness in VS Code. If you have experience with another harness and would like to contribute, you are very welcome!

## Index

1. [Where to start](#1-where-to-start)
2. [What is an agentic organization?](#2-what-is-an-agentic-organization)
3. [Roles, ownership and contracts](#3-roles-ownership-and-contracts)
4. [Adaptive orchestration](#4-adaptive-orchestration)
5. [How agents communicate](#5-how-agents-communicate)
6. [Dynamic model selection and cost](#6-dynamic-model-selection-and-cost)
7. [Skills, tools and capabilities](#7-skills-tools-and-capabilities)
8. [Governance and human authorization](#8-governance-and-human-authorization)
9. [Quality assurance](#9-quality-assurance)
10. [Lifecycle and migration](#10-lifecycle-and-migration)
11. [Case study: a product catalog platform](#11-case-study-a-product-catalog-platform)
12. [References and contributions](#12-references-and-contributions)

## 1. Where to start

Start with the general principles, then use the collection for your chosen harness. If you prefer to see the architecture in action first, jump to the [product catalog case study](#11-case-study-a-product-catalog-platform).

| Collection | What you will find |
| --- | --- |
| **[Cross-harness skills](skills/README.md)** | 11 portable skills covering organization design, contracts, routing, cost, tools, governance and validation. |
| **[GitHub Copilot harness](harnesses/github-copilot/README.md)** | 6 skills for VS Code Copilot, including migration from the older Local harness. |

Each `SKILL.md` contains procedures and acceptance checks. Read it directly or place selected skills in a supported discovery location for your harness.

**Moving from Local to Copilot?** Start with the [migration skill](harnesses/github-copilot/skills/copilot-harness-migration/SKILL.md), then use the remaining Copilot skills to validate the migrated organization. If you are starting a new Copilot organization, you can skip the conversion steps.

## 2. What is an agentic organization?

An agentic organization is a set of cooperating agents with defined responsibilities, a way to assign work, shared rules and a method for verifying results. The **model** reasons about a task; the **harness** supplies the execution environment, tools, context, session state and permission flow. An organization is the additional architecture you design around those components.

There is no reason to create a team of agents if a single one can do the job well. A separate role becomes useful when it has a distinct specialization, restricted tools, independent context or review responsibility.

This principle is aligned with [Anthropic's engineering guidance](https://www.anthropic.com/engineering/building-effective-agents) and [OpenAI's practical guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): introduce complexity incrementally and evaluate whether it adds value.

## 3. Roles, ownership and contracts

![Contract-driven organization: canonical source, role classes and generated agents](assets/contracts.svg)

For a small organization you might only need a coordinator and two specialists. For a larger one, team leads help coordinate dependencies, an architect handles design decisions and an independent reviewer checks high-risk work.

The key is to make the hierarchy **contract-driven**, not just a collection of agent descriptions.

| Layer | Responsibility |
| --- | --- |
| Organization contract | Rules that apply to every role |
| Role-class contract | Responsibilities and boundaries of a category of agents |
| Role contract | Exact scope, artifacts and expected behavior of a specialist |
| Profiles | Eligible routes, capabilities, skills, model preferences and assurance requirements |
| Generator | Reproducible agent definitions and drift validation |

One rule I would preserve regardless of the harness is **one accountable writer per artifact at a time**. The coordinator owns the outcome, not every file. A team lead cannot override artifact ownership simply because editing a file directly would be quicker. For a large roster, generate definitions from one versioned source and verify what each child actually receives.

See [organization contracts](skills/organization-contracts/SKILL.md) and the [illustrative manifest](examples/organization.json).

## 4. Adaptive orchestration

![Routing patterns from direct response through designed workflows](assets/routing.svg)

The hierarchy tells us who is responsible. It should not force every task to pass through every level.

| Route | When to use it |
| --- | --- |
| Direct | A question the current agent can answer without delegation |
| Fast path | One bounded artifact owner and known acceptance criteria |
| Team | Several dependent tasks requiring domain coordination |
| Cross-team | A specific dependency requiring another specialist |
| Designed workflow | Architectural decisions, complex dependencies or high-risk integration |

Skipping a coordination level is not permission to skip an approval or review. If a specialist finishes most of a task and discovers a dependency, keep the completed work and delegate only what remains.

Parallelism is useful when tasks are genuinely independent. Two writers modifying the same file are not independent; nor are two tasks where the output of one determines the input of the other. Make dependencies explicit and join on accepted completion. More parallel agents may reduce elapsed time while increasing total cost.

[Anthropic's orchestrator-worker patterns](https://www.anthropic.com/engineering/building-effective-agents) and [OpenAI's multi-agent documentation](https://developers.openai.com/api/docs/guides/agents-api/multi-agent) provide useful context. The precise route policy above is a proposed design, not a provider requirement.

## 5. How agents communicate

A delegated task should be small enough to understand independently, with clear input, scope and expected output.

| WORK ORDER | WORK RESULT |
| --- | --- |
| Task ID and objective | Same ID and completion status |
| Owner, artifacts and allowed actions | Changes and attribution |
| Inputs, dependencies and environment | Evidence and unmet criteria |
| Approvals, acceptance and stop conditions | Blockers, approval requests and next action |

Use a compact protocol rather than copying the whole conversation. A child should be able to report partial completion or missing input without inventing results. The coordinator is responsible for resolving outstanding dependencies and consolidating the outcome.

See [communication skill](skills/inter-agent-communication/SKILL.md) and [a worked example](examples/work-order-result.md).

## 6. Dynamic model selection and cost

A worker may need a stronger model than a coordinator. Model choice should depend on the task, uncertainty, required quality and risk, not the title of the agent.

Use configurable model classes for routine work, complex implementation, architecture and assurance. Establish a qualified default, allow supported overrides, and verify the effective model where the harness exposes it. For objective checks, a deterministic script is often a better choice than another model call.

I prefer to optimize **cost per accepted result**, including coordination, duplicated context, failed attempts, testing and rework. Compare equivalent tasks with the same acceptance criteria, record the number of runs, and distinguish credits, tokens and latency. Do not claim general savings based on a single experiment or a cheaper path that skipped required work.

See [dynamic model routing](skills/dynamic-model-routing/SKILL.md), [credit-aware execution](skills/credit-aware-execution/SKILL.md) and [OpenAI's deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist).

## 7. Skills, tools and capabilities

A good specialist does not need to know everything. It needs the right knowledge and the right tools for the task.

Keep shared contracts separate from role-essential skills, detailed on-demand references and task-specific context. The [Agent Skills specification](https://agentskills.io/specification) is a useful portable format for reusable procedures. The runtime still determines how skills are discovered and loaded.

Maintain a capability inventory: documented, installed, configured, discovered, callable, authenticated, authorized and successfully executed are different states. Give roles narrowly scoped tools and distinguish read, write and destructive operations. A missing tool does not authorize an alternative action.

See [knowledge and capability architecture](skills/knowledge-and-tool-architecture/SKILL.md).

## 8. Governance and human authorization

![Three-layer governance: instructions, runtime controls and security boundaries](assets/governance.svg)

Instructions establish expectations, runtime policies can restrict recognized operations, and operating-system or service permissions define actual access. These layers complement one another. A prompt asking an agent not to write is not filesystem isolation; a hook that denies recognized tool calls is not automatically a security boundary.

Keep approvals tied to the exact action, target and environment. When approval is missing, the coordinator can continue unrelated authorized work while holding dependent operations. Mandatory provider consent remains independent. Never substitute another transport to bypass a refusal.

Test failures as well as successful calls: malformed events, unknown identities, stale configuration, denied permissions and timeout behavior. Document limitations rather than assuming a hook covers every possible execution path.

See [governance and authorization](skills/governance-and-authorization/SKILL.md). [OpenAI's guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) discusses layered guardrails and human intervention.

## 9. Quality assurance

Not every informational request requires a dedicated QA agent. But a release, a security-sensitive change or a high-risk integration deserves independent verification.

Define acceptance criteria first. Use deterministic validators for objective rules and model-based review for semantic issues, missing scenarios and judgement. The reviewer should not be the writer of the artifact it independently accepts.

| Risk | Suggested assurance |
| --- | --- |
| Low | Focused self-check and relevant tests |
| Medium | Deterministic checks and targeted review |
| High | Independent QA, negative and integration tests |
| Critical/release | Required human gate and attributable acceptance campaign |

A simulated test, a native runtime observation and a successful live operation are different forms of evidence. A blocked test is not a pass. If a finding remains unresolved, record its impact and the owner decision.

See [adaptive quality assurance](skills/adaptive-quality-assurance/SKILL.md) and [organization validation](skills/organization-validation/SKILL.md).

## 10. Lifecycle and migration

![Lifecycle from baseline to qualified candidate and installed acceptance](assets/lifecycle.svg)

Treat the organization like a software product: version contracts, generate definitions reproducibly, validate in an isolated environment, freeze a qualified candidate and test packaging, upgrade and rollback. Preserve user-owned settings and secrets; automate discovery and safe checks, not consent.

The same architecture can be adapted to a different harness, but the implementation must be checked against that harness's actual behavior. Microsoft documents differences between the Local and Copilot harnesses, including delegation, configuration and MCP compatibility ([migration guide](https://code.visualstudio.com/docs/agent-customization/migrate-customizations)). Do not assume a working configuration in one surface is portable without changes.

See the [lifecycle skill](skills/organization-lifecycle/SKILL.md) and [migration checklist](examples/migration-checklist.md).

## 11. Case study: a product catalog platform

How would these principles work together in an actual organization? Consider a team responsible for a product catalog API, its data schema and its documentation. The architecture below is a design walkthrough for seven agent roles.

![Product Catalog Engineering — seven agents, distinct responsibilities and adaptive delegation](assets/case-study-organization.svg)

The coordinator owns the delivery plan. The engineering lead manages dependencies between specialists; the architect advises on complex decisions, and the independent reviewer evaluates higher-risk changes. API, schema and documentation specialists each own their own artifacts.

The same organization handles several very different requests without forcing every request through the entire hierarchy.

| Request | Execution route |
| --- | --- |
| Explain the current response schema | Coordinator answers directly after reading the relevant contract. |
| Correct a documentation example | Coordinator delegates directly to the documentation specialist. |
| Add an availability field | Engineering lead coordinates schema and API changes, with documentation updated after the interface is accepted. |
| Design a breaking interface change | Architect proposes a design; coordinator schedules owned implementation tasks and independent QA. |
| Deploy an accepted change | Hold the deployment until the human owner authorizes that exact operation. |

The roles remain stable; the execution route adapts to the work. The organization does not need to be rebuilt every time the task changes.

![Availability feature — schema first, dependent API, documentation, independent QA and human deployment gate](assets/case-study-workflow.svg)

**Explore the [complete case study](examples/README.md)** for the role contracts, ownership map, routing decisions, work orders and results, model selection, dependency handling and acceptance gates. The accompanying [organization manifest](examples/organization.json) provides a concrete starting point for your own design.

## 12. References and contributions

The main sources are the engineering and developer documentation of Anthropic, OpenAI and Microsoft, plus the Agent Skills specification. See the [focused source list](SOURCES.md) for what each reference supports. These sources inform the principles; the contract layout, route selection and ownership rules are my proposed engineering approach, not an official provider standard.

I will keep extending both collections as the harnesses evolve, with more implementation patterns, practical examples and validation techniques. Contributions for other harnesses, corrections, useful test scenarios and practical improvements are welcome. See [Contributing](CONTRIBUTING.md) for the structure and evidence expectations.

[License](LICENSE)
