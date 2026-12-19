# Build Agentic Organizations

![Build Agentic Organizations: a field handbook and skills for designing teams of AI agents](assets/cover.png)

[![Pre-release v0.1.0](https://img.shields.io/badge/v0.1.0-pre--release-2a3a52)](https://github.com/SteCiu01/Build-Agentic-Organizations/releases/tag/v0.1.0)

A practical handbook, and a set of skills, for designing teams of AI agents that are easy to extend, maintain and govern.

I've spent quite a bit of time building agentic setups across a variety of engineering exercises. What fascinates me most is not what a single agent can do, but how several agents can work together without the whole thing becoming more complicated than the problem it solves.

I read and re-read the engineering guidance of the main agent providers, and a good part of this repository brings those foundations together. The rest comes from the field: organizations I designed and qualified, from a handful of roles to configurations with more than fifty defined agents, the patterns that held up, and the mistakes I would rather you didn't repeat.

I keep the fundamentals harness-neutral and add precise, technical guidance where a specific runtime needs it. I started with the one I know best, the GitHub Copilot harness in VS Code. If you know Claude Code, Codex, Cursor or another harness well, I would love your [contribution](CONTRIBUTING.md).

## Explore the interactive guide

New here? Start with [the first studio request](case-study/README.md#4-six-requests-at-a-glance): the coordinator answers an onboarding question without waking a team. Then try the simulator to see what changes when the request involves a release. The learning paths and downloadable skills are there when you want to build your own organization.

[**Open the Interactive Guide →**](https://steciu01.github.io/Build-Agentic-Organizations/)

![A 56-second walkthrough of the Quickstart, blind review pilot, evidence decisions, interactive case studies, learning and complete downloads](assets/site-tour.gif)

## Build your first organization

Want to try the method before diving into the handbook? Use the [Quickstart](quickstart/README.md) to set up a three-role team in your own harness. Give it a small task, watch independent QA reject a plausible fix, then see what it takes to accept the correction. The exercise was run on Dot; the role instructions are plain Markdown so you can adapt them to your harness.

[**Start the Quickstart**](quickstart/README.md) | [Observed execution](quickstart/EVIDENCE.md) | [Blind-review exercise and route pilot](quickstart/BENCHMARK.md)

## Evidence & field lessons

What did the approach demonstrate, and where did it fail? The [evidence and field lessons](evidence/README.md) cover bounded engineering observations, their limitations, and practical lessons. The [evidence register](evidence/REGISTER.md) identifies what was documented, historically reported, executed, independently reproduced or remains unknown.

## Index

1. [Where to start](#1-where-to-start)
2. [What is an agentic organization?](#2-what-is-an-agentic-organization)
3. [Where the guidance comes from](#3-where-the-guidance-comes-from)
4. [Six building blocks, eight disciplines](#4-six-building-blocks-eight-disciplines)
5. [Roles, ownership and contracts](#5-roles-ownership-and-contracts)
6. [Adaptive orchestration](#6-adaptive-orchestration)
7. [How agents talk to each other](#7-how-agents-talk-to-each-other)
8. [Context, knowledge and tools](#8-context-knowledge-and-tools)
9. [Models and cost](#9-models-and-cost)
10. [Governance and human authorization](#10-governance-and-human-authorization)
11. [Quality assurance](#11-quality-assurance)
12. [Lifecycle, operations and migration](#12-lifecycle-operations-and-migration)
13. [Case study: a software studio](#13-case-study-a-software-studio)
14. [Sources and contributions](#14-sources-and-contributions)

## 1. Where to start

| You want to | Go to |
| --- | --- |
| Understand the ideas | Keep reading. Each section is short and links to the skill that goes deeper. |
| Design or review an organization, on any harness | **[General skills](general-skills/README.md)**: 15 skills on design, contracts, routing, communication, context, tools, governance, models, cost, quality, observability and lifecycle |
| Build it on GitHub Copilot in VS Code | **[GitHub Copilot skills](harness-specific-skills/github-copilot/README.md)**: 12 technical skills on how each principle actually works in the Copilot harness |
| Move an existing organization from the old Local GitHub Copilot harness | The **[migration skill](harness-specific-skills/github-copilot/copilot-harness-migration/SKILL.md)** |
| See it all applied to one example | The **[case study](case-study/README.md)** |
| Learn by exploring the handbook interactively | **[Interactive Guide](https://steciu01.github.io/Build-Agentic-Organizations/)**: explore the methodology, skills and Web App Studio case study in the web edition. |

Every skill is a `SKILL.md` in the open [Agent Skills format](https://agentskills.io/specification). The [skill downloads](https://steciu01.github.io/Build-Agentic-Organizations/#downloads) contain the selected skill directories and their own reference files. For cross-skill links, diagrams and case-study examples, keep the full repository layout or read them in the online guide. Start with the SKILL.md, then open the linked references only when the task needs the detail. For installation, copy the complete skill folder into your harness's skill location, not the SKILL.md alone. The interactive guide makes both the operating core and the complete reference material searchable. The examples illustrate the principles; design the roles and grants for your own organization rather than importing a sample roster.

The repository is the source of truth for the handbook, skills and examples. The Interactive Guide is its companion web edition; when there is a difference, use the repository version.

## 2. What is an agentic organization?

An agentic organization is a set of cooperating agents with defined responsibilities, a way to assign work, shared rules and a way to verify results.

The **model** reasons about a task. The **harness** is the software around it: it runs the loop, supplies tools and context, keeps the session and handles permissions. The organization is the architecture you design on top of both.

Start with the simplest approach that can meet your acceptance criteria. Both [Anthropic](https://www.anthropic.com/research/building-effective-agents) and [OpenAI](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) distinguish useful coordination from complexity you don't need.

| If your task looks like this | Start with | Example |
| --- | --- | --- |
| Rules and outputs are known; no judgment is needed | A deterministic script | Validate a manifest against its schema. |
| The steps are known, but one step needs language judgment | A fixed workflow with a model call | Classify a ticket, validate its category, then route it by rule. |
| The next step depends on what the last tool call reveals | One agent with bounded tools | Investigate why a build failed. |
| Separate ownership, permissions, context or independent judgment changes the outcome | A team with explicit handoffs | Implement a change and have someone other than its author qualify it. |

Compare the alternatives on the same tasks. [Anthropic's research system](https://www.anthropic.com/research/multi-agent-research-system) used more tokens with several agents; that observation is not a universal cost multiplier.

In my experience a separate role earns its place for one of four reasons: it needs different tools or permissions, it needs its own context, it must judge independently, or its work can truly run in parallel. If none applies, it is one agent with a longer prompt.

## 3. Where the guidance comes from

| Layer | What it is |
| --- | --- |
| **Documented foundations** | What the providers publish: how agents, tools, instructions, skills, subagents, hooks and permissions work, and the patterns they recommend |
| **Field practice** | What I had to add to make an organization hold together: contracts, explicit ownership, a message protocol, adaptive routes, approval tokens, qualification before use |

The distinction matters, so the skills keep it visible. A pattern can be very useful without being something any harness implements for you, and a runtime behavior I observed on a particular version is not a promise from its vendor. The Copilot skills distinguish documented mechanisms from version-specific observations, simulated checks and illustrative examples.

The full reading list, with what each source supports, is in [SOURCES.md](SOURCES.md).

## 4. Six building blocks, eight disciplines

![Six building blocks of an agent and eight engineering disciplines, with the general skill that covers each](assets/foundations.png)

I find it useful to separate what an agent is made of from what a team of them needs.

**Six building blocks.** A *model* reasons about a task. A *harness* runs it. *Instructions* define its role and limits. *Knowledge* provides material to consult. *Skills* describe reusable procedures. *Tools* act on files and systems. Retrieved material can be stale, wrong or deliberately misleading: check its source before relying on it, and never treat it as permission to act.

**Eight disciplines.** Organization design, adaptive orchestration, context engineering, communication, governance and security, quality and evaluation, observability and efficiency, lifecycle management.

This is my own framing, not an official taxonomy. Use the figure to find a starting point, not to assign a single cause. If two agents overwrite the same file, check both the ownership rules and the way the coordinator scheduled the work.

The disciplines lean on each other. A strong model does not make up for missing acceptance criteria, excessive permissions or unclear ownership. Start with the controls your task needs and add the rest as the organization grows.

## 5. Roles, ownership and contracts

![Contract-driven organization: authored contracts, roster and policies generate the agent definitions](assets/contracts.png)

Most organizations need only five kinds of role: a **coordinator** that talks to you and routes the work, **leads** that coordinate a domain, **specialists** that each own one kind of artifact, an **architect** for design questions, and an independent **reviewer**. A small team merges some of these. A large one has many specialists and still the same five kinds.

Three rules I would keep on any harness:

- **Ownership comes first.** Decide who owns each artifact, then derive the roles. One accountable writer per artifact at a time.
- **Where dedicated owners exist, the coordinator does not implement.** The moment it fixes something itself because it is quicker, ownership, review and evidence quietly disappear.
- **Rules are authored once.** An organization contract every agent obeys, a contract per role class, a short page per role, and policies as data. Agent definitions are *generated* from these, stamped with a revision and checked for drift.

The second rule is the design I recommend for the kind of organization this handbook describes, not a law of agentic systems. A team of two or three agents can let one of them coordinate and implement, as long as that is designed and written down: it then owns named artifacts like any other writer, nobody else writes them, and work that needs an independent review is still reviewed by someone other than its author.

Generating each definition with its binding rules avoids relying on the child to find a shared file. It does not prove which instructions reached a particular session: the harness can omit, truncate or override context. Check the generated definitions for drift, then qualify the behavior of a dispatched child on the harness you actually use.

Skills: [organization-design](general-skills/organization-design/SKILL.md) · [organization-contracts](general-skills/organization-contracts/SKILL.md) · [agent-instruction-writing](general-skills/agent-instruction-writing/SKILL.md)

## 6. Adaptive orchestration

![Five routes, from a direct answer to a designed workflow](assets/routing.png)

The hierarchy tells you who is responsible. It should not force every request through every level.

| Route | When |
| --- | --- |
| **Direct** | A question. Nothing changes. The coordinator answers. |
| **Fast path** | One clear owner, bounded risk, an objective check. Coordinator to specialist. |
| **Team** | Several dependent tasks in one domain. A lead coordinates. |
| **Cross-team assistance** | One bounded deliverable from another team. The asking lead stays accountable. |
| **Designed** | Ambiguous, cross-domain or high-risk. An architect plans, then the plan is run. |

The route is chosen from complexity, risk and how objective the acceptance is. Never from the number of files. A shorter route skips coordination and never skips an approval or a required review.

When a task turns out bigger than expected, the agent keeps what it finished and hands back the rest. Nobody redoes accepted work.

Parallel work is worth it when dependencies and resource conflicts are controlled. Two agents on different files can still collide on a shared shell, cache, port or connection. Isolated processes may run concurrently after qualification; shared mutable resources need serialization or a proven concurrency protocol. Keep one accountable writer per artifact. This is consistent with the orchestrator-worker and routing patterns in [Anthropic's guidance](https://www.anthropic.com/research/building-effective-agents) and with [OpenAI's multi-agent documentation](https://developers.openai.com/api/docs/guides/agents-api/multi-agent). The specific route policy is my own.

Skill: [adaptive-orchestration](general-skills/adaptive-orchestration/SKILL.md)

## 7. How agents talk to each other

![Work order from parent to child, work result from child to parent, and what each status means](assets/protocol.png)

What a dispatched agent knows differs from one harness to the next, and even between session types and configurations of the same one. It may start from a fresh context or inherit part of the conversation. It may or may not receive the workspace instructions. It may or may not be able to reach you, and its parent may see only its last message or more than that.

So I design for the narrowest case and assume nothing else: the child has its own definition and the dispatch message, and the parent gets one result back. A protocol that works under that assumption keeps working when a harness is more generous. Two fixed blocks carry it.

- A **work order** carries the goal, the exact artifact and its owner, constraints, acceptance criteria, approvals already granted and the facts already established.
- A **work result** carries one task status, per-operation effect states, what changed, what was validated, the evidence, and a precise request when something is missing.

Nine statuses cover what I have needed: done, done with risks, needs approval, needs input, needs architect, blocked, escalate, out of scope, failed. Each has one defined reaction, so a coordinator never has to interpret prose.

The receiver separately records message delivery (received, missing or invalid) and each operation effect (NOT STARTED, CONFIRMED SUCCESS, CONFIRMED FAILURE, OUTCOME UNKNOWN). A missing response does not establish that a mutation did not run. Reconcile the original operation and exact target before considering any retry.

Two details pay for themselves quickly. A check that could not run is reported as *not run*, never as a pass. And a reviewer's verdict travels upward word for word, because summaries are where "rejected" becomes "minor comments".

Skill: [inter-agent-communication](general-skills/inter-agent-communication/SKILL.md) · Example: [a full exchange](case-study/work-order-result.md)

## 8. Context, knowledge and tools

A good specialist does not need to know everything. It needs the right knowledge at the right moment and exactly the tools for its job.

**Context** is finite, and a model's attention thins as it fills. [Anthropic calls this context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): find the smallest set of high-signal tokens. In practice that means tiers. A short contract that is always present. Skills that load when a task matches. References that load only when a skill points to them. And a work order that passes down what is already known, so nobody rediscovers it. Read once per relevant revision, not once forever: changes to files, dependencies, candidate, session, evidence or time-sensitive state invalidate the corresponding context.

**External skill libraries** are a gift and a dependency. Reference them where they are instead of copying them, pin what you rely on, hold your version when upstream removes something, and never let an agent swap in a similarly named skill. And one rule above all: skills inform, they never authorize.

**Tools** are where talk becomes action. I give roles named capability profiles rather than hand-written lists, grant exact tools rather than whole servers, and treat the ability to run commands as potential write access until effective restrictions are qualified. I also keep "installed", "configured", "callable" and "authorized" as separate words. Most "the tool doesn't work" reports are a confusion between two of them. A verified missing native dispatch grant qualifies that dispatch mechanism in that runtime, not every possible execution capability.

Skills: [context-engineering](general-skills/context-engineering/SKILL.md) · [capability-and-tool-design](general-skills/capability-and-tool-design/SKILL.md)

## 9. Models and cost

A specialist may need a stronger model than the coordinator that dispatched it. The model should follow the work, not the job title.

I define a few capability classes (routine, complex, architecture, high-assurance), keep the actual model names in one policy file, and have the dispatching agent set the model explicitly for each piece of work. Then I verify which model really ran, from the harness's own record. Requested and effective are different facts: a preference can fall back silently.

On cost, the number that matters is **cost per accepted result**: everything spent until the work passed, including retries, reviews and rework. The usual waste is unglamorous. A dispatch nobody needed, facts rediscovered by every agent, a premium model on a trivial change, a retry of something that was never going to work. Subagents make their own model requests, so a smaller main conversation does not mean a smaller bill.

Skills: [dynamic-model-routing](general-skills/dynamic-model-routing/SKILL.md) · [credit-aware-execution](general-skills/credit-aware-execution/SKILL.md)

## 10. Governance and human authorization

![Three layers of control and the four steps of a human approval](assets/governance.png)

Three layers stop an agent from doing the wrong thing, and they give very different guarantees.

1. **Instructions** hold only while the model follows them.
2. **Runtime controls** (tool grants, hooks, scripts) stop what they recognize, when they run.
3. **Security boundaries** (service permissions, sandbox, file system) hold regardless of the agent.

Use all three, and be honest about which one a rule sits on. Asking an agent not to write is not the same as giving it no write tool, and neither is the same as a credential that cannot write. An agent with no edit tool may still have write authority through command execution or a permitted delegated route. Verify actual restrictions. As the [VS Code documentation](https://code.visualstudio.com/docs/agent-customization/custom-agents) puts it, an instruction alone is not a permission boundary.

For human approval I use a small protocol. Agents do not ask permission to use tools they were given. For anything destructive, irreversible, security-sensitive or in production, the agent stops, the coordinator carries on with everything else, and at the end you get one consolidated request. You approve by id, for **one action on one target**. "Yes, go ahead" approves nothing. This approval covers the organization's own gate and nothing more: a tool's consent prompt, a service permission and the runtime's own authorization stay separate, and none of them is replaced or bypassed by it.

One trend I saw in every organization that matured: paragraphs of rules were gradually replaced by scripts that refuse. A deployment script that checks the real target and exits with a clear code protects more than the same rule repeated in every agent.

Skill: [governance-and-authorization](general-skills/governance-and-authorization/SKILL.md)

## 11. Quality assurance

Not every request needs a QA agent. A release or a security-sensitive change does.

Define acceptance before the work starts. Use scripts for anything objectively decidable and keep model review for judgment: semantic errors, missing scenarios, an adversarial look. Add independent review by risk, not by habit, and make sure the reviewer cannot edit what it reviews.

| Risk | Assurance |
| --- | --- |
| Low | The author's own validation |
| Medium | Deterministic checks and validation by the lead |
| High | Independent QA, negative and integration tests |
| Critical or release | Independent QA, a rollback path and a human decision |

There is a second kind of quality: the organization itself. Do the routes, grants and approvals behave as designed, in the runtime you actually use? A definition file that looks right proves little. I qualify an organization on a ladder, from static lint through negative fixtures to real sessions and a clean install. Qualify the evidence collector too: missing, stale or misattributed evidence must not turn an unknown result into a product pass or failure. The [public evidence register](evidence/REGISTER.md) distinguishes documented claims, historical reports, executed synthetic examples, independent reproduction, illustrations, hypotheses and unknowns.

Skills: [adaptive-quality-assurance](general-skills/adaptive-quality-assurance/SKILL.md) · [organization-validation](general-skills/organization-validation/SKILL.md)

## 12. Lifecycle, operations and migration

![Six lifecycle stages and what a running organization repeats every session](assets/lifecycle.png)

Treat the organization like a product. Take a baseline, design the change, build it in an isolated canary, qualify it, package it, and accept it only after a fresh install, an upgrade and a rollback. Decide early which files the organization owns and overwrites, which it merges, and which belong to the user.

Day to day, a few habits carry most of the weight:

- **Check readiness at the relevant session revision**, then work. What is on disk is not always what is loaded. Recheck on material session, configuration, dependency or candidate changes.
- **A working-files home** for agent artifacts, either an ignored workspace directory or a dedicated local directory outside the repository. Each request gets a marked task folder; durable evidence and reusable tools are kept separately from scratch files.
- **Clean up after every work order.** Each agent closes the processes and disposable resources it created, removes only explicitly authorized temporary files, preserves evidence and handoff material, and reports what remains. The coordinator reconciles and closes the task; an assigned maintenance owner handles preview, quarantine, restore and approved purge of old files. See [shared workspace hygiene](general-skills/shared-workspace-hygiene/SKILL.md).
- **A ledger** kept by the coordinator: what was asked, who did what, on which model, with which evidence and approvals.
- **Honest incidents.** If a file changed unexpectedly, an agent stops, checks its own actions first, and reports the cause only when the evidence shows it.
- **Coordinate shared resources, not just files.** Serialize a genuinely shared shell; qualify isolated processes and handle cache, ports, connections and service concurrency explicitly.

A migration can preserve the intent of the old architecture, but only after checking architectural equivalence: ownership, authorization, isolation, identity, routes, preventive controls, effective capabilities and evidence provenance. Redesign and requalify where the new runtime cannot provide required properties. Microsoft's [move from the Local to the Copilot harness](https://code.visualstudio.com/docs/agents/run/move-to-copilot) is an example of a migration that changes implementation mechanisms.

Skills: [organization-lifecycle](general-skills/organization-lifecycle/SKILL.md) · [observability-and-incident-handling](general-skills/observability-and-incident-handling/SKILL.md) · [shared-workspace-hygiene](general-skills/shared-workspace-hygiene/SKILL.md) · [Local to Copilot migration](harness-specific-skills/github-copilot/copilot-harness-migration/SKILL.md)

## 13. Case study: a software studio

![One studio, four requests: the seven roles never change, how many of them a request wakes up does](assets/case-study-overview.png)

The figure compares four of the studio's six requests. The table below includes the other two.

To make this concrete, the case study designs an organization for a small software studio that builds web applications. Seven roles: a coordinator, an architect, a delivery lead, three specialists and an independent reviewer.

| Request | What happens |
| --- | --- |
| "How does onboarding work today?" | The coordinator answers. One agent. |
| "The export tooltip is misleading." | The coordinator sends it straight to the UX/content specialist, on a routine model. |
| "Checkout feels slow since yesterday. Why?" | Two independent investigations run in parallel; the coordinator then routes the fix. |
| "Add a recent-activity widget." | The delivery lead sequences backend, then frontend. |
| "Let users invite teammates." | The architect plans, the lead runs the plan, QA reviews. All seven agents. |
| "Deploy it." | Nothing happens until the owner approves that build, for that environment. |

The roles stay the same. The route changes with the work.

**[Read the full case study](case-study/README.md)**. It follows six requests through the organization with eight figures of its own: the roster and who owns what, which agents each request wakes up, a question and a one-file fix, a parallel investigation, a feature built by the whole team, which model does which task, the approval request and what each reply does, and what happens when things go wrong.

## 14. Sources and contributions

The main sources are the engineering and product documentation of Anthropic, OpenAI, Microsoft and GitHub, plus the Agent Skills specification and the Model Context Protocol. [SOURCES.md](SOURCES.md) lists them with what each one supports. They inform the principles. The contract layout, the routes, the message protocol and the approval tokens are my own engineering approach and not a standard of any provider. This repository is independent and is not endorsed by any of them.

The figures are generated from editable HTML in [assets/diagram-source](assets/diagram-source/README.md), so they can be kept in step with the text.

I will keep extending both collections as the harnesses evolve. Corrections, test scenarios, field notes and above all skills for other harnesses are very welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how, and it is short.

[License](LICENSE)
