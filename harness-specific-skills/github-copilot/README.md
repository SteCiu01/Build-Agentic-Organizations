# GitHub Copilot skills

Twelve skills for building an agentic organization on the **Copilot harness** in VS Code: the shared runtime that also powers GitHub Copilot CLI and the GitHub Copilot app. They are the technical counterpart of the [general skills](../../general-skills/README.md).

They do not cover the older **Local** harness, which Microsoft has deprecated and plans to remove in February 2027, except to migrate away from it.

![Where an organization lives in the Copilot harness](../../assets/copilot-harness-map.png)

## Choose your starting point

| Your situation | Path |
| --- | --- |
| **New organization on Copilot** | [Foundations](copilot-harness-foundations/SKILL.md), then [organization as code](copilot-organization-as-code/SKILL.md) and [custom agents](copilot-custom-agents/SKILL.md). Add the rest as your design needs them. |
| **Existing organization on the Local harness** | [Migration](copilot-harness-migration/SKILL.md) first. It sends you to the other skills step by step. |
| **Existing Copilot organization that misbehaves** | Go to the symptom in the table below. |

## Skill catalog

| Skill | General skill it implements | Read it when |
| --- | --- | --- |
| [copilot-harness-foundations](copilot-harness-foundations/SKILL.md) | (all) | You need the file locations, what loads when, and what is enforced versus advisory |
| [copilot-organization-as-code](copilot-organization-as-code/SKILL.md) | organization-contracts | You have more agents than you can maintain by hand |
| [copilot-custom-agents](copilot-custom-agents/SKILL.md) | agent-instruction-writing, capability-and-tool-design | You write or lint `.agent.md` files, or a grant resolves to nothing |
| [copilot-delegation-and-subagents](copilot-delegation-and-subagents/SKILL.md) | adaptive-orchestration, inter-agent-communication | You build a coordinator, or dispatched agents return nothing |
| [copilot-instructions-and-context](copilot-instructions-and-context/SKILL.md) | context-engineering | Dispatched agents ignore workspace rules |
| [copilot-skills-and-knowledge](copilot-skills-and-knowledge/SKILL.md) | context-engineering | You add house skills or wire in a vendor skill library |
| [copilot-mcp-and-tool-grants](copilot-mcp-and-tool-grants/SKILL.md) | capability-and-tool-design | You add an integration, or move servers out of `.vscode/mcp.json` |
| [copilot-hooks-and-governance](copilot-hooks-and-governance/SKILL.md) | governance-and-authorization | Instructions alone are not enough |
| [copilot-approvals-and-authorization](copilot-approvals-and-authorization/SKILL.md) | governance-and-authorization | You design approval gates, or run long Autopilot sessions |
| [copilot-model-selection](copilot-model-selection/SKILL.md) | dynamic-model-routing, credit-aware-execution | A dispatched agent runs on an unexpected model |
| [copilot-session-qualification](copilot-session-qualification/SKILL.md) | organization-validation, organization-lifecycle | Before a release, and after every VS Code or Copilot update |
| [copilot-harness-migration](copilot-harness-migration/SKILL.md) | organization-lifecycle | You come from the Local harness |

Three skills carry reference files with larger examples: [source file shapes](copilot-organization-as-code/references/source-examples.md), [two rendered agent files](copilot-custom-agents/references/agent-file-example.md) and a [governance hook policy and skeleton](copilot-hooks-and-governance/references/governance-hook.md).

## Ten facts that shape everything

1. **The `tools` list requests the native tool surface.** If the effective `agent` grant is absent, native `task` dispatch through that grant is unavailable. This is not a guarantee about all execution capabilities; qualify the effective tool inventory and actual security boundaries.
2. **There is no enforced allowlist of destinations in the agent file.** The `agents:` field belongs to Local. A `preToolUse` route guard is the runtime check.
3. **Unknown tool names are ignored without an error.** Lint every grant.
4. **Project instructions reach the selected agent.** Embed binding rules in every agent body.
5. **Only the root meets the human**, in the sessions observed. Questions, sign-ins and approvals go through it.
6. **Agents, hooks and MCP configuration load at session start.** Open a new session after a change.
7. **A hook can deny a tool call, and a timed-out hook lets it through.** Defense in depth, not a boundary.
8. **MCP servers belong in workspace-root `.mcp.json`**, each with an exact `tools` list.
9. **A model in frontmatter is a preference.** Set it on the dispatch and verify what ran.
10. **Permission levels and Autopilot are not authorization.** The organization's approval is its own protocol.

Each skill says which of its statements are **documented** by Microsoft or GitHub and which were **observed** while qualifying a large organization.

## What the evidence is

| Label | Basis | How to reproduce |
| --- | --- | --- |
| **Documented** | The provider pages listed under Sources in each skill | Read the current page |
| **Observed** | Real editor sessions on the versions under Compatibility, during the qualification of an organization of more than fifty agents: native and nested delegation, routing and escalation, explicit model selection with effective-model verification, generated agent definitions with embedded contracts, exact tool grants, native MCP configuration and owner-controlled folder trust, governance hooks and root identity, approval requests with provenance checks, session readiness and recovery | The numbered **Checks** at the end of each skill, run in a disposable workspace with harmless fixtures |
| **Simulated** | Offline runs with synthetic input: hook scripts fed recorded or hand-written events, generators and validators run against fixtures | The offline step in each skill's test section |
| **Illustrative** | The reference files: source shapes, rendered agent files, the hook policy and skeleton, and everything about the Web App Studio (examples to adapt, not a roster or ready-to-install definitions) | Not evidence. Adapt, then qualify. |

Observations are stated as behavior to reproduce with the Checks in each skill. Where an observation contradicts or goes beyond the documentation, the skill says so next to it. Nothing here claims that a behavior holds on a version it was not seen on.

## Compatibility

Provider documentation as of 16 December 2026. Field observations are from Copilot runtime 1.0.x in VS Code 1.131 on Windows. The harness changes quickly: file formats, tool names, model behavior and hook semantics can all move between releases. Treat every observed behavior as something to re-verify on your version, and use [copilot-session-qualification](copilot-session-qualification/SKILL.md) to do it.

These skills are guidance. They install nothing, change no setting and grant no permission. This repository is not affiliated with or endorsed by Microsoft or GitHub.

[All harnesses](../README.md) · [Back to the handbook](../../README.md)
