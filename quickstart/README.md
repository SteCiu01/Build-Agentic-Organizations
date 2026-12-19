# Build your first agentic organization

Start with a small problem you can understand and verify without an AI model.
Fixing the calculation below is easy. The point of the exercise is to see who
does what, how work moves between agents, and what it takes to accept a result.

This is a **harness-neutral** starter, not an installer or a vendor-specific
configuration. Its role definitions are ordinary Markdown. You need a harness
that can run separate agent contexts, access the same disposable workspace,
and execute a local test command. Adapt role files and tool grants to your
runtime. This exercise has been run on Dot; the identical template has not
been qualified natively on Copilot, Claude Code or Codex.

## What you need

- Python 3; no packages, credentials or external services.
- A new disposable folder containing this example.
- Three roles: a [Coordinator](roles/coordinator.md),
  an [Implementer](roles/implementer.md) and an
  [Independent QA](roles/independent-qa.md).
- The shared [minimal contract](contract.md).

The setup and exercise are deliberately small. The aim is to get started in
about ten minutes, not to promise a fixed completion time for every harness.

## 1. See the failure

Open the folder and run:

```bash
python -B -m unittest discover -s tests -v
```

The example is intentionally broken. Three supplied tests should fail and one
should pass. Do not repair it yourself.

## 2. Assign a bounded task

Give the Coordinator the following request:

> Fix the order total in calculator.py. For nonnegative quantities return the
> unit price multiplied by the quantity; reject negative quantities. Only the
> implementation file may change. The supplied tests must pass. Obtain an
> independent QA verdict before accepting the result.

The Coordinator gives the Implementer the exact workspace, owned file,
acceptance criteria and test command. The Implementer reproduces the failure,
makes the smallest correction and returns the evidence. Neither the tests nor
the organization's definitions are part of the change.

If your harness cannot dispatch a child agent, open a fresh separate session
for each role and pass the work order yourself. This is a manual handoff, not
evidence of automatic delegation.

## 3. Review independently

The Coordinator reruns the tests and verifies the actual changed files.
It then sends the candidate, acceptance criteria and test command to Independent
QA without the Implementer's verdict. QA inspects the implementation and
runs the tests independently. QA reports ACCEPT or REJECT; it never fixes the
code. If rejected, the Coordinator routes the finding back to the Implementer.

In this exercise a role authorized to run a shell is not physically read-only.
Role boundaries are instructions; you must separately qualify any runtime
grants, sandbox or service permissions before using the pattern in a real
environment. There is no network action or deployment in this example.

## 4. Accept and learn

Accept the result only when the four tests pass, independent QA accepts, and
the implementation is the only changed file. A successful dispatch alone is
not completion.

The downloaded starter contains everything needed for this exercise. Links to the broader case study and skills require the complete repository or the online guide.

See the [actual exercise results](EVIDENCE.md) and then explore the
[complete Web App Studio case study](../case-study/README.md). For a real
organization, start with the few controls you need and use the
[general engineering skills](../general-skills/README.md) to add ownership,
more complex orchestration, runtime qualification and risk-based assurance.
