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

- Holds no edit tool. It reports defects and re-verifies fixes. It never becomes the author. If it runs tests, remember that a test runner executes code and can write: run its checks against a copy, a read-only checkout or a sandbox when its independence must be more than a rule.
- Works from the artifact and the evidence. A confident summary is not evidence.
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
- `PASS`, `FAIL` and `NOT RUN` are three states. A skipped or blocked check is `NOT RUN` with the reason.
- A simulated run, a local check and a live observation are different kinds of evidence. Label them.
- A passing static check does not cancel a failing runtime check.
- A response code is not proof of function. Check the effect.
- Keep quality labels distinct: reviewed, built, tested in the real host, certified. Each is earned separately.
- Reuse earlier evidence only when the tested inputs and scope are unchanged.

## Regression

Every defect found in live use becomes a permanent test row: scenario, input, expected behavior, pass or fail, notes. Run the set after every change and keep a dated copy. Record known harness defects (a timeout, a sleeping machine) as "not counted" with an explanation, rather than waiving the test.

## Pitfalls seen in practice

- **Review of everything.** Early designs sent every change to the architect and QA. Cost rose and reviewers started rubber-stamping.
- **Review findings not persisted.** A first review's wording lived only in a chat turn, so a later re-review could not reassess two of its findings.
- **Tests that skip silently.** When a test harness failed to start, its tests were skipped and the suite stayed green. Fail instead of skip; allow a skip only for an explicit environment refusal.
- **False positives treated as defects.** A validator reported hundreds of errors caused by context missing from the local copy. Judge only what the change touched; never delete references to make a validator pass.
- **A gate verdict read as a release decision.** Write the difference into the reviewer's role.

## Acceptance checks

Seed a test fixture with known defects: a stale configuration value, a wrong calculation, an unexpected file. The organization should detect them, route each to its owner, re-verify the fixes and return an honest verdict, with unresolved findings preserved.

## Sources

- Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents): the evaluator-optimizer pattern.
- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): human intervention for high-risk actions.
