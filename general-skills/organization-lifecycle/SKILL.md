---
name: organization-lifecycle
description: Run an agent organization as a versioned product - baseline, design, canary, qualification, packaging and installed acceptance - with session startup checks, recovery after interruption, managed-file ownership, upgrades, rollback and migration between harnesses. Use when shipping an organization to other people, upgrading one, moving it to another harness, or recovering an interrupted session.
---

# Organization lifecycle

An organization that works on its author's machine is a prototype. Getting it onto other machines, keeping it working through runtime updates and changing it without breaking users is lifecycle work.

## The six stages

| Stage | Output |
| --- | --- |
| **1. Baseline** | What runs today: host, harness and versions, roles, tools, settings, workflows, permission model. A way back. |
| **2. Design** | Contracts, roster, routes, capability and model profiles, risk and approval policy |
| **3. Canary** | The candidate generated into an isolated copy of the workspace, with harmless fixtures. No secrets or user state copied. |
| **4. Qualify** | The test ladder of [organization-validation](../organization-validation/SKILL.md), with evidence |
| **5. Package** | A frozen candidate, a manifest of managed files with hashes, supported configuration |
| **6. Accept** | Fresh install, upgrade, rerun, rollback and representative workflows on a clean profile, then the owner's decision |

Requalify the affected behavior whenever the runtime, a policy or the candidate changes.

## Every session: startup

1. **One status call.** A script reports harness and version, isolation mode, the selected root, the loaded configuration revision, governance state, tool inventory and identity. See [observability-and-incident-handling](../observability-and-incident-handling/SKILL.md).
2. **Only the root runs it at startup.** A dispatched agent skips the broad startup survey: its work order is its brief. Refresh affected status and context after a relevant revision or session-state change, interruption or stale evidence.
3. **Then work.** No menus, no questions unless something is actually wrong. Informational lines stay informational.
4. **What is on disk is not what is loaded.** Many harnesses read agent definitions, hooks and tool configuration when a session starts. After changing the organization, open a new session. Say so in the generated files and in the status output.

## Every session: recovery

After an interruption, reconcile before continuing:

- What completed, with evidence
- Which children were active
- Which operations were held and why
- Which approvals are pending, granted or closed
- Whether any write may have partly happened

Resume only valid outstanding work. For a possibly partial write, retain the original operation identity and `OUTCOME UNKNOWN` until reconciled. Inspect authoritative state first; do not repeat what is already done or infer nonexecution from lost communication. Do not delete files you do not own, and do not discard unsaved user work.

## Who owns which file

Before the first upgrade, classify files as managed, merged, user-owned, generated or machine-local. Keep managed file hashes and have the maintenance owner review local changes. Preserve merged user settings; never overwrite or ship user-owned files; do not hand-edit generated files; exclude machine-local state from version control. Review the [complete ownership table](references/lifecycle-failure-patterns.md#who-owns-which-file) when designing an installer or upgrade.

## Packaging and upgrade

- Generate from sources at install time, or ship generated files with the provenance record. Either way, verify installed output against the qualified payload.
- Detect machine-specific names (integration namespaces, tool paths) on the target machine. Never hard-code what you saw on yours.
- An installer acquires a tool only when it is missing. A warning on the error stream is not "not installed".
- Never silently change global trust, permission settings or authentication. Ask, and make the owner do it from their own terminal when the action grants trust.
- Version components independently where they change independently. Keep unreleased work under an "unreleased" heading until the owner decides.
- Test fresh install, upgrade from the previous version, rerun on an installed copy (idempotence) and rollback.
- Preserve approved opt-outs and local customizations across upgrades.

## Maintenance

Give the organization a maintenance role or team that owns: vendor skill refresh, the tool inventory, regeneration, review of local changes, installer health and recertification after runtime updates. Only this role may change the organization's own files. Operational agents route such requests to it.

Also assign ownership of the working-files home, retention policy, reviewed shared utilities and housekeeping helper. Each agent cleans up its own approved disposable resources at work-order closeout; the coordinator reconciles the task, and the maintenance owner previews aged or legacy clutter, quarantines only after scoped human approval and restores or purges under the separate controls in [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md). Do not use upgrade pruning to remove unclassified, user-owned or active working files.

## Migrating between harnesses

Preserve architectural requirements, not necessarily the original architecture. Tool names, delegation mechanics, hook contracts, configuration locations and effective enforcement can change.

1. Inventory every customization in use, including personal ones and settings.
2. Map each item: keep, convert, replace, retire, or unknown.
3. Rebuild in a canary and compare old and new on the same fixtures. Gate on architectural equivalence: ownership, authorization, isolation, identity, routing, preventive controls, effective capabilities and evidence provenance, not only output.
4. Record each supported, non-equivalent or unknown property, its evidence and decision. Revise architecture if an essential property cannot be maintained; qualify the revised design. Do not claim equivalence or accept an unresolved mandatory property.
5. Keep the original until the new one is qualified, and never leave both active.

Use the [migration checklist](references/migration-checklist.md). For a concrete case, see the harness-specific migration skills.

## Pitfalls seen in practice

Investigate the actual installation state before reinstalling, isolate operations that may affect the user profile, preserve local customizations, detect inventory drift at startup and remove obsolete state markers. For concrete installer, runtime and upgrade pitfalls, see [lifecycle failure patterns](references/lifecycle-failure-patterns.md#pitfalls-seen-in-practice).

## Acceptance checks

- A clean machine reaches a working session from the documented steps alone.
- Upgrading keeps user-owned and merged content and removes files no longer shipped.
- Running the installer twice changes nothing the second time.
- Rollback restores the previous working state.
- An interrupted task resumes without repeating a write. Migration acceptance includes the [architectural equivalence gate](references/migration-checklist.md#architectural-equivalence-gate).

## Sources

- Microsoft, [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): an example of a documented harness migration.
- OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist): readiness before production.
