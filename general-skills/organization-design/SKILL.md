---
name: organization-design
description: Decide whether a task needs more than one agent, then design the smallest organization that works - roles, role classes, ownership map, entry points and decision rights. Use when starting a new agent team, adding or removing a role, or reviewing an organization that has grown complicated.
---

# Organization design

An agentic organization is a set of agents with defined responsibilities, a way to assign work, shared rules and a way to verify results. This skill produces the design. The other general skills fill in each part of it.

## First question: do you need an organization at all?

Start with one agent and representative tasks. Add roles only for distinct tools or permissions, separate context, independent judgment or genuinely parallel work. Compare cost per accepted result on the same tasks; a human org chart is not a reason to split. When deciding whether to add roles, consult [the role-splitting trade-offs](references/design-decisions.md#first-question-do-you-need-an-organization-at-all).

## Procedure

1. **Inventory the work.** List the recurring tasks, the artifacts they touch, the environments, the systems they call and the risk of each. Record how a single agent performs today, so you can tell later whether a role earned its place.
2. **Draw the ownership map first.** For every artifact type, name exactly one owning role. Roles follow from ownership, not the other way round. Two roles that would write the same files are one role, or need an explicit hand-over rule.
3. **Choose role classes.** Most organizations need only these five. The last column is the separation each class keeps when dedicated owners exist, which is the pattern recommended here.

   | Class | Does | Never does |
   | --- | --- | --- |
   | **Coordinator** | Talks to the human, chooses the route, dispatches, consolidates, collects approvals | Writes specialist artifacts |
   | **Lead** | Coordinates one domain, sequences dependent tasks, validates returned work | Writes what a specialist owns |
   | **Specialist** | Implements and validates inside one artifact type | Delegates, widens its own scope |
   | **Architect** | Returns a plan for ambiguous, cross-domain or high-risk work | Implements |
   | **Reviewer / QA** | Verifies from files and evidence, returns a verdict | Fixes what it reviews |

   A small organization may merge classes, for example one agent that coordinates and implements. That is legitimate when it is designed, not drifted into: write the merged role's owned artifacts in the roster like any other writer's, keep one writer per artifact, and keep the one separation that should survive every merge, which is that work requiring independent review is not reviewed by its author.

4. **Decide the entry points.** Which roles can a human start a conversation with? Usually the coordinator, the leads and the two reviewers. Specialists are dispatched, not selected. Any role a human can select must behave correctly both as the *root* of a conversation and as a *dispatched* child, so write both cases into its contract.
5. **Write the roster as data.** One machine-readable file with, for each role: id, class, team, parent, owned artifacts, capability profiles, model class, skills, and whether it may be reached by fast path or cross-team request. See the [case study manifest](../../case-study/organization.json).
6. **Define what the organization may not do.** Prohibited routes are as important as allowed ones: specialists must not dispatch, a lead must not dispatch another lead, and a coordinator must not write an artifact that has another owner. These are policy rules; document which can be enforced technically and qualify them in the effective runtime.
7. **Get the design approved, then build it.** Deliver the roster, the ownership map, the route table, the capability matrix and the risk policy together. Continue with [organization-contracts](../organization-contracts/SKILL.md).

## Design rules that survived contact with real work

Keep selectable entry points small and use stable role names. With dedicated owners, the coordinator does not implement their artifacts; merged roles must be explicit, with author/reviewer independence intact. Assign maintenance ownership early and remove roles that do not demonstrably improve results. For design-review examples and trade-offs, see [design rules](references/design-decisions.md#design-rules-that-survived-contact-with-real-work).

## Acceptance checks

- Every recurring task has exactly one owning role, and every role owns something or coordinates something.
- No two roles are allowed to write the same artifact.
- Every privilege on the capability matrix has a reason.
- You can walk four requests through the design on paper (illustrative, not runtime qualification): a question that changes nothing, a one-owner change, a cross-domain change and a request that must be refused.

## Sources

- Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents): start simple, add complexity only when it improves outcomes.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): where multiple agents help and what they cost.
- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): when to move from one agent to several.
