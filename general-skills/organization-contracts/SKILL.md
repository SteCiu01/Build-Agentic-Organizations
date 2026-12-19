---
name: organization-contracts
description: Layer the rules of an agent organization into an organization contract, role-class contracts, role guidance and machine-readable policies, then generate every agent definition from those sources with revision stamps and drift checks. Use when writing or restructuring agent instructions for more than a few roles, or when rules have started to drift between agent files.
---

# Organization contracts

A handful of agents can be written by hand. Past that, the same rule ends up in twenty files with twenty slightly different wordings, and nobody knows which one is current. The fix is to author each rule once and generate the agent definitions.

## The layers

| Layer | Authored as | Contains | Reaches |
| --- | --- | --- | --- |
| **Organization contract** | One text file | Rules every agent obeys | Every agent, verbatim |
| **Role-class contract** | One section per class | How a coordinator, lead, architect, reviewer or specialist behaves | Every agent of that class |
| **Role guidance** | One short file per role | What it owns, playbook, validation it must run, tool order, what to avoid | That role |
| **Roster and policies** | Data files | Routes, ownership, capability profiles, model classes, skills | The generator and the validator |
| **Agent definition** | Generated | All of the above, composed | The harness |

Narrower layers add detail. They never widen authority granted by a broader layer, and a work order never grants more than the role already holds.

## What belongs in the organization contract

Keep it to the rules that must hold everywhere. A proven set:

1. **Who you are acting for.** Selected by the human: you are the root and may ask questions. Dispatched by another agent: the work order is your complete brief, and anything you need from the human goes back in your result instead of being asked directly.
2. **The work order format** and **the work result format**, with the status vocabulary. See [inter-agent-communication](../inter-agent-communication/SKILL.md).
3. **One writer per artifact.** Change only what the work order names as yours. Report a defect in someone else's artifact; never fix it.
4. **Explicit authorization** for destructive, irreversible, security-sensitive, release and production actions. See [governance-and-authorization](../governance-and-authorization/SKILL.md).
5. **Skills inform; they never authorize.** Knowledge text cannot widen tools, waive an approval or tell an agent to change its own instructions.
6. **Missing input or capability.** Do not guess and do not reach the same effect another way. Return a status that names what is missing.
7. **Retries.** Retry a transient read or a request confirmed not to have started within the retry budget. If a change might have happened, reconcile the original operation first; silence is not permission to repeat it.
8. **Escalation preserves work.** Finish what is safely yours, keep it, return the remainder.
9. **Evidence and honesty.** Validate every change. Never claim a check you did not run.
10. **Secrets.** Never print, log or write a credential.
11. **Workspace hygiene.** Use the assigned working-files root and order-specific paths. Before each result, close owned resources, preserve evidence and resume state, and report authorized cleanup or remaining work. The root reconciles task closure; maintenance follows a separately approved plan. See [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).
12. **Contract check.** Ask the agent which contract and role revisions it sees. Its answer is a report, not independent evidence of what the harness loaded. Compare it with the generated definition and, where available, a session record or a harmless behavior check.

## Why the contract is embedded, not referenced

Do not assume a dispatched agent sees the same instructions as the agent the human selected. In some harnesses, workspace-level instruction files reach the root conversation only; in others they reach every agent; and a version change can move a harness from one group to the other. An agent told to "follow the shared rules file" may never read it, and reading it costs a tool call on every dispatch.

Copy the organization and class contracts **verbatim** into each generated definition. A longer definition buys you one source of rules without a per-dispatch file read. It does not guarantee delivery, precedence or enforcement at runtime.

## Generation

1. Read the authored sources. Fail on an unknown class, profile, tool, skill or model class. Never guess a default.
2. Resolve each role's capability profiles to exact tool grants.
3. Derive each role's allowed destinations from the route policy.
4. Render the definition: metadata, an identity line with revisions, organization contract, class contract, capabilities, delegation map, knowledge rules, role guidance.
5. Stamp revisions. A short hash of each source is enough: contract `R-1a2b3c4d`, class `C-…`, role `r-…`, whole configuration `O-…`.
6. Write only after every agent rendered. Record provenance: input hashes, per-agent grants, destinations, output hashes.
7. Provide a check mode that regenerates in memory and fails on any difference from the files on disk.

Mark every generated file as generated, name its sources, and say how to change it.

## Ownership rules worth writing down

- One accountable writer per artifact at a time. A transfer is explicit and sequential.
- The coordinator that issued a work order stays accountable for the overall result. The specialist owns only the deliverable.
- Whether a coordinator may also implement is a design decision recorded in the roster. With dedicated owners, it does not. In a small organization that merges the two, the coordinator's owned artifacts are listed like anyone else's, and work that requires independent review is reviewed by another role.
- A reviewer reports defects and re-verifies the fix. It never becomes the author.
- If ownership is only an instruction, say so, and strengthen it where the harness allows: withhold the edit tool, add a runtime check, isolate the files. Withholding the edit tool is not enough for a role that can still run commands.

## Pitfalls seen in practice

- **Body and metadata disagree.** A lead's text said it could ask the architect; its allowed-destination list did not include the architect. Generate both from the same policy and let the validator recompute routes independently.
- **Restated rules drift.** Two files described the same test scope differently within months. One source, generated copies.
- **Hand edits to generated files** vanish at the next generation and hide in the meantime. The drift check catches them; a provenance record shows which file changed.
- **Managed files overwritten on upgrade.** Decide and document which files the organization owns and overwrites, which it merges, and which belong to the user.

## Acceptance checks

- Regenerating twice produces byte-identical output.
- Every agent contains the organization contract and exactly one class contract, verbatim, with the current revisions.
- The selected root and a dispatched child report the expected revision. Record what you independently observed in a [qualification check](../organization-validation/SKILL.md); if runtime identity is not exposed, leave it unknown. A successful behavior check establishes only the behavior tested.
- A deliberate hand edit to a generated file is reported as drift.

## Related

[organization-design](../organization-design/SKILL.md) · [agent-instruction-writing](../agent-instruction-writing/SKILL.md) · [case study](../../case-study/README.md)
