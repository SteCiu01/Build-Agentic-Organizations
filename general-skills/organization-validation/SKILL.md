---
name: organization-validation
description: Qualify an agent organization itself, not its output - evidence labels, a six-rung test ladder from static lint to installed acceptance, negative fixtures, mutation tests and recertification after runtime changes. Use before relying on a new or changed organization, after a harness update, or when a claim about the organization rests on a document rather than a run.
---

# Organization validation

[Adaptive quality assurance](../adaptive-quality-assurance/SKILL.md) checks the work agents produce. This skill checks the organization: do routes, grants, approvals and contracts behave as designed, in the runtime you actually use?

## Label every claim

| Label | Means |
| --- | --- |
| **Documented** | The provider's documentation says so |
| **Observed** | Seen in a real session, with runtime version and date |
| **Simulated** | A deterministic test with synthetic input |
| **Reported** | An agent or a person said so |
| **Inferred** | Follows from other facts, not checked |
| **Unknown** | Not established |

And every outcome: `PASS`, `FAIL`, `BLOCKED`, `DEFERRED`, `NOT RUN`.

A valid definition file is not proof that a tool is visible at run time. A simulated approval is not an owner's approval. A probe that passed in one client does not qualify another.

## The test ladder

Climb in order. Each rung is cheaper than the next and catches what it can.

| Rung | What | How |
| --- | --- | --- |
| **1. Static** | Schema, references, generated output, drift, lint of every grant | Validator script, no session |
| **2. Policy** | Routes recomputed independently, prohibited routes, grant subsets, model classes, contract text embedded verbatim | Validator plus negative fixtures and mutation tests |
| **3. Offline integration** | Server command lines start and list the expected tools; runtime checks decide correctly on synthetic events | Protocol probes, synthetic logs |
| **4. Session** | A fresh root and a dispatched child: contract check, permitted and forbidden routes, denied tool, effective model, a real approval and a real refusal | Owner-driven sessions in a test workspace |
| **5. Installed** | Fresh install, upgrade, rerun, rollback, path portability | A clean profile or machine |
| **6. Decision** | Independent review of the evidence, residual limits, explicit acceptance | A reviewer and the owner |

## Negative fixtures

For every rule the validator enforces, keep a small file that breaks exactly that rule, plus one valid file. The suite passes when each negative is rejected for the right reason and the positive is accepted.

Useful negatives for agent definitions: missing tool list, an unintentionally empty tool list (test an explicitly authorized empty grant separately against the effective runtime), a wildcard, a whole server instead of named tools, a misspelled tool, an unknown server, an obsolete name, a field the target harness ignores, a model set where the policy forbids it, a malformed metadata line.

## Mutation tests

Change one thing in the authored sources inside a sandbox and confirm the validator notices: give a specialist the dispatch tool, add a lead-to-lead route, remove a contract rule, point a role at a missing skill. A validator that never fails proves nothing.

## Session tests worth running

- **Contract check** on a root and on a child: same revisions, no file read.
- **Each route** once, with the expected path in the record.
- **A forbidden route** and **a tool outside the grants**: refused, and not reached another way.
- **An approval** given by id, a reply without an id, a rejection.
- **A child that returns nothing:** recover the original order's status and inspect the target. An unknown write is not repeated; one bounded recovery request can obtain the missing result.
- **Deselecting the custom agent** mid-session: what does governance do?
- **Resume and compaction**: is the role still the role?
- **Two sessions at once** in the same workspace.
- **Workspace hygiene:** a marked task root, successful and interrupted closeout, evidence retained, isolated lab teardown, and a disposable maintenance fixture with protected, changed and ambiguous files. Test preview, unauthorized execution, quarantine, restore without overwrite and separate purge approval as described in [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).

Use harmless fixtures and a disposable workspace. Keep live service actions separate and separately authorized.

## Evidence register

For each test record: candidate revision, runtime and version, harness, session type, permission mode, fixture, expected result, observed result, evidence location, status. Keep the reproduction steps exact.

Keep a requirement-to-test matrix. A requirement with no test is `NOT RUN`, not passed.

## Recertification

Some of what an organization depends on is undocumented behavior of the runtime: how grants are parsed, what happens to an unknown tool name, the format of a session log, how a hook failure is treated. Write these dependencies down as a list.

- Record the runtime versions the organization was qualified on.
- On any other version, report `RECERTIFY` visibly. Keep every check running. Never silently relax enforcement, and never describe it as relaxed.
- Recertification is targeted: re-run the tests tied to the listed dependencies.
- A change to a policy or to the candidate re-opens the tests whose inputs changed. Carry forward only tests whose inputs are byte-identical.

## Pitfalls seen in practice

- **Structure checked, enforcement assumed.** A self-test confirmed that no specialist held the dispatch tool and was read as proof of runtime behavior. Its own header said it validated structure only.
- **A test harness bug counted as a product failure**, and the reverse. Classify each failure before fixing anything.
- **Qualification on the developer's machine only.** Paths, installed tools and network rules differ. Run rung 5 somewhere clean.
- **Suites sharing a temporary folder** raced each other. Do not run them concurrently.
- **General claims from one run.** Report what was run, how many times and on what.

## Acceptance checks

- The negative fixture suite and the mutation suite both fail when they should.
- Regeneration from authored inputs is byte-identical in a sandbox.
- The evidence register can be followed by someone else to the same result.
- The list of undocumented runtime dependencies exists and names the test that covers each one.

## Sources

- OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist): evaluation before deployment.
- Microsoft, [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): editor feedback does not replace checking what the running agent can use.
