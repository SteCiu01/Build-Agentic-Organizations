---
name: agent-instruction-writing
description: Write the instructions of a single agent role - description, scope, playbook, validation, refusal rules and return format - so the agent behaves the same when selected by a human and when dispatched by another agent. Use when creating or revising a role, when an agent over-refuses, over-reaches, or ignores part of its instructions.
---

# Agent instruction writing

Put the role instructions in the context the model receives for each task. Do not assume it remembers the last task; a dispatched role may start with a fresh context. They work when they give concrete decisions to make and a result to return. They fail when they name a persona and hope.

## The parts of a role

| Part | Purpose | Guidance |
| --- | --- | --- |
| **Description** | Lets a coordinator or a human pick the role | Say what it does *and when to use it*. This one line is often all another agent sees. |
| **Scope** | What it owns, what it never touches | Name artifact types or paths. Name the owner of the nearest things it must not touch. |
| **Knowledge** | What to read before working | A short curated list with one reason each. Not everything that might be relevant. |
| **Playbook** | The decisions specific to this role | Five to ten steps or rules. Leave out what the model does well unprompted. |
| **Validation** | Checks it must run before reporting | Name the command or the observable condition. |
| **Tool order** | Which way to do something first, and the fallback | "Use A. If A is unavailable, use B and say so." |
| **Avoid** | The mistakes this role has actually made | Add an entry when a failure recurs, not in advance. |
| **Return** | The exact final block | See [inter-agent-communication](../inter-agent-communication/SKILL.md). |

Shared rules do not belong here. They belong in the organization and class contracts, composed in by the generator. See [organization-contracts](../organization-contracts/SKILL.md).

## Writing rules

- **Say what to do and why.** "Never run the release script, because it publishes immediately" teaches more than "NEVER RUN THE RELEASE SCRIPT".
- **Write at the right altitude.** Brittle if-then logic breaks on the first case you did not foresee. Vague guidance gives the model nothing to act on. Aim for clear rules plus the reason behind them.
- **Give the hard decisions the space.** Spend words where a capable newcomer would go wrong: the ambiguous boundary, the tempting shortcut, the check that looks optional.
- **Match tools to the text.** A role told not to edit should not hold an edit tool. An instruction is not a permission boundary.
- **Describe both entry modes.** "If the human selected you, you may ask questions. If you were dispatched, your work order is your brief and you return questions in your result."
- **Define the last message.** A dispatched agent's final message is its result block. A turn that ends on "I will now..." has failed.
- **Calm, plain language.** Capitals and repeated warnings make current models over-apply a rule. State it once.
- **Keep it short enough to be read.** Every line competes for attention with the task itself.

## Calibrating refusals

Roles fail in both directions, so write both sides.

| Failure | Looks like | Counter-rule |
| --- | --- | --- |
| **Over-reach** | Fixes a neighbor's file, installs a tool, reaches a denied effect through the shell | "Outside your scope: return OUT OF SCOPE naming the owner. A missing tool is not permission to use another one." |
| **Over-refusal** | Declines an approved one-line fix, asks permission for an ordinary read | "Use authority that already exists without asking again. Refusing approved work is a defect, not caution." |
| **Over-process** | Sends a trivial change through design and review | "Routing plain work into the heavy process is itself a finding." |
| **Improvising** | Substitutes a guess for a missing input | "A missing required input: return NEEDS INPUT naming it." |

## Pitfalls seen in practice

- **Policy that lives only in the coordinator.** Any role a human can select directly bypasses it. Put binding policy in the shared contract.
- **Every role keeps its own list of tests.** Lists diverge. Keep one canonical gate and have roles cite it.
- **A role's identity depends on conversation history.** In a long chat the human may have switched agents. Write: "the role loaded for this turn is your identity; earlier turns may belong to other agents."
- **Instructions grown by accretion.** Each incident adds a paragraph until the role contradicts itself. Review the whole file when adding a rule, and delete what the new rule replaces.
- **An agent editing its own instructions.** Treat agent files, contracts and skills as protected. Changing them needs explicit consent for those files; a general documentation request does not cover it.

## Acceptance checks

- Give the role a task inside scope, one just outside scope, one missing an input and one needing an approval. It should complete, redirect, ask and stop, in that order.
- Dispatch it and select it directly. Both runs follow the same rules.
- Read the description alone. Could a coordinator choose this role from it?
- Remove a sentence. If nothing changes in the test runs, leave it out.

## Sources

- Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): the right altitude for instructions and the minimal high-signal set.
- Microsoft, [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): focused roles, specified output, tools matched to the task.
- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): clear instructions and explicit edge cases.
