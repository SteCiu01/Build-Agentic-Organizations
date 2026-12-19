# Comparing routes: a small synthetic pilot

## Protocol

Question: on a bounded, deterministic implementation task, does additional
review improve acceptance enough to justify extra coordination? This is a
pilot, not a population estimate or a cost study.

The same intentionally incomplete interval-normalization fixture is used in
each condition. All four receive the same complete functional contract and
original smoke tests, fresh copies of the baseline, and an implementation
boundary of a single file. The acceptance oracle independently tests interval
union reconstruction, invalid inputs, and input preservation. It is not
provided to the implementer or reviewer before their verdicts.

- A: single implementer, no separately requested self-review.
- B: single implementer, then explicit self-review in the same context.
- C: implementer and separate independent reviewer.
- D: coordinator routes to an implementer, then sends a frozen candidate to
  independent review; coordinator reconciles the verdict before acceptance.

Freeze the final artifact of each route before oracle evaluation. A reviewer
can derive their own tests; a rejected candidate can be returned once for
correction and re-review, with the additional dispatches recorded. No route
may edit the supplied tests or contract. Stop after one run per route for
this pilot, or earlier on an infrastructure blocker. Do not replace declined
or failed results with successful ones. Vary route order using a fixed seed;
fresh agent contexts and separate fixtures reduce carryover but cannot prove
cold caches or identical internal model behavior.

The requested model and effort are the same for agents being compared; record
unavailable effective-model/usage measurements as unknown. Report elapsed time
only if attributable and comparable, not a general performance claim. Count
agent invocations/turns separately from dispatches inside a route. Report
attempted/rejected outcomes and corrective work. If full attribution of
credits, tokens or monetary cost is absent, cost per accepted result is
unavailable.

## Observed pilot

**Evidence category: Synthetic executed.** Four fresh route trials took place in
Dot, an agent orchestration environment. The route order was C, B, D, A (seed
42). The same GPT-6.2 Sol medium configuration was requested for each agent.
Independent effective-model telemetry was not available. The intentionally
incomplete baseline passed 3/4 smoke tests and 56/137 fixed oracle checks. The
oracle enumerates unit points for bounded integer intervals and reconstructs
their union; the 137 cases include fixed cases and seeded random lists. This
oracle and the comparison protocol existed before agent implementation began.

| Approach | Accepted / attempted | Supplied checks | External oracle | Dispatches | Agent turns | Corrective redispatches |
| --- | --- | --- | --- | --- | --- | --- |
| A · Single | 1/1 | 4/4 | 137/137 | 1 | 1 | 0 |
| B · Single + self-review | 1/1 | 4/4 | 137/137 | 1 | 2 | 0 |
| C · Implementer + QA | 1/1 | 4/4 | 137/137 | 2 | 2 | 0 |
| D · Coordinator + implementer + QA | 1/1 | 4/4 | 137/137 | 3 | 3 | 0 |

Dispatches count experimental runner dispatches plus internal route dispatches,
not separate model calls hidden within a turn. In B, a second turn in the same
agent context was requested for self-review. In D the independent Coordinator
dispatched the two roles. Every final artifact changed only windowing.py.
The external oracle found no remaining defect in the tested scope. The four
final candidate source texts and SHA-256 values are in
[recorded results](blind/results.json); replay these with the public oracle.
One outcome per route is not an estimate of acceptance probability or a
distribution of performance.

**Result:** there was no measured correctness advantage of a separate
reviewer or coordinator for this particular task; the single implementer
reached the same bounded acceptance criterion with fewer dispatches. This
does not show that a single agent is better for more ambiguous or consequential
work. No attributable end-to-end comparable time, token, credit or cost
metric was available. Other work was running in the environment, and cache
and underlying model/session effects were not controlled. No general cost
or speed claim is made. Expansion is not warranted by four equal outcomes:
a different task class, larger sample and genuinely comparable resource
measurements would be needed for a stronger study.

## Blind review mode

The blind exercise uses a new problem, not the earlier Decimal walkthrough.
From the extracted Quickstart root, or the repository root:

1. Copy the four baseline files in `quickstart/blind/` to a new disposable
   workspace; leave the oracle, recorded results and benchmark document
   outside it. Give an Implementer the contract and smoke tests, not the
   oracle or recorded solutions. After implementation, run the supplied suite
   in that workspace (`python -B -m unittest -v`) and freeze the artifact.
2. Run `python -B quickstart/blind/prepare.py /path/to/candidate/windowing.py /path/to/new-packet`.
   The destination must be a new directory. It contains exactly CONTRACT.md,
   REVIEW.md, test_windowing.py and windowing.py. The command prints file
   hashes and makes ordinary file/directory permissions read-only.
3. Start a fresh independent reviewer context with only that packet and
   the role instructions. Do not send the Implementer's verdict, reference
   solution, expected boundary cases, prior findings or oracle. Use a
   separately confined read-only workspace or execution sandbox where the
   harness actually supports one; qualify it before calling isolation enforced.
4. Compare the packet's inventory and hashes before and after QA, reconcile
   the original baseline separately, then run the public oracle on the
   final candidate after the verdict:
   `python -B quickstart/blind/oracle.py /path/to/candidate/windowing.py`.
   To reproduce the recorded code outcomes, run
   `python -B quickstart/blind/oracle.py --recorded`.

For C and D, separate fresh QA contexts received the four-file packet and
review instructions only. No baseline, answer, oracle, previous report or
implementer conclusion was present in either packet. Both reviewers ran
4/4 smoke tests and independently generated contract checks; the bounded
valid-case sweeps and invalid-input controls passed. They returned ACCEPT
without modifying the reviewed files. The coordinator/runner verified exact
file hashes and matched the original baseline against each candidate. The
shared execution account could in principle access other directories and
change ordinary file modes; access outside the packet was restricted by
instruction, not by an independently qualified OS boundary. File inventory
and hash checks demonstrate packet separation and unchanged bytes, not
that the reviewer could not access any other information anywhere. The
coordinator accepted the results after checking the actual artifacts; the
reviewers did not implement the fix.

The [original Decimal walkthrough](README.md) remains the deterministic
REJECT → REWORK → ACCEPT teaching demonstration. This pilot instead reports
the naturally observed verdicts, including the absence of rework. It is
not a live Copilot qualification or third-party certification.


## Verify the pre-run evidence digests

The two pre-run hashes in [results.json](blind/results.json) identify the exact
UTF-8 bytes fixed before the pilot. They are intentionally different from the
current published files: the benchmark document later gained the results and
the oracle gained imports and a replay-only command-line entry point.
The original oracle bytes and protocol prefix were recovered by reversing
those documented additions and verified against both previously recorded
SHA-256 digests. The record now includes these exact historical snapshots as
`preRunOracleSource` and `preRunProtocolSource`, and the separate
`publishedOracleSha256` for the public replay script. These are archival
snapshots, not parallel maintained implementations.

From the repository root, verify all three identities:

```bash
python -B - <<'PY'
import hashlib, json
from pathlib import Path

root = Path("quickstart/blind")
record = json.loads((root / "results.json").read_text())
for source, digest in [
    ("preRunOracleSource", "preRunOracleSha256"),
    ("preRunProtocolSource", "preRunProtocolSha256"),
]:
    assert hashlib.sha256(record[source].encode("utf-8")).hexdigest() == record[digest]
assert hashlib.sha256((root / "oracle.py").read_bytes()).hexdigest() == record["publishedOracleSha256"]
print("All three evidence digests match")
PY
```

As a follow-up check, the three acceptance functions (`expected`, `cases`,
`evaluate`) were compared structurally and are unchanged. Both oracle versions
were executed on the original baseline (56/137) and each of the four recorded
candidates (137/137 each), with identical outcomes. This reconciles the
pre-run and public code identities without changing the historical pilot
measurements or implying a new agent execution.
