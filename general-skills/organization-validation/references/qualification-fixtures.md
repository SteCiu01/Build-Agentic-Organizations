# Organization validation: qualification fixtures

## Negative fixtures

For every rule the validator enforces, keep a small file that breaks exactly that rule, plus one valid file. The suite passes when each negative is rejected for the right reason and the positive is accepted.

Useful negatives for agent definitions: missing tool list, an unintentionally empty tool list (test an explicitly authorized empty grant separately against the effective runtime), a wildcard, a whole server instead of named tools, a misspelled tool, an unknown server, an obsolete name, a field the target harness ignores, a model set where the policy forbids it, a malformed metadata line.

## Mutation tests

Change one thing in the authored sources inside a sandbox and confirm the validator notices: give a specialist the dispatch tool, add a lead-to-lead route, remove a contract rule, point a role at a missing skill. A validator that never fails proves nothing.

## Pitfalls seen in practice

- **Structure checked, enforcement assumed.** A self-test confirmed that no specialist held the dispatch tool and was read as proof of runtime behavior. Its own header said it validated structure only.
- **A test harness bug counted as a product failure**, and the reverse. Classify each failure before fixing anything.
- **Qualification on the developer's machine only.** Paths, installed tools and network rules differ. Run rung 5 somewhere clean.
- **Suites sharing a temporary folder** raced each other. Do not run them concurrently.
- **General claims from one run.** Report what was run, how many times and on what.
