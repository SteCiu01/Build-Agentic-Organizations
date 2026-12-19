# Adaptive Orchestration: reference material

## Budgets

Set them in the policy, not in prose scattered across roles.

| Budget | Typical starting value | Why |
| --- | --- | --- |
| Delegation depth | 3 | Coordinator, lead, specialist. Deeper chains lose context at every hop. |
| Parallel children | 3 | More raises cost and collision risk faster than it saves time. |
| Retry of a transient read or confirmed nonexecution | 1 | A ceiling, not a requirement; stop if another attempt adds no information. |
| Additional dispatch after a missing result | At most 1 recovery request | Recover the original order's status and evidence first; a dropped stream does not mean the child stopped. |

## Pitfalls seen in practice

- **The coordinator fills the gap itself** when a child fails. Rule: one corrective dispatch after inspecting the state, then report the gap.
- **A retry repeats a write.** If the child's response is lost, check its existing order and target before dispatching more work. Recover the result or resume only unfinished work. If the effect is still unknown, hold the change; a timeout alone never authorizes another write.
- **Lateral loops.** A lead asks the architect, who asks the lead. Rule: the architect answers in place and delegates only when the work order says "run the plan".
- **Mandatory delegation for everything.** An early design required a lead for every change. The fast path removed most of that cost without touching ownership.
- **Parallel agents on a shared shell** interleave commands and corrupt each other's state. Serialize a genuinely shared shell; qualified isolated processes can overlap.

