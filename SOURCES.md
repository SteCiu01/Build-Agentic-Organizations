# Sources and scope

Official references consulted on 16 December 2026. This is a focused reading list, not an endorsement of this repository by any vendor. The organization's contract structure, ownership policy and work-order protocol are proposed engineering patterns synthesized from practical experience; the providers do not prescribe this exact design.

| Reference | What it supports |
| --- | --- |
| [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | Simplicity, routing, parallel work, orchestrator-worker and evaluator patterns |
| [OpenAI — A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) | Incremental orchestration, model choice, tools, guardrails, human intervention |
| [OpenAI — Multi-agent](https://developers.openai.com/api/docs/guides/agents-api/multi-agent) | Independent bounded tasks, coordination and shared-file conflicts |
| [OpenAI — Deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist) | Evaluation, cost and latency comparisons, readiness |
| [Agent Skills — Specification](https://agentskills.io/specification) | Portable skill structure and progressive disclosure |
| [Microsoft — Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses) | Runtime role, model, tools and approvals |
| [Microsoft — Custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents) and [Subagents](https://code.visualstudio.com/docs/agents/run/subagents) | Native roles, model/tool configuration, visibility vs invocation and harness differences |
| [Microsoft — Hooks](https://code.visualstudio.com/docs/agent-customization/hooks) | Supported lifecycle hooks and version-dependent behavior |
| [Microsoft — Agent skills](https://code.visualstudio.com/docs/agent-customization/agent-skills) | Discovery and use in VS Code |
| [Microsoft — Migration](https://code.visualstudio.com/docs/agent-customization/migrate-customizations) and [MCP configuration](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) | Local-to-Copilot conversion, native/forwarded configuration, secret limitations |

Documentation is living material. Check the latest provider reference and your actual running version before using a mechanism. No private benchmark results or proprietary implementation are reproduced here.
