# Harness-specific skills

The [general skills](../general-skills/README.md) say what a good organization needs. These skills say how to build it in one particular harness: which file, which field, which tool name, what the runtime enforces and what it only suggests.

That difference matters more than it looks. "Give each role only the tools it needs" is a principle. Whether a tool list is enforced, how a misspelled name is treated and whether a dispatched agent sees the workspace instructions are facts about a harness, and they decide whether the principle holds.

## Harnesses covered

| Harness | Folder | Status |
| --- | --- | --- |
| **GitHub Copilot** in VS Code (the Copilot harness, not the deprecated Local one) | [github-copilot/](github-copilot/README.md) | 12 skills, including migration from the Local harness |
| Claude Code | not yet | Contribution welcome |
| OpenAI Codex | not yet | Contribution welcome |
| Cursor, and others | not yet | Contribution welcome |

## What a harness folder contains

Each harness gets one folder with a `README.md` and one subfolder per skill. A complete set answers the same questions the Copilot set does:

| Question | Copilot skill that answers it |
| --- | --- |
| What is this harness, where do files live, what is enforced? | copilot-harness-foundations |
| How do I keep many agent definitions maintainable? | copilot-organization-as-code |
| How is one agent defined? | copilot-custom-agents |
| How does one agent dispatch another? | copilot-delegation-and-subagents |
| Which instructions reach which agent? | copilot-instructions-and-context |
| How do skills and external knowledge load? | copilot-skills-and-knowledge |
| How are integrations configured and granted? | copilot-mcp-and-tool-grants |
| What can intercept a tool call? | copilot-hooks-and-governance |
| How does a human approve something? | copilot-approvals-and-authorization |
| How is the model chosen and verified? | copilot-model-selection |
| How do I prove it works in a real session? | copilot-session-qualification |
| How do I move here from somewhere else? | copilot-harness-migration |

If you know another harness well, that table is the outline of your contribution. See [Contributing](../CONTRIBUTING.md).

[Back to the handbook](../README.md)
