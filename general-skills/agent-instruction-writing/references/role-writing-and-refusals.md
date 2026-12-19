# Agent Instruction Writing: reference material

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
| **Return** | The exact final block | Report task, communication and effect status separately, with evidence. See [inter-agent-communication](../../inter-agent-communication/SKILL.md). |

Shared rules do not belong here. They belong in the organization and class contracts, composed in by the generator. See [organization-contracts](../../organization-contracts/SKILL.md).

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

