# Quickstart: observed execution

The starter was executed in an isolated cloud workspace
using the Dot orchestration environment. The Coordinator dispatched an
Implementer, inspected the actual result and ran the test suite, then dispatched
a separate Independent QA context without providing the Implementer's verdict.

This is a synthetic educational exercise. There were no production systems,
external service calls or customer data.

| Observation | Result |
| --- | --- |
| Initial test execution by Coordinator and Implementer | 1 of 4 passed; 3 failed |
| Implementer after the fix | 4 of 4 passed |
| Coordinator readback | 4 of 4 passed |
| Independent QA execution | 4 of 4 passed; ACCEPT |
| Bounded dispatches | 2 (one Implementer, one QA) |
| Files changed by the implementation | 1, calculator.py |
| Other baseline files | 5 of 5 unchanged; no additional files |
| Corrective redispatches | 0 |

The initial implementation added quantity to price. The Implementer replaced
that expression with multiplication and retained the negative-quantity guard.
The baseline and accepted candidate were compared using SHA-256 file hashes;
QA independently recomputed the candidate hashes and confirmed the single-file
change.

The original defective file is preserved in the downloadable exercise so the
reader can reproduce the starting failure. The accepted correction is:

```python
return unit_price * quantity
```

**What this does and does not establish.** It establishes the observed
coordination, implementation, independent review and acceptance sequence for
this bounded fixture on Dot. It is not a native qualification of Copilot,
Claude Code or Codex; it does not prove that the roles have isolated technical
permissions, or that three agents are more economical than one. The review
covered the stated behavior and supplied cases, not every possible Python
input. Per-task token consumption, cost, and comparable control-run metrics
were not available. No cost or speed improvement is inferred.

## Second exercise: independent rejection and correction

A second run used the same original fixture (`608a939`). The work order
added the explicit Decimal precision requirement now in the contract. The
first candidate was deliberately seeded by the Implementer on request; it
was not an accidental agent error. The Coordinator inspected actual results
and routed the independent QA finding back to the Implementer. Independent
QA did not receive the Implementer's verdict and did not edit the fixture.

| Stage | Supplied tests | Independent checks | Decision |
| --- | --- | --- | --- |
| Original fixture | 1 of 4 passed | Not run | Defect confirmed |
| Seeded float-conversion candidate | 4 of 4 passed | 3 of 7 passed | REJECT |
| Corrected direct Decimal multiplication | 4 of 4 passed | 7 of 7 passed | ACCEPT |

Independent QA derived boundary checks in memory. Four failed on the seeded
candidate:

| Price × quantity | Expected | Observed on seeded candidate |
| --- | --- | --- |
| 0.1 × 3 | 0.3 | 0.30000000000000004 |
| 1.234567890123456789 × 2 | 2.469135780246913578 | 2.4691357802469134 |
| 9007199254740993 × 1 | 9007199254740993 | 9007199254740992.0 |
| 1E309 × 1 | 1E309 | Infinity |

A small finite price multiplied by one, zero quantity, and rejection of a
negative quantity also passed. After corrective redispatch, QA repeated all
seven checks, all four supplied tests, and compared the exact candidate against
the pinned original. Only calculator.py changed; there were no additional or
missing files. The Coordinator separately executed the corrected checks.

There were four bounded dispatches in this second exercise: two to the
Implementer and two to QA, including one corrective redispatch and one
re-review. The accepted expression remained direct Decimal multiplication.
The downloadable starter still contains the original defect; the Quickstart
explains how to stage and reproduce the intermediate faulty candidate.

This is evidence that independent, contract-derived testing can reject an
apparently successful candidate in this exercise. It does not show that a
competent single agent could not find the same problem, that a multi-agent
route is cheaper, or that the deliberately seeded defect was a naturally
occurring error. No other harness or permission-isolation claim is made.
