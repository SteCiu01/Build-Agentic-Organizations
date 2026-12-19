# Copilot organization as code: detailed references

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

Illustrative roster entries and policy excerpts are in [references/source-examples.md](../references/source-examples.md). They describe a partial sample, not the mandatory roles or installable configuration. Author the target organization's own inventory and resolve its actual integrations. Put the working-files root, task ownership, retention and authorized cleanup policy in the authored organization configuration; resolve local paths at install time and embed the binding hygiene rules in every generated agent. See [shared-workspace-hygiene](../../../../general-skills/shared-workspace-hygiene/SKILL.md).

## Pitfalls seen in practice

- **A generated file edited "just this once."** Provenance catches it; the next generation would have erased it silently.
- **Hard-coded server namespaces** broke on the next extension update. Detection replaced them.
- **The validator and the generator sharing code** agreed with each other's bugs. Recompute routes in the validator with independent code.
- **Generating into a live workspace during a session.** Nothing changes for that session, which hides mistakes until the next one. Generate into a canary copy first.

