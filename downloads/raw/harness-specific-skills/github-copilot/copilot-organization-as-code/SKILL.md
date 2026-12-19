---
name: copilot-organization-as-code
description: Lay out an agent organization for the Copilot harness as authored sources plus a generator - roster, contracts, role guidance, route, model and session policies, capability catalog, tool profiles - that renders .github/agents, records provenance and fails on drift. Use when an organization has more than a handful of agents, or when agent files are being edited by hand and diverging.
---

# Copilot organization as code

In the Copilot harness an organization is a folder of `.agent.md` files. Past ten or so, maintain them the way you maintain compiled output: from sources, with a build.

This is the Copilot implementation of the general skill [organization-contracts](../../../general-skills/organization-contracts/SKILL.md).

## Source layout

Everything authored lives in one folder beside the generated agents. A layout that worked for more than fifty agents:

```
.github/
  agents/                      GENERATED  one <id>-<name>.agent.md per role
  agent-org/
    organization.json          roster: id, name, class, team, parent, invocation, artifacts,
                               capability profiles, model class, routing eligibility, skills
    contracts/
      organization-contract.md   embedded verbatim in every agent
      role-classes.md            one "## class: <id>" section per class
      knowledge-rules.md         how to load skills, embedded in every agent
    roles/<id>-<name>.md       role guidance: knowledge map, playbook, validation, tool ladder, avoid
    policy/
      route-policy.json        routes, prohibited routes, budgets, ownership
      model-policy.json        capability classes; the only place model ids live
      session-contract.json    hook policy: mode, legitimate roots, protected paths, limitations
    capabilities/
      mcp-catalog.json         logical servers, namespace detection, tools with effect class
      tool-profiles.json       named profiles: built-in aliases and exact server tools
    runtime/                   hook script, server launchers
    tools/                     generator, validator, MCP config updater, hook installer, model report
    tests/                     grant fixtures, mutation suite, hook suite
    generated/provenance.json  GENERATED  input hashes, per-agent grants, destinations, output hashes
  agent-docs/
    local/                     machine-local, ignored: detected namespaces, tool inventory, logs
  hooks/<name>.json            hook registration
  skills/<name>/SKILL.md       house skills
.mcp.json                      managed MCP servers
```

Illustrative roster entries and policy excerpts are in [references/source-examples.md](references/source-examples.md). They describe a partial sample, not the mandatory roles or installable configuration. Author the target organization's own inventory and resolve its actual integrations. Put the working-files root, task ownership, retention and authorized cleanup policy in the authored organization configuration; resolve local paths at install time and embed the binding hygiene rules in every generated agent. See [shared-workspace-hygiene](../../../general-skills/shared-workspace-hygiene/SKILL.md).

## What the generator does

1. **Read** the authored sources and the machine-local environment record. Detect the environment when the record is missing: MCP server namespaces come from what is installed, never from a constant.
2. **Resolve** every capability profile to exact grants: built-in aliases and `server/tool` names. Reject an unknown profile, tool or model class, a missing grant declaration, or a profile that unexpectedly resolves to zero tools. A role explicitly assigned no optional tools is a valid, distinct policy choice.
3. **Derive routes.** Each role's destinations come from the route policy's from/to selectors. Refuse a policy that would let a specialist or QA dispatch, or a lead dispatch a lead.
4. **Render** each agent:
   - frontmatter: `name`, `description`, `user-invocable`, `disable-model-invocation`, `model` (dispatched roles only), `skills`, `tools`;
   - a "GENERATED, do not edit" comment naming the sources;
   - an identity line with the contract, class, role and configuration revisions;
   - organization contract, class contract, generated capabilities, delegation map, routing map and model policy (coordinators), knowledge rules, role guidance.
5. **Write** only after every agent rendered, then record provenance.
6. **`-Check`** regenerates in memory and exits non-zero on any difference from disk. This is the reproducibility gate.

Print a reminder at the end: open a new Copilot session, because a running one keeps the old definitions.

## Rendering rules specific to Copilot

- **Single-line, canonical frontmatter.** Plain `key: value` lines, values in single quotes, lists as one-line flow lists. No quoted keys, no space before the colon, no inline comments. The reason is defensive: content the runtime does not recognize is ignored rather than reported, and an agent whose `tools` field is not read gets the documented default, which is all tools.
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

- **A generated file edited "just this once."** Provenance catches it; the next generation would have erased it silently.
- **Hard-coded server namespaces** broke on the next extension update. Detection replaced them.
- **The validator and the generator sharing code** agreed with each other's bugs. Recompute routes in the validator with independent code.
- **Generating into a live workspace during a session.** Nothing changes for that session, which hides mistakes until the next one. Generate into a canary copy first.

## Checks

- `-Check` passes on a clean tree and fails after a one-character edit to any agent file.
- Regeneration in a sandbox from the authored inputs is byte-identical.
- Mutations (a specialist with `agent`, a lead-to-lead route, a missing contract rule) are each rejected.

## Sources

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference)
- [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
- [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration): unrecognized tool names are ignored.
