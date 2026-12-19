# Evidence & field lessons

I wrote this methodology to capture things that held up in practice, but also the things that didn't. An architecture diagram, a list of agents and a green test suite tell different stories. Here are the observations I find most useful, together with the limits of what they establish.

For a small exercise that you can reproduce yourself, start with the [Quickstart](../quickstart/README.md) and its [observed execution](../quickstart/EVIDENCE.md). The historical observations below come from controlled engineering qualification records. They were not independently reproduced for this publication.

## Evidence from engineering practice

The methodology draws on controlled engineering exercises, not a production benchmark. Historical qualification reports describe configurations of more than 50 agent definitions, controlled execution across more than ten distinct roles and several dozen dispatches including nested delegation, approximately 500 deterministic organization checks, and a separate regression suite with more than 1,000 passing cases, no reported failures and an environment-dependent skip. These are separate scopes, not cumulative measurements. Configured roles are not the same as roles exercised or agents running simultaneously.

### Three bounded efficiency observations

| Experiment | Observation | Sample and limits |
| --- | --- | --- |
| Direct specialist vs hierarchical routing | Roughly one-third lower median measured usage and 30% shorter median elapsed time | Three runs per condition; all six outcomes accepted. Usage ranges overlapped. |
| Parallel vs sequential work | Roughly 30% shorter elapsed time, but 15–20% higher measured usage | One run per condition; both accepted. |
| Removing repeated tool discovery | Around half as many counted tokens and tool calls, with roughly half the elapsed time | One matched pair; equivalent output; possible cache and timing effects. |

The lesson is not that one route always costs less. The shortest *authorized* route can be useful for bounded work; independent tasks can be faster in parallel but cost more; unnecessary tool discovery can be expensive. These observations come from small, case-specific historical records and do not establish universal efficiency or monetary savings. Usage units are not currency, and the measurements may include coordinator/session context and nested calls.

## Field lessons

### 1. Correct content is not enough

A scoped exercise returned the right artifact but violated its assigned ownership. It was rejected. The corrected approach routed the change to its owning worker. The lesson: choose the shortest **authorized** route, not the shortest route at any price.

Related: [adaptive orchestration](../general-skills/adaptive-orchestration/SKILL.md) and [organization contracts](../general-skills/organization-contracts/SKILL.md).

### 2. Check the permissions the agent actually has

Qualification exposed differences between declared grants and what could actually be invoked. A configuration that looks restrictive cannot by itself prove a security boundary. Test allowed and denied operations in the actual runtime.

Related: [governance and authorization](../general-skills/governance-and-authorization/SKILL.md) and [organization validation](../general-skills/organization-validation/SKILL.md).

### 3. Check what context reached the session

A dispatched role did not consistently receive the intended context, and previously opened sessions could retain stale definitions. Generate binding instructions from one source, verify the revision actually loaded, and use fresh sessions where necessary.

Related: [context engineering](../general-skills/context-engineering/SKILL.md) and [agent instruction writing](../general-skills/agent-instruction-writing/SKILL.md).

### 4. Correct the failure without erasing its history

A controlled file operation affected the wrong target. Recovery was separate from the incident and did not justify assuming a cause. Stop on unexplained state changes, keep the same-target baseline and verify both attribution and recovery.

Related: [shared workspace hygiene](../general-skills/shared-workspace-hygiene/SKILL.md) and [observability and incident handling](../general-skills/observability-and-incident-handling/SKILL.md).

### 5. Treat cleanup as part of acceptance

A correctly produced deliverable failed independent QA because a temporary file remained. A separate shared-resource approach returned an equivalent artifact but missed a cleanup gate. Scoped ownership, explicit resource identity and clean closeout are part of the result, not optional housekeeping. Keep any later maintenance reversible and authorized.

Related: [shared workspace hygiene](../general-skills/shared-workspace-hygiene/SKILL.md) and [adaptive quality assurance](../general-skills/adaptive-quality-assurance/SKILL.md).

### 6. Challenge the evidence as well as the implementation

Independent review identified additional defects after initial fixes; an evidence collector also produced misleading results. Keep rejected outcomes, verify positive and negative cases, and inspect how the evidence itself was collected. An independent reviewer is not a guarantee of correctness.

Related: [adaptive quality assurance](../general-skills/adaptive-quality-assurance/SKILL.md) and [organization validation](../general-skills/organization-validation/SKILL.md).

## How to measure your own results

Start with a fixed, synthetic task and an objective acceptance criterion. Record the route, effective roles, candidate revision, permissions, model configuration, attempts, rework, rejected outcomes and actual end-to-end duration. Compare equivalent accepted results; use repeat runs and report their ranges. Distinguish usage counters from billed currency and avoid counting nested usage twice.

For a defined task population:

`Cost per accepted result = attributable cost of all attempts / independently accepted results`

Include failed and repeated attempts, verification and rework in the numerator. If cost attribution or the acceptance denominator is missing, report the measure as unavailable. Historical case-specific observations are not evidence of fleet-wide utilization, monetary ROI, or a general productivity improvement.
