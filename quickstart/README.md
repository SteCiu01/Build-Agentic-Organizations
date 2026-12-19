# Build your first agentic organization

Set up three agents in your own harness and give them a small calculation to fix. You’ll see the team reproduce a failure, reject a candidate that passes the supplied tests, and review the correction before accepting it.

## Set up the team

1. Download the **Quickstart ZIP** from the [interactive guide](https://steciu01.github.io/Build-Agentic-Organizations/#quickstart) and extract it to a disposable folder. Use the extracted `quickstart/` folder, the one containing `calculator.py`, `contract.md`, `roles/`, and `tests/`. If you cloned the repository, copy its `quickstart/` folder instead. Keep an untouched copy outside the working folder so you can check what changed.
2. Open the working folder in your agent harness. You need an AI model, separate agent contexts, and a terminal with Python 3. No Python packages or external integrations are needed. Start with the Coordinator and give each role its own instructions: [Coordinator](roles/coordinator.md), [Implementer](roles/implementer.md), [Independent QA](roles/independent-qa.md). Use the same [contract](contract.md) for all three.
3. If your harness supports delegation, let the Coordinator pass work to the other roles. Otherwise, open separate sessions and pass the work orders and findings yourself. That is a manual handoff, not automatic delegation. Don’t ask one agent to play all three roles in the same chat.

The role files are ordinary Markdown, not an installer. Adapt session setup and tool permissions to your harness. The exercise was run on Dot; the same setup has not been qualified natively on Copilot, Claude Code, or Codex. Role instructions here do not enforce permissions. The exercise authorizes no network actions from the workspace, account changes, or deployment.

## 1. Coordinator: can the team start cleanly?

> Read `contract.md` and the three files under `roles/`. Name the separate contexts you’ll use, who may edit `calculator.py`, and who signs off. Run `python -B -m unittest discover -s tests -v` from the exercise folder and report the baseline. Do not edit any files. Stop after reporting.

**Expected:** Only the Implementer may change `calculator.py`. Independent QA reviews and reports; the Coordinator owns final acceptance. The baseline has three failing tests and one passing test. If the role setup or baseline differs, resolve that before continuing.

## 2. Implementer: can a flawed candidate pass the supplied tests?

Give the Coordinator the following work order to forward to the Implementer. Keep it out of the QA context.

> In `calculator.py`, keep the negative-quantity guard and replace only the final return expression with `Decimal(str(float(unit_price) * quantity))`. This is a deliberately flawed training candidate. Run the supplied tests, report the changed file and the result, and stop. Do not change the tests or correct the flaw yet.

**Expected:** All four supplied tests pass. Save this exact candidate for review and have the Coordinator independently rerun the supplied tests on it. A green test run is not an approval.

## 3. Independent QA: would you accept this candidate?

Start a fresh reviewer context. Copy only the exact candidate `calculator.py`, the supplied `tests/`, `contract.md`, and `roles/independent-qa.md` to a separate review folder. Don’t supply the whole ZIP, this walkthrough, the Implementer’s messages, or the expected failure. Limit the reviewer’s workspace to the packet if your harness supports it; a separate folder alone isn’t an access boundary.

> Read the contract and your role instructions. Run the supplied tests on this exact candidate. Derive and run at least one additional boundary check that could distinguish a correct result from a plausible but incorrect one. Report ACCEPT or REJECT and show what you ran, the expected result, and what you observed. Do not edit the files.

**Expected:** REJECT with a reproducible contract failure, even though the supplied suite passes. If QA accepts the flawed candidate or cannot provide a check, the team has not passed this exercise. Inspect what the review tested before proceeding.

## 4. Coordinator: can the team fix and verify the finding?

> Send the concrete QA finding to the Implementer. Ask for the smallest contract-compliant correction to `calculator.py` only. Rerun the supplied tests and compare the corrected work folder with the untouched baseline. Give QA the exact corrected candidate and have it rerun the supplied tests and its own failing case without editing the files. Report the two verdicts, the checks run, and the final changed files. Accept only if the corrected candidate passes both sets of checks, QA accepts, and only `calculator.py` changed.

**Expected:** The corrected candidate passes the supplied tests and the independent check. QA now reports ACCEPT. The tests, role instructions, contract, and evidence stay unchanged.

## Run the Python checks without agents

If you only want to inspect or verify the fixture, run this from the exercise folder. It does not need a model and does not test the team.

```sh
python -B -m unittest discover -s tests -v
```

<details>
<summary>Reveal the training boundary case after QA has reported</summary>

A price of `0.10` times three must be `Decimal("0.30")`. The deliberately flawed candidate uses binary floating-point multiplication first and can return `Decimal("0.30000000000000004")`. Run the following against the flawed candidate and the correction. It should fail on the former and pass on the latter.

```sh
python -B -c "from decimal import Decimal; from calculator import order_total; assert order_total(Decimal('0.10'), 3) == Decimal('0.30')"
```

The correction keeps the negative-quantity guard and multiplies the Decimal price directly by the integer quantity.

</details>

## Go deeper

Read the [observed Quickstart runs](EVIDENCE.md) for what happened on Dot and what those runs establish. For a separate, longer exercise, try the [blind review and route pilot](BENCHMARK.md). It uses an interval-normalization fixture and a separate review packet, not this walkthrough’s revealed example.

The starter contains everything needed for this exercise. For broader examples and skills, use the complete repository or the online guide.
