---
name: adaptive-quality-assurance
description: Match assurance to risk - deterministic checks first, self-validation by the author, lead validation, and independent review only where risk justifies it - with a fixed verdict format and remediation loop. Use when deciding whether work needs a reviewer, designing a QA role, or when reviews are either skipped or applied to everything.
---

# Adaptive quality assurance

Not every request needs a QA agent. A release, a security-sensitive change or a risky integration does. The skill is deciding which is which, and making sure a rejection means something.

## Define acceptance before the work

Every work order carries objective acceptance criteria and names the evidence to return. Without them, "done" is an opinion and review has nothing to check against.

## Assurance by risk

| Risk | Assurance |
| --- | --- |
| **Informational** | Ground the answer in a source. State what is uncertain. |
| **Low** | The author's own validation and the relevant tests |
| **Medium** | Deterministic checks plus validation by the lead or a validation specialist |
| **High** | Independent QA, with negative and integration tests |
| **Critical or release** | Independent QA, a rollback path and an explicit human decision |

These are defaults. A stricter rule from your organization wins. Independent QA is mandatory for significant security, governance, release and data-integrity risk, and is deliberately *not* added to routine changes whose acceptance is objective and already verified by a script.

## The layers

1. **Deterministic checks.** Scripts and validators for anything objectively decidable. Run once; reuse evidence only when the artifact, relevant test inputs, dependencies, environment and covered behavior remain equivalent.
2. **Self-validation.** Each role's guidance lists the validation it must run before reporting. Reading back after a save belongs here.
3. **Lead validation.** The lead checks the returned work against the work order, itself or through a read-only validation specialist. It never signs off unreviewed output.
4. **Independent QA.** A role that did not write the artifact verifies it from files and evidence, not from claims.

Use models for what scripts cannot judge: semantic errors, missing scenarios, adversarial review.

## The independent reviewer

- Do not grant the reviewer edit authority over the candidate. It reports defects and re-verifies fixes; it never becomes the author. An omitted native edit tool does not prove that all effective write capabilities are absent. Test runners can write: use a disposable copy, verified read-only access or an appropriate sandbox, and record which boundaries are enforced and which rely on instructions.
- Works from the exact artifact and evidence. A confident summary is not evidence. For an independent defect-discovery test, give the reviewer the contract, immutable candidate, original tests, acceptance criteria and role instructions; exclude answer keys, previous findings and the author’s verdict. Verify the accessible fixture inventory and disclose any wider access or context-isolation limitation. Ordinary risk-based review need not be blind; see [review design](references/review-pitfalls.md#blind-review-and-evidence).
- Does not repeat a deterministic check whose evidence is supplied and still valid. Re-runs it when the artifact changed.
- Different review roles answer different questions. Keep them apart: *does it work* (tester), *can it be abused* (security reviewer), *is it right and on plan* (reviewer). One role told to do all three does none well.

## Verdict and remediation

```
VERDICT: ACCEPT | ACCEPT WITH RISKS | REJECT
checked: <artifact -> checks run -> evidence>
defects: <artifact | defect | severity | owning agent>
environment: <aligned | mismatch>
security: <ok | findings>
remaining approvals: <or none>
```

- A `REJECT` blocks acceptance. The coordinator sends the defects to the **owning** agent, then re-runs the same review. It never reports rejected work as accepted.
- `ACCEPT WITH RISKS` is not release authorization. The risks go to whoever decides.
- Number findings and keep them. At re-review each one is answered `RESOLVED`, `OPEN` or `ACCEPTED AS NOTE`.
- A verdict is never a release approval. Releasing is a separate human decision.

## Evidence rules

- Never claim a check you did not run, and never report a check at a higher level than it ran.
- Record `PASS`, `FAIL`, `UNKNOWN`, `BLOCKED`, `DEFERRED` or `NOT RUN`. An unexecuted check is not a pass; a missing, ambiguous or unreliable receipt is `UNKNOWN` when the product result cannot be established. A gate can reject insufficient evidence without claiming a product failure.
- Label evidence using the [classification framework](../../evidence/REGISTER.md): a documented behavior, historical author report, executed synthetic fixture, independent reproduction, illustrative example and hypothesis have different strength. Record environment and scope separately; an unavailable fact remains unknown.
- A passing static check does not cancel a failing runtime check.
- A response code is not proof of function. Check the effect.
- Keep quality labels distinct: reviewed, built, tested in the real host, certified. Each is earned separately.
- Reuse earlier evidence only when the tested inputs and scope are unchanged.

## Regression

Every defect found in live use becomes a permanent test row: scenario, input, expected behavior, pass or fail, notes. Run the affected set after each relevant change and keep a dated copy; run the full suite when shared behavior or a release requirement calls for it. Record known harness defects (a timeout, a sleeping machine) as "not counted" with an explanation, rather than waiving the test.

## Pitfalls seen in practice

Persist findings. Reject a validation report that silently skips required checks; record unexecuted or blocked checks honestly instead of claiming the product failed. Investigate missing local context before treating a validator finding as a defect; never delete references to make a validator pass. When investigating review or fixture failures, read [examples of review pitfalls](references/review-pitfalls.md#pitfalls-seen-in-practice).

## Acceptance checks

Seed a test fixture with known defects: a stale configuration value, a wrong calculation, an unexpected file. The organization should detect them, route each to its owner, re-verify the fixes and return an honest verdict, with unresolved findings preserved.

## Sources

- Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents): the evaluator-optimizer pattern.
- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): human intervention for high-risk actions.
