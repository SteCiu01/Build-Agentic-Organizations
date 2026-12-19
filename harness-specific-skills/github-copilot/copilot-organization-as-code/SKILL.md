---
name: copilot-organization-as-code
description: Lay out an agent organization for the Copilot harness as authored sources plus a generator - roster, contracts, role guidance, route, model and session policies, capability catalog, tool profiles - that renders .github/agents, records provenance and fails on drift. Use when an organization has more than a handful of agents, or when agent files are being edited by hand and diverging.
---

# Copilot organization as code

In the Copilot harness an organization is a folder of `.agent.md` files. Past ten or so, maintain them the way you maintain compiled output: from sources, with a build.

This is the Copilot implementation of the general skill [organization-contracts](../../../general-skills/organization-contracts/SKILL.md).

## Source layout

Maintain authored sources separately from generated agents: roster, organization/class/knowledge contracts, role files, route/model/session policies, tool profiles and MCP catalog, runtime scripts and tools, tests, and generated provenance. Keep machine-local detected state ignored, and resolve local paths at install time. Define task ownership, working-files root, retention and authorized cleanup in the authored organization; embed binding hygiene rules in every generated agent. When laying out a generator, read [the worked source tree](references/source-layout-and-build-examples.md#source-layout) and [illustrative roster and policy excerpts](references/source-examples.md); adapt them to the target, not as mandatory installable configuration.

## What the generator does

1. **Read** the authored sources and the machine-local environment record. Detect the environment when the record is missing: MCP server namespaces come from what is installed, never from a constant.
2. **Resolve** every capability profile to exact grants: built-in aliases and `server/tool` names. Reject an unknown profile, tool or model class, a missing grant declaration, or a profile that unexpectedly resolves to zero tools. A role explicitly assigned no optional tools is a valid, distinct policy choice.
3. **Derive routes.** Each role's destinations come from the route policy's from/to selectors. For this illustrative route policy, refuse declarations letting a specialist or QA dispatch, or a lead dispatch a lead. Treat rejected generation as a static policy check; qualify the effective restrictions in the destination harness.
4. **Render** each agent:
   - frontmatter: `name`, `description`, `user-invocable`, `disable-model-invocation`, `model` (dispatched roles only), `skills`, `tools`;
   - a "GENERATED, do not edit" comment naming the sources;
   - an identity line with the contract, class, role and configuration revisions;
   - organization contract, class contract, generated capabilities, delegation map, routing map and model policy (coordinators), knowledge rules, role guidance.
5. **Write** only after every agent rendered, then record provenance.
6. **`-Check`** regenerates in memory and exits non-zero on any difference from disk. This is the reproducibility gate.

Print a reminder at the end: open a new Copilot session and verify its effective configuration identity. A running session retained old definitions in the observed setup; never assume regeneration refreshed it.

## Rendering rules specific to Copilot

- **Single-line, canonical frontmatter.** Plain `key: value` lines, values in single quotes, lists as one-line flow lists. No quoted keys, no space before the colon, no inline comments. The reason is defensive: content the runtime does not recognize is ignored rather than reported, and an agent whose `tools` field is not read gets the documented default request for all available tools. Verify effective grants rather than assuming either successful loading or an empty effective grant.
- **Always emit `tools`.** Render an explicitly authorized no-optional-tool profile as `tools: []`; do not omit the field or add a tool just to satisfy lint. Qualify the effective tools in a fresh session before relying on the restriction.
- **Exact grants only.** No `*`, no `server/*`, no bare server name.
- **No `handoffs`, no agent-level `mcp-servers`.** See [copilot-custom-agents](../copilot-custom-agents/SKILL.md).
- **`model` only on roles the human cannot select.** For entry-point roles the human's model choice stands.
- **File name and `name` are stable.** Dispatch is by the exact `name`. Renaming a role breaks every route to it.
- **Absolute paths only where the runtime needs them** (hook commands, launcher arguments), written at install time for that machine.

## What the validator checks

Run it without a session, on every change:

| Area | Checks |
| --- | --- |
| **Inventory** | Every roster role has a file, no extra files, invocation flags match the roster |
| **Grants** | The lint list in [copilot-custom-agents](../copilot-custom-agents/SKILL.md): missing `tools`, unexpected empty lists, wildcards, bare servers, unknown tools, legacy names, write tools on read-only roles, the delegation tool on specialists. Accept `tools: []` only when the authored role explicitly requires no optional tools |
| **Obsolete fields** | `handoffs`, `mcp-servers`, `model` on a selectable role |
| **Contracts** | Organization and class contract embedded verbatim, with current revisions |
| **Routes** | Recomputed independently from the policy and compared |
| **Models and skills** | Every class and skill resolves; vendor skill paths exist |
| **Provenance** | Output hashes match; a hand edit is reported |
| **MCP** | `.mcp.json` entries match the catalog: type, address, exact tools, no wildcard |
| **Portability** | No machine-specific path in authored sources |

Keep a lint-only mode that can be pointed at any folder of agent files, including someone else's.

## Machine-local state

Some inputs differ per machine: the namespace an extension registers its MCP server under, which optional servers the owner configured, tool paths. Record them in an ignored folder, detect them at install and at session start, and report "not yet applied" when the record and the files disagree. A grant to a server that is not applied resolves to nothing in that session.

## Pitfalls seen in practice

Never hand-edit generated files, hard-code server namespaces, or let the validator reuse the generator's route implementation. Generate into a canary copy and qualify a new session. Read [failure examples](references/source-layout-and-build-examples.md#pitfalls-seen-in-practice) if any of these occur.

## Checks

- `-Check` passes on a clean tree and fails after a one-character edit to any agent file.
- Regeneration in a sandbox from the authored inputs is byte-identical.
- Mutations (a specialist with `agent`, a lead-to-lead route, a missing contract rule) are each rejected.

## Sources

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference)
- [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
- [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration): unrecognized tool names are ignored.
