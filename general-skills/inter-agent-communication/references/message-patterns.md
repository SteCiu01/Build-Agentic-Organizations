# Inter-agent communication: message patterns

## Payloads travel verbatim

An architect returns a `PLAN`. A reviewer returns a `VERDICT`. Each travels unchanged inside `payload`, and every coordinator on the way up relays it without summarizing. Summaries are where a `REJECT` turns into "minor comments".

```
PLAN
summary: <what changes and why this order>
steps:
  1. route: … | owner: … | artifact: … | change: … | depends on: … | acceptance: … | model class: … | rollback: …
parallel groups: <steps that may run together>
qa: <none | targeted | full> and why
risks: …
decisions for the human: <genuine choices only, each with a recommendation>
```

```
VERDICT: ACCEPT | ACCEPT WITH RISKS | REJECT
checked: <artifact -> checks run -> evidence>
defects: <artifact | defect | severity | owning agent>
environment: <aligned | mismatch>
security: <ok | findings>
remaining approvals: <or none>
```

## Pitfalls seen in practice

- **Empty returns.** A missing work result is not proof of nonexecution. Check the original order and target, then ask for missing evidence or resume only unfinished work. Do not repeat an unresolved write. Record who produced the evidence.
- **Vague dispatches.** "Look into the invitation flow" produces duplicated or off-target work. An objective, an output format and clear boundaries are the minimum.
- **Blaming others.** After an unexpected change, an agent attributed it to "another process" without evidence. Rule: inspect your own commands first; state a cause only when the evidence shows it; otherwise report it as unexplained.
- **Free-text verdicts.** Fixed first lines (`VERDICT: REJECT`) are easy for a coordinator and for a script to read.
