# Sources and scope

These are the public references behind this repository, as of 16 December 2026. Documentation is living material: check the current page and your running version before relying on a mechanism.

This is a reading list, not an endorsement. Observations from real sessions are author-reported; private session logs and receipts are not included. Acceptance checks are reproducible recipes, not published test receipts. No provider named here reviewed or approved this repository. The sources ground the fundamentals. The six building blocks, the eight disciplines, the contract layers, the routes, the work order and result protocol and the approval tokens are my own engineering approach.

## Agent design and multi-agent systems

| Reference | What it supports here |
| --- | --- |
| Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Start simple. Workflows versus agents. Routing, parallelization, orchestrator-worker and evaluator-optimizer patterns. |
| Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system) | When multiple agents help, what they cost in tokens, how to brief a subagent, scaling effort to the task |
| Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | Context as a finite resource, the right altitude for instructions, the smallest high-signal set |
| Anthropic, [Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) | Tools as an interface designed for a model |
| OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) | Model, tools and instructions as foundations. Single versus multi-agent. Layered guardrails and human intervention. |
| OpenAI, [Multi-agent](https://developers.openai.com/api/docs/guides/agents-api/multi-agent) | Independent bounded tasks, separate contexts, coordination by a main agent |
| OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist) | Evaluation, cost and latency before deployment |

## Open formats

| Reference | What it supports here |
| --- | --- |
| [Agent Skills specification](https://agentskills.io/specification) | The format of every skill in this repository. Progressive disclosure. |
| [AGENTS.md](https://agents.md/) | The cross-agent project instruction file |
| [Model Context Protocol](https://modelcontextprotocol.io/) | The standard behind tool integrations |

## The Copilot harness in VS Code

| Reference | What it supports here |
| --- | --- |
| Microsoft, [Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses) | What a harness is, and how it differs from model, role and execution environment |
| Microsoft, [Choose an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses) | Copilot, Local, Claude, Codex and the Cloud target. Local deprecation. |
| Microsoft, [Move from the Local to the Copilot harness](https://code.visualstudio.com/docs/agents/run/move-to-copilot) | Why and how to move. Compatibility checklist. |
| Microsoft, [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations) | Item-by-item migration: MCP, prompt files, user agents, configured locations, hooks |
| Microsoft, [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents) | Creating and verifying agents. Handoffs. Instructions are not a permission boundary. |
| Microsoft, [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference) | Frontmatter fields, the tools list, harness compatibility, fields not forwarded to the runtime |
| Microsoft, [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents) | Delegation, custom agents as subagents, Local compatibility |
| Microsoft, [Custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) | Instruction files and locations per harness |
| Microsoft, [Use Agent Skills in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) and [Agent Skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | Skill locations, frontmatter, invocation, forked context |
| Microsoft, [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) | Native `.mcp.json`, the portable format, environment references, editor forwarding |
| Microsoft, [Configure agent hooks in VS Code](https://code.visualstudio.com/docs/agent-customization/hooks) | Hook sources, trust, events, decisions, troubleshooting |
| Microsoft, [Manage approvals and permissions](https://code.visualstudio.com/docs/agents/run/approvals) | Permission levels, tool approvals, terminal rules, Autopilot |
| Microsoft, [Work with agents in worktrees](https://code.visualstudio.com/docs/agents/run/worktrees) | Folder versus worktree isolation |
| GitHub, [Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference) | Hook locations, configuration, payloads, decision control, failure behavior |
| GitHub, [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration) | Frontmatter properties, tool aliases, unrecognized tool names ignored |
| GitHub, [Copilot customization cheat sheet](https://docs.github.com/en/copilot/reference/customization-cheat-sheet) | Where each customization type lives |
| GitHub, [Configuring GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/configure-copilot-cli) | Trusted directories (`trustedFolders` in `config.json`), `COPILOT_HOME` |

## Field experience

The "pitfalls seen in practice" and every statement marked **observed** come from building, running and migrating real agent organizations, from a handful of agents to more than fifty, on the VS Code Local harness and then on the Copilot harness (Copilot runtime 1.0.x, late 2026).

Observed behavior is specific to the versions it was seen on and is offered as something to verify, not as a guarantee. Each Copilot skill ends with the checks that reproduce it.

Four kinds of statement appear in this repository, and they are kept apart:

| Kind | Meaning |
| --- | --- |
| **Documented** | Stated by a provider in the references above |
| **Observed** | Seen in real sessions on the versions named above; verify it on yours |
| **Simulated** | Exercised with synthetic input outside a live session, for example a hook fed recorded events |
| **Illustrative** | A reference configuration or example to adapt, such as the case study and the code skeletons. Not a tested implementation. |
