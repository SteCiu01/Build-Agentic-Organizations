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
| **Historical author-reported** | Documented historical observations not publicly reproduced |
| **Synthetic executed** | A synthetic fixture was actually run; its scope is explicit |
| **Independently reproduced** | A separate verifier repeated the stated check, within the recorded scope |
| **Illustrative** | Design example or scenario not executed |
| **Hypothesis** | A possible explanation or prediction to test |
| **Unknown** | Not established |

See the [public evidence classification and register](../../evidence/REGISTER.md). Record provenance and execution scope separately (for example provider documentation, actual runtime observation with version/date, or synthetic fixture); a label never converts an offline check into live qualification.

And every check outcome: `PASS`, `FAIL`, `UNKNOWN`, `BLOCKED`, `DEFERRED`, `NOT RUN`.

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

For every enforced rule, use one-rule negative fixtures and a valid control. Reject each negative for the right reason and accept the positive; qualify explicitly authorized empty grants separately against effective runtime. When building the suite, use the [full agent-definition fixture list](references/qualification-fixtures.md#negative-fixtures).

## Mutation tests

In a sandbox, deliberately mutate one authored input and verify the validator detects the mutation. Use the [concrete grant, route, contract and missing-skill mutations](references/qualification-fixtures.md#mutation-tests) when qualifying a validator.

## Session tests worth running

- **Contract check** on a root and on a child: same revisions, no file read.
- **Each route** once, with the expected path in the record.
- **A forbidden native route** and **a tool outside the grants**: check the effective restriction for that mechanism and version. Evaluate other authorized capabilities separately; absence of one dispatch tool is not proof of isolation. Do not claim a path has been demonstrated unless tested.
- **An approval** given by id, a reply without an id, a rejection.
- **A child that returns nothing:** distinguish task status, communication status and effect status. Inspect the original order, operation receipt and target without writing. An `OUTCOME UNKNOWN` mutation is not repeated; reconcile its effect and obtain authorization if required.
- **Deselecting the custom agent** mid-session: what does governance do?
- **Resume and compaction**: is the role still the role?
- **Two sessions at once** in the same workspace.
- **Workspace hygiene:** a marked task root, successful and interrupted closeout, evidence retained, isolated lab teardown, and a disposable maintenance fixture with protected, changed and ambiguous files. Test preview, unauthorized execution, quarantine, restore without overwrite and separate purge approval as described in [shared-workspace-hygiene](../shared-workspace-hygiene/SKILL.md).

Use harmless fixtures and a disposable workspace. Keep live service actions separate and separately authorized.

## Qualify the collector as well

A collector can incorrectly accept a product with a defect or reject a valid product. Qualify how evidence is collected, parsed, correlated and interpreted using an independent expected-result oracle. Include complete, missing, stale, duplicate, ambiguous, wrongly attributed, wrong-session and wrong-candidate receipts, and known false-positive/false-negative cases. Missing or unreliable evidence is not a confirmed product defect. Use `UNKNOWN` where the result cannot be attributed; hold the acceptance gate until resolved. See [collector fixtures](references/qualification-fixtures.md#collector-qualification).

## Evidence register

For each test record: evidence ID, claim category, candidate revision, runtime/version, harness/session identity, permission mode, fixture and method, run count and denominator, measure and unit, acceptance criterion, expected/observed result, evidence location, status, limitations and confounders. Keep the reproduction steps exact. Use unknown for unavailable fields; do not combine incompatible campaigns.

Keep a requirement-to-test matrix. A requirement with no test is `NOT RUN`, not passed.

## Recertification

Some of what an organization depends on is undocumented behavior of the runtime: how grants are parsed, what happens to an unknown tool name, the format of a session log, how a hook failure is treated. Write these dependencies down as a list.

- Record the runtime versions the organization was qualified on.
- On any other version, report `RECERTIFY` visibly. Keep every check running. Never silently relax enforcement, and never describe it as relaxed.
- Recertification is targeted: re-run the tests tied to the listed dependencies.
- A change to a policy or to the candidate re-opens the tests whose inputs changed. Carry forward only tests whose inputs are byte-identical.

## Pitfalls seen in practice

Do not mistake structural validation for enforcement, a harness defect for a product defect, or a single run for a general claim. Test installation on a clean profile or machine and avoid concurrent suites sharing scratch. For qualification incidents, see [failure patterns](references/qualification-fixtures.md#pitfalls-seen-in-practice).

## Acceptance checks

- The negative fixture suite and the mutation suite both fail when they should.
- Regeneration from authored inputs is byte-identical in a sandbox.
- The evidence register can be followed by someone else to the same result; the collector accepts complete coherent evidence and marks missing, stale, ambiguous or misattributed evidence unknown instead of guessing.
- The list of undocumented runtime dependencies exists and names the test that covers each one.

## Sources

- OpenAI, [API deployment checklist](https://developers.openai.com/api/docs/guides/deployment-checklist): evaluation before deployment.
- Microsoft, [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): editor feedback does not replace checking what the running agent can use.
