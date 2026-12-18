# Migration checklist

Use this before moving an existing agent organization to a new harness or a new major version. Each gate has one required output. Do not start a gate until the one before it is complete.

| Gate | Required output |
| --- | --- |
| **Baseline** | Actual host, harness and versions. Current roles, tools, integrations, settings, hooks, workflows and permission model. A tested way back. |
| **Gap analysis** | Every requirement marked keep, convert, replace, retire or unknown, with the reason |
| **Design** | Contracts, routes, ownership, model and capability profiles, risk and approval policy for the target |
| **Canary** | An isolated copy of the workspace. Files generated reproducibly. No secrets or user state copied. |
| **Qualification** | Positive, negative and failure tests in real sessions, with evidence |
| **Packaging** | A frozen candidate, a managed-file manifest, supported configuration, a consent flow for anything that grants trust |
| **Installed acceptance** | Fresh profile, upgrade, rerun, rollback, integration smoke tests and representative workflows |
| **Decision** | Independent findings, residual risks, explicit acceptance by the owner |

## For each test, record

Candidate revision, runtime and version, expected outcome, observed outcome, evidence location and status (`PASS`, `FAIL`, `BLOCKED`, `DEFERRED`, `NOT RUN`).

Keep documented, simulated and observed behavior apart. A feature described in documentation and a feature seen working in your session are different lines.

## Before retiring the original

- The same representative task gives an equivalent result on the new harness, without restating guidance in the prompt.
- Tool activity and approvals match what you expect, not only the final text.
- The old and the new copy are not both active.
- Capabilities the new harness lacks are written down, with the decision taken for each.
- The backup is kept until all of the above hold.

Keep unrelated work out of the migration. A migration that also "improves" the organization cannot be compared with the baseline.
