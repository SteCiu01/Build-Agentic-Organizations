---
name: organization-design
description: Decide whether a task needs more than one agent, then design the smallest organization that works - roles, role classes, ownership map, entry points and decision rights. Use when starting a new agent team, adding or removing a role, or reviewing an organization that has grown complicated.
---

# Organization design

An agentic organization is a set of agents with defined responsibilities, a way to assign work, shared rules and a way to verify results. This skill produces the design. The other general skills fill in each part of it.

## First question: do you need an organization at all?

Start with one agent and a representative set of tasks. Add a role only when at least one of these is true:

| Reason to split | What it buys you |
| --- | --- |
| **Different tools or permissions** | A reviewer that cannot write, a deployer that is the only one holding release tools. |
| **Context that would not fit or would distract** | A specialist loads its own knowledge and returns a short result. |
| **Independent judgment** | The agent that accepts work is not the one that wrote it. |
| **Genuinely parallel work** | Independent tasks with different artifacts run at the same time. |

A department in a human company is not automatically an agent role. Coordination adds calls and handoffs, but the cost depends on the work, model and rework avoided. Compare cost per accepted result on the same tasks. If one agent with good tools does the job, stop there.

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
6. **Define what the organization may not do.** Prohibited routes are as important as allowed ones: specialists never dispatch, a lead never dispatches another lead, and a coordinator never writes an artifact that has another owner.
7. **Get the design approved, then build it.** Deliver the roster, the ownership map, the route table, the capability matrix and the risk policy together. Continue with [organization-contracts](../organization-contracts/SKILL.md).

## Design rules that survived contact with real work

- **With dedicated owners, the coordinator does not implement.** Knowing the answer is not a reason to bypass the owner. The moment a coordinator starts fixing things itself, ownership, review and evidence all quietly disappear. Write this rule explicitly; models drift toward doing the work. This is the recommended design for organizations with implementation owners, not a prerequisite of every agentic system: see the note on merged roles above.
- **Keep the picker small.** A long list of selectable agents pushes the routing decision onto the human. Expose a handful of entry points and let them dispatch the rest.
- **Number or name roles so the structure is visible.** A stable prefix per team makes logs, routes and file listings readable.
- **Add a maintenance role early.** Somebody has to own the organization's own files, tool inventory and upgrades. If nobody does, every agent edits them.
- **Remove a role whose value you cannot show.** Compare against the single-agent baseline from step 1.

## Acceptance checks

- Every recurring task has exactly one owning role, and every role owns something or coordinates something.
- No two roles are allowed to write the same artifact.
- Every privilege on the capability matrix has a reason.
- You can walk four requests through the design on paper: a question that changes nothing, a one-owner change, a cross-domain change and a request that must be refused.

## Sources

- Anthropic, [Building effective agents](https://www.anthropic.com/research/building-effective-agents): start simple, add complexity only when it improves outcomes.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system): where multiple agents help and what they cost.
- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): when to move from one agent to several.
