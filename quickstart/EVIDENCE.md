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
