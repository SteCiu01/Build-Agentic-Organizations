# Sources and scope

Official references consulted on 16 December 2026. This is a focused reading list, not an endorsement of this repository by any vendor. I use these sources to ground the fundamentals and to inform my own adaptations of contracts, ownership, orchestration and lifecycle management. The five structural elements and eight engineering disciplines in the handbook are a design framework, not an official provider taxonomy.

| Reference | What it supports |
| --- | --- |
| [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | Simplicity, routing, parallel work, orchestrator-worker and evaluator patterns |
| [OpenAI — A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) | Agent design foundations, model choice, tools, instructions, orchestration, guardrails and human intervention |
| [OpenAI — Multi-agent](https://developers.openai.com/api/docs/guides/agents-api/multi-agent) | Independent bounded tasks, coordination and shared-file conflicts |
| [OpenAI — Deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist) | Evaluation, cost and latency comparisons, readiness |
| [Agent Skills — Specification](https://agentskills.io/specification) | Portable skill structure and progressive disclosure |
| [Microsoft — Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses) | Runtime role, model, tools, context, sessions and approvals |
| [Microsoft — Custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents) and [Subagents](https://code.visualstudio.com/docs/agents/run/subagents) | Native roles, model/tool configuration, visibility vs invocation and harness differences |
| [Microsoft — Hooks](https://code.visualstudio.com/docs/agent-customization/hooks) | Supported lifecycle hooks and version-dependent behavior |
| [Microsoft — Agent skills](https://code.visualstudio.com/docs/agent-customization/agent-skills) | Discovery and use in VS Code |
| [Microsoft — Migration](https://code.visualstudio.com/docs/agent-customization/migrate-customizations) and [MCP configuration](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) | Local-to-Copilot conversion, native/forwarded configuration, secret limitations |

Documentation is living material. Check the latest provider reference and your actual running version before using a mechanism.
