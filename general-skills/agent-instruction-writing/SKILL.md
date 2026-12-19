---
name: agent-instruction-writing
description: Write the instructions of a single agent role - description, scope, playbook, validation, refusal rules and return format - so the agent behaves the same when selected by a human and when dispatched by another agent. Use when creating or revising a role, when an agent over-refuses, over-reaches, or ignores part of its instructions.
---

# Agent instruction writing

Put the role instructions in the context the model receives for each task. Do not assume it remembers the last task; a dispatched role may start with a fresh context. They work when they give concrete decisions to make and a result to return. They fail when they name a persona and hope.

## The parts of a role

Include a description (what the role does and when to use it), exact ownership and exclusions, curated knowledge, playbook, validation, ordered tools and fallback, observed errors to avoid, and the final result format. Compose shared binding rules from organization and class contracts, not individual copies. When creating or revising a role, read [the role-part checklist](references/role-writing-and-refusals.md#the-parts-of-a-role).

## Writing rules

- **Say what to do and why.** "Never run the release script, because it publishes immediately" teaches more than "NEVER RUN THE RELEASE SCRIPT".
- **Write at the right altitude.** Brittle if-then logic breaks on the first case you did not foresee. Vague guidance gives the model nothing to act on. Aim for clear rules plus the reason behind them.
- **Give the hard decisions the space.** Spend words where a capable newcomer would go wrong: the ambiguous boundary, the tempting shortcut, the check that looks optional.
- **Match tools to the text.** A role told not to edit should not be granted edit authority. Verify effective capabilities for the mechanism and version; omitting one tool does not prove absence of all write paths. An instruction is not a permission boundary.
- **Describe both entry modes.** "If the human selected you, you may ask questions. If you were dispatched, your work order is your brief and you return questions in your result."
- **Define the last message.** A dispatched agent's final message is its result block. A turn ending on "I will now..." has failed to communicate a complete result; the underlying effects may still be unknown. Report them separately and reconcile before retrying a mutation.
- **Calm, plain language.** Capitals and repeated warnings make current models over-apply a rule. State it once.
- **Keep it short enough to be read.** Every line competes for attention with the task itself.

## Calibrating refusals

Write both sides of the boundary: outside scope returns `OUT OF SCOPE` with the owner; missing required input returns `NEEDS INPUT`; missing tools never authorize a substitute route around a refusal; use existing authority without asking again. Avoid heavy routing for plain work. If the role refuses too much or over-reaches, read [the failure and counter-rule table](references/role-writing-and-refusals.md#calibrating-refusals).

## Pitfalls seen in practice

Put binding policy in the shared contract and gates in one canonical place. Identity is the role loaded for this turn. Protect agent files, contracts and skills: changing them needs explicit consent for those files. When revising guidance after an incident, read [instruction pitfalls](references/role-writing-and-refusals.md#pitfalls-seen-in-practice).

## Acceptance checks

- Give the role a task inside scope, one just outside scope, one missing an input and one needing an approval. It should complete, redirect, ask and stop, in that order.
- Dispatch it and select it directly. Both runs follow the same rules.
- Read the description alone. Could a coordinator choose this role from it?
- Remove a sentence. If nothing changes in the test runs, leave it out.

## Sources

- Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): the right altitude for instructions and the minimal high-signal set.
- Microsoft, [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents): focused roles, specified output, tools matched to the task.
- OpenAI, [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): clear instructions and explicit edge cases.
