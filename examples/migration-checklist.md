# Migration checklist

Use this checklist before migrating an existing agentic organization. For a Local-to-Copilot transition, pair it with the [Copilot migration skill](../harnesses/github-copilot/skills/copilot-harness-migration/SKILL.md).

| Gate | Required output |
| --- | --- |
| Baseline | Actual host, harness, versions, current roles, tools, settings, workflows, permission model and rollback |
| Gap analysis | Retain/adapt/add/retire/unknown map for every requirement |
| Design | Canonical contracts, routes, ownership, model and capability profiles, risk and approval policy |
| Canary | Isolated test environment; reproducible generated files; no secret or user-state copying |
| Qualification | Positive, negative, failure and actual runtime checks, with evidence |
| Packaging | Frozen candidate, managed-file manifest, supported configuration and consent UX |
| Installed acceptance | Fresh profile, upgrade, rerun, rollback, native integration smoke tests and representative product workflows |
| Decision | Independent findings, residual risks, explicit human acceptance |

For each test record candidate, runtime, expected outcome, observed outcome, evidence and status. Separate documented, simulated and native behavior. Keep unrelated work outside the migration scope.
