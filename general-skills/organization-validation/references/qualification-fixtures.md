# Organization validation: qualification fixtures

## Negative fixtures

For every rule the validator enforces, keep a small file that breaks exactly that rule, plus one valid file. The suite passes when each negative is rejected for the right reason and the positive is accepted.

Useful negatives for agent definitions: missing tool list, an unintentionally empty tool list (test an explicitly authorized empty grant separately against the effective runtime), a wildcard, a whole server instead of named tools, a misspelled tool, an unknown server, an obsolete name, a field the target harness ignores, a model set where the policy forbids it, a malformed metadata line.

## Mutation tests

Change one thing in the authored sources inside a sandbox and confirm the validator notices: give a specialist the dispatch tool, add a lead-to-lead route, remove a contract rule, point a role at a missing skill. A validator that never fails proves nothing.

## Collector qualification

Bind each expected receipt to the candidate revision/hash, task, run/session, check ID and applicable validity interval. Preserve raw receipts separately from derived verdicts. Compare the collector output against a known expected outcome that does not depend on the collector itself.

| Fixture | Expected collector behavior |
| --- | --- |
| Complete, unique, current, correctly attributed PASS or FAIL | Preserve the observed verdict and supporting identity. |
| Missing receipt | UNKNOWN; do not infer product failure or success. |
| Stale receipt or changed candidate | UNKNOWN until evidence for the active candidate is established. |
| Exact duplicate | Count the logical check once; retain diagnostic provenance. |
| Conflicting duplicates or ambiguous match | UNKNOWN; surface the conflict. |
| Wrong attribution or another session | Exclude it and report UNKNOWN if no valid receipt remains. |
| Known-good fixture misclassified as FAIL | Collector false negative; diagnose collector, not product. |
| Known-bad fixture misclassified as PASS | Collector false positive; block acceptance and fix attribution/classification. |

Here, a positive classification means the collector marks the check as passing. Test the positive and negative controls independently, including parser and correlation failures. Record both collector qualification and the product check result; they are separate statuses. A collector revision, schema or runtime update invalidates affected qualification evidence.

## Pitfalls seen in practice

- **Structure checked, enforcement assumed.** A self-test confirmed that no specialist held the dispatch tool and was read as proof of runtime behavior. Its own header said it validated structure only.
- **A test harness bug counted as a product failure**, and the reverse. Classify each failure before fixing anything.
- **Qualification on the developer's machine only.** Paths, installed tools and network rules differ. Run rung 5 somewhere clean.
- **Suites sharing a temporary folder** raced each other. Do not run them concurrently.
- **General claims from one run.** Report what was run, how many times and on what.
