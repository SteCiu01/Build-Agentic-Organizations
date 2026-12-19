# Build your first agentic organization

Start with a small problem you can understand and verify without an AI model.
Fixing the calculation below is easy. The point of the exercise is to see who
does what, how work moves between agents, and what it takes to accept a result.

This is a **harness-neutral** starter, not an installer or a vendor-specific
configuration. Its role definitions are ordinary Markdown. You need a harness
that can run separate agent contexts, access the same disposable workspace,
and execute a local test command. Adapt role files and tool grants to your
runtime. This exercise has been run on Dot, an AI orchestration environment that can
dispatch separate internal agent contexts with access to a shared workspace.
The role instructions are portable in design; the identical template has not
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

> Fix the order total in calculator.py. For finite Decimal prices within the active Decimal precision and nonnegative
> integer quantities, return the Decimal product without introducing binary
> floating-point rounding; reject negative quantities. Only the
> implementation file may change. The supplied tests must pass. Obtain an
> independent QA verdict before accepting the result.

The Coordinator gives the Implementer the exact workspace, owned file,
acceptance criteria and test command. The Implementer reproduces the failure,
makes the smallest correction and returns the evidence. Neither the tests nor
the organization's definitions are part of the change.

If your harness cannot dispatch a child agent, open a fresh separate session
for each role and pass the work order yourself. This is a manual handoff, not
evidence of automatic delegation.

## 3. Try a deliberately flawed candidate

For a deterministic learning run, ask the Implementer to stage the following
replacement for the final return expression. Leave the negative-quantity guard
unchanged. This is a deliberately injected defect, not a recommended fix or a
claim that an agent naturally made this mistake.

```python
return Decimal(str(float(unit_price) * quantity))
```

All four supplied tests should pass. That is the trap: the examples use a price
that is exactly representable in binary floating point. Do not accept the
candidate yet. Preserve it for independent review. You can also try an ordinary
implementation first, but it may pass the review immediately.

## 4. Review independently

The Coordinator reruns the tests and verifies the actual changed files.
It then sends the candidate, acceptance criteria and test command to Independent
QA without the Implementer's verdict. QA inspects the implementation and
runs the tests independently and derives at least one additional boundary case
from the stated contract, without changing the supplied tests. QA reports
ACCEPT or REJECT; it never fixes the code. If rejected, the Coordinator routes
the finding back to the Implementer.

<details>
<summary>Review checkpoint — reveal after QA has assessed the candidate</summary>

A decimal price of 0.10 multiplied by 3 must equal Decimal("0.30").
The seeded candidate performs binary floating-point multiplication first and
can return Decimal("0.30000000000000004"). Run this check from the exercise
folder, first against the seeded candidate and then against the correction:

```bash
python -B -c "from decimal import Decimal; from calculator import order_total; assert order_total(Decimal('0.10'), 3) == Decimal('0.30')"
```

QA must reject the failed contract check even if all four supplied tests pass.
The Coordinator returns the failed case to the Implementer. The Implementer
preserves the guard and performs Decimal multiplication directly. QA repeats
the supplied suite and the independent case, checking that only calculator.py
changed.

</details>

In this exercise a role authorized to run a shell is not physically read-only.
Role boundaries are instructions; you must separately qualify any runtime
grants, sandbox or service permissions before using the pattern in a real
environment. There is no network action or deployment in this example.

## 5. Accept and learn

Accept the result only when both the four supplied tests and independent
contract-derived checks pass, QA accepts, and the implementation is the only
changed file. A successful dispatch alone is
not completion.

## 6. Try a blind review

The Decimal walkthrough deliberately reveals the training fault. For a separate
exercise, use the [interval-normalization fixture and blind review protocol](BENCHMARK.md).
It keeps the candidate, acceptance contract, supplied tests and review role in a
separate four-file packet, without the reference oracle or implementation
report. A fresh reviewer derives contract cases independently. The observed
pilot describes which boundaries were checked by file inventory and hash and
which still relied on instructions rather than technical isolation.

The downloaded starter contains everything needed for this exercise. Links to the broader case study and skills require the complete repository or the online guide.

See the [actual exercise results](EVIDENCE.md) and then explore the
[complete Web App Studio case study](../case-study/README.md). For a real
organization, start with the few controls you need and use the
[general engineering skills](../general-skills/README.md) to add ownership,
more complex orchestration, runtime qualification and risk-based assurance.
