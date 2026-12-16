![Build Agentic Organizations — model, harness, instructions, knowledge, skills and tools](assets/cover.webp)

# Build Agentic Organizations

A practical guide and a collection of skills for designing agentic organizations that are easy to extend, maintain and govern.

I've spent quite a bit of time building agentic infrastructures, both as part of my work and in my spare time. What fascinates me most is not only what a single agent can do, but how several agents can work together without making the system unnecessarily complicated.

I regularly read and revisit the engineering guidance and official documentation of the main agent providers. Some of the skills in this repository bring those foundations together. Many others come from my own field experience: the patterns I found useful, the mistakes worth avoiding, and the adaptations needed to make an organization work in practice.

My goal is to keep the fundamentals cross-harness and add specific guidance where the runtime requires it. I am starting with the GitHub Copilot harness in VS Code. If you have experience with Claude Code, Codex, Cursor or another harness, I would love to have your contributions.

## Index

1. [Where to start](#1-where-to-start)
2. [What is an agentic organization?](#2-what-is-an-agentic-organization)
3. [Where the guidance comes from](#3-where-the-guidance-comes-from)
4. [Core pillars of an agentic organization](#4-core-pillars-of-an-agentic-organization)
5. [Roles, ownership and contracts](#5-roles-ownership-and-contracts)
6. [Adaptive orchestration](#6-adaptive-orchestration)
7. [How agents communicate](#7-how-agents-communicate)
8. [Dynamic model selection and cost](#8-dynamic-model-selection-and-cost)
9. [Skills, knowledge, tools and context](#9-skills-knowledge-tools-and-context)
10. [Governance and human authorization](#10-governance-and-human-authorization)
11. [Quality assurance](#11-quality-assurance)
12. [Lifecycle and migration](#12-lifecycle-and-migration)
13. [Case study: a software studio building web apps](#13-case-study-a-software-studio-building-web-apps)
14. [References and contributions](#14-references-and-contributions)

## 1. Where to start

Start with the general principles, then use the collection for your chosen harness. If you prefer to see the architecture in action first, jump to the [software studio case study](#13-case-study-a-software-studio-building-web-apps).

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

## 3. Where the guidance comes from

| Layer | What it means |
| --- | --- |
| **Documented foundations** | The principles described in official provider guidance: models, tools, instructions, orchestration, context, guardrails and reusable skills. |
| **Field adaptations** | My engineering approach to applying those foundations: contract-driven role design, explicit ownership, structured handoffs, adaptive route selection, cost-aware execution and qualification workflows. |

The distinction matters: an architectural pattern can be useful without being a feature that every harness implements natively. See [Sources](SOURCES.md) for the references and their scope.

## 4. Core pillars of an agentic organization

![Six structural elements and eight engineering disciplines](assets/pillars.webp)

I find it helpful to separate the components an agentic system is built from and the engineering disciplines that make it maintainable. The following is my design framework, informed by [OpenAI's practical guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), [Anthropic's engineering patterns](https://www.anthropic.com/engineering/building-effective-agents), [Microsoft's harness concepts](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses) and the [Agent Skills specification](https://agentskills.io/specification).

### Six structural elements

| Element | Responsibility | Example |
| --- | --- | --- |
| **Model** | Reasoning, language understanding and task decisions. | Choose a model suited to implementation or review. |
| **Harness** | Run loop, sessions, execution environment, tool integration and permission flow. | VS Code Copilot or Claude Code. |
| **Instructions** | Objectives, behavioral constraints and role responsibilities. | A role contract or task-specific mandate. |
| **Knowledge** | Domain facts, project documentation, specifications and trusted references. | API contracts and architecture decisions. |
| **Skills** | Reusable procedures that explain how to perform a recurring task. | A frontend testing or release-review skill. |
| **Tools** | Interfaces to read, execute or change artifacts and external systems. | File search, terminal, browser or scoped MCP tools. |

These are six design dimensions, not a requirement that every simple agent have a separate knowledge store or installed skill library. Instructions define expected behavior and scope; knowledge describes what the agent needs to know; skills describe how to work; tools provide actions. The harness makes those components available to the model within its supported runtime.

### Eight engineering disciplines

| Discipline | Purpose |
| --- | --- |
| **Organization design** | Define objectives, acceptance criteria, roles, contracts, authority and ownership. |
| **Adaptive orchestration** | Choose direct or delegated routes, manage dependencies and parallelize independent tasks. |
| **Context engineering** | Decide what each agent sees, what persists and what must be retrieved or refreshed. |
| **Communication** | Exchange scoped work orders, results, approvals and handoffs. |
| **Governance and security** | Control capabilities, permissions, isolation, consent and human approval. |
| **Quality and evaluation** | Test outputs, use independent review when needed and reconcile evidence. |
| **Observability and efficiency** | Trace execution, failures, latency and cost per accepted result. |
| **Lifecycle management** | Version, qualify, migrate, recover and maintain the organization. |

These disciplines reinforce one another. A powerful model cannot compensate for missing acceptance criteria, inappropriate privileges or unclear ownership. A sophisticated harness cannot guarantee correctness without evidence. Start with the controls your task actually needs, then add complexity as the organization grows.

## 5. Roles, ownership and contracts

![Contract-driven organization: canonical source, role classes and generated agents](assets/contracts.webp)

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

## 6. Adaptive orchestration

![Routing patterns from direct response through designed workflows](assets/routing.webp)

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

## 7. How agents communicate

A delegated task should be small enough to understand independently, with clear input, scope and expected output.

| WORK ORDER | WORK RESULT |
| --- | --- |
| Task ID and objective | Same ID and completion status |
| Owner, artifacts and allowed actions | Changes and attribution |
| Inputs, dependencies and environment | Evidence and unmet criteria |
| Approvals, acceptance and stop conditions | Blockers, approval requests and next action |

Use a compact protocol rather than copying the whole conversation. A child should be able to report partial completion or missing input without inventing results. The coordinator is responsible for resolving outstanding dependencies and consolidating the outcome.

See [communication skill](skills/inter-agent-communication/SKILL.md) and [a worked example](examples/work-order-result.md).

## 8. Dynamic model selection and cost

A worker may need a stronger model than a coordinator. Model choice should depend on the task, uncertainty, required quality and risk, not the title of the agent.

Use configurable model classes for routine work, complex implementation, architecture and assurance. Establish a qualified default, allow supported overrides, and verify the effective model where the harness exposes it. For objective checks, a deterministic script is often a better choice than another model call.

I prefer to optimize **cost per accepted result**, including coordination, duplicated context, failed attempts, testing and rework. Compare equivalent tasks with the same acceptance criteria, record the number of runs, and distinguish credits, tokens and latency. Do not claim general savings based on a single experiment or a cheaper path that skipped required work.

Track the effective model, routes taken, task status, tool failures and relevant acceptance evidence. Where the harness exposes reliable metrics, use them to diagnose rework and compare cost and latency; do not infer missing accounting from proxies.

See [dynamic model routing](skills/dynamic-model-routing/SKILL.md), [credit-aware execution](skills/credit-aware-execution/SKILL.md) and [OpenAI's deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist).

## 9. Skills, knowledge, tools and context

A good specialist does not need to know everything. It needs the right knowledge and the right tools for the task.

Keep shared contracts separate from role-essential skills, detailed on-demand references and task-specific context. Knowledge is the information available to the organization; context is the portion actually supplied to a model for a particular task. Persist only useful, authorized state and verify its relevance, freshness and provenance before reuse. Do not assume that a child's context is identical to the coordinator's. The [Agent Skills specification](https://agentskills.io/specification) is a useful portable format for reusable procedures. The runtime still determines how skills are discovered and loaded.

Maintain a capability inventory: documented, installed, configured, discovered, callable, authenticated, authorized and successfully executed are different states. Give roles narrowly scoped tools and distinguish read, write and destructive operations. A missing tool does not authorize an alternative action.

See [knowledge and capability architecture](skills/knowledge-and-tool-architecture/SKILL.md).

## 10. Governance and human authorization

![Three-layer governance: instructions, runtime controls and security boundaries](assets/governance.webp)

Instructions establish expectations, runtime policies can restrict recognized operations, and operating-system or service permissions define actual access. These layers complement one another. A prompt asking an agent not to write is not filesystem isolation; a hook that denies recognized tool calls is not automatically a security boundary.

Keep approvals tied to the exact action, target and environment. When approval is missing, the coordinator can continue unrelated authorized work while holding dependent operations. Mandatory provider consent remains independent. Never substitute another transport to bypass a refusal.

Test failures as well as successful calls: malformed events, unknown identities, stale configuration, denied permissions and timeout behavior. Document limitations rather than assuming a hook covers every possible execution path.

See [governance and authorization](skills/governance-and-authorization/SKILL.md). [OpenAI's guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) discusses layered guardrails and human intervention.

## 11. Quality assurance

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

## 12. Lifecycle and migration

![Lifecycle from baseline to qualified candidate and installed acceptance](assets/lifecycle.webp)

Treat the organization like a software product: version contracts, generate definitions reproducibly, validate in an isolated environment, freeze a qualified candidate and test packaging, upgrade and rollback. Preserve user-owned settings and secrets; automate discovery and safe checks, not consent.

The same architecture can be adapted to a different harness, but the implementation must be checked against that harness's actual behavior. Microsoft documents differences between the Local and Copilot harnesses, including delegation, configuration and MCP compatibility ([migration guide](https://code.visualstudio.com/docs/agent-customization/migrate-customizations)). Do not assume a working configuration in one surface is portable without changes.

See the [lifecycle skill](skills/organization-lifecycle/SKILL.md) and [migration checklist](examples/migration-checklist.md).

## 13. Case study: a software studio building web apps

Imagine a small software studio that designs, builds and maintains web applications for its clients. The coordinator handles incoming requests; the delivery lead manages implementation dependencies; an architect advises on larger design decisions. Backend, frontend and UX/content specialists own distinct artifacts, while independent QA reviews higher-risk changes.

![Web App Studio — seven agent roles, ownership and adaptive delegation](assets/case-study-organization.webp)

| Request | Execution route |
| --- | --- |
| Explain the current onboarding flow | Coordinator reads the relevant contract and answers. |
| Correct a tooltip | Coordinator delegates directly to the UX/content specialist. |
| Add a dashboard widget | Delivery lead coordinates backend and frontend work. |
| Introduce workspace invitations | Architect if the access model changes, then lead, specialists and independent QA. |
| Deploy an accepted change | Hold the deployment until the human owner authorizes that exact operation. |

The roles remain stable; the execution route adapts to the work.

![Workspace invitations — backend, frontend, UX/content, QA and deployment approval](assets/case-study-workflow.webp)

**Explore the [complete software studio case study](examples/README.md)** for the role contracts, ownership map, routing decisions, work orders and results, dependency handling and acceptance gates. The [organization manifest](examples/organization.json) provides a concrete starting point for your own design.

## 14. References and contributions

The main sources are the engineering and developer documentation of Anthropic, OpenAI and Microsoft, plus the Agent Skills specification. See the [focused source list](SOURCES.md) for what each reference supports. These sources inform the principles; the contract layout, route selection and ownership rules are my proposed engineering approach, not an official provider standard.

I will keep extending both collections as the harnesses evolve, with more implementation patterns, practical examples and validation techniques. Contributions for other harnesses, corrections, useful test scenarios and practical improvements are welcome. See [Contributing](CONTRIBUTING.md) for the structure and evidence expectations.

[License](LICENSE)
