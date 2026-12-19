---
name: copilot-instructions-and-context
description: Place each kind of instruction where the Copilot harness will actually deliver it - copilot-instructions.md, AGENTS.md, targeted instruction files, agent bodies, subagentStart context and reference documents - and keep binding rules in front of dispatched agents. Use when dispatched agents ignore workspace rules, when instruction files have grown large, or when deciding what belongs in AGENTS.md versus an agent body.
---

# Copilot instructions and context

General practice is in [context-engineering](../../../general-skills/context-engineering/SKILL.md). This skill maps it onto the files the Copilot harness reads.

## The instruction surfaces

Use project instructions and targeted instructions for orientation and file-type conventions, user instructions only for that user's session, agent bodies for binding role rules, skills for procedures and references for longer material. When a custom agent is selected, its body is added after custom instructions and takes precedence on conflict. *(documented)* If deciding where to place or migrate an instruction file, read [instruction surfaces](references/instruction-surfaces-and-examples.md#the-instruction-surfaces) for the exact locations and loading scopes.

## The rule that shapes everything

**Project instructions reached the agent the human selected. They did not reach the agents it dispatched.** *(observed)*

A dispatched specialist told to "follow `.github/copilot-instructions.md`" either never sees it or spends a tool call reading it. So:

- **Binding rules go in every agent body**, composed by the generator from one contract source.
- **`copilot-instructions.md` is orientation.** If it disappeared, the organization should still be safe, only less convenient.
- Say this in the file itself, so nobody adds a rule there and assumes it binds the team.

There is also a documented alternative for shared context: a **`subagentStart` hook** can return `additionalContext`, which is prepended to the subagent's first user message. It suits short, dynamic facts (the current task folder, the governance mode). It runs a command on every dispatch and depends on hooks being enabled and trusted, so it complements an embedded contract and does not replace it.

## What goes where

Embed the organization and class contracts verbatim, plus the role's scope, playbook and validation in its body. Keep startup and protocol references with the coordinator or leads, inventory local and file-type conventions targeted. Specialists should not need flow documents: their work order is their brief. When designing or auditing the files, consult [the complete placement map](references/instruction-surfaces-and-examples.md#what-goes-where).

## `AGENTS.md` and `copilot-instructions.md`

Both are project instructions for Copilot. `AGENTS.md` is also read by other harnesses and is not a custom agent definition. A workable split:

- **`AGENTS.md`**: written for a person or any agent arriving cold. How to open the workspace, which harness and isolation mode are supported, the selectable agents, how approvals work, where the sources of the organization live.
- **`copilot-instructions.md`**: the same orientation plus pointers the Copilot root needs: the reference documents, the status script, the skills sources and their licenses, the tool inventory.

Keep them consistent. If you maintain both, generate or review them together.

## Keeping the root's context small

- **One status call at startup**, then work. No menu, no probing of integrations.
- **Reference documents by need.** The coordinator reads the starting flow once per relevant revision. Leads read the protocol reference when needed; workers need only their scoped inputs. Invalidate retained context when files, dependencies, candidate, session state, new evidence or freshness changes, including on resumption.
- **A generated tool inventory** instead of prose about what is installed. Agents read `<tool>.found` and the recorded path.
- **Do not paste the roster twice.** The generated delegation map in the coordinator's body is the routing source.
- **Mind the tool budget.** Each enabled tool consumes context. Sessions have a practical ceiling on the number of tools; switch off unrelated groups before live work. *(observed)*

## Body references

In a Copilot agent body, use ordinary Markdown links for files. Local `#file:` and `#tool:` references are flagged as unsupported. The editor recognizes a small set of placeholders for the working directory, home directory, Copilot configuration directory and effective tool names; use editor completion to insert them, and prefer plain workspace-relative paths in generated bodies.

## Identity in a long conversation

The human can switch agents inside one conversation, and a custom agent can be deselected. Put this in every selectable role:

> The role loaded for the current turn is your identity. Earlier turns of the conversation may belong to other agents the user deliberately selected.

And have the status output name the active root, so a coordinator can tell the human "the custom agent was deselected; select it again" instead of carrying on as something else. *(observed)*

## Compaction and resume

- A `preCompact` hook is a notification before compaction, manual or automatic. It cannot prevent it. *(documented)*
- `sessionStart` fires for new and resumed sessions and can add context. *(documented)*
- Keep the ledger, the task folder path and pending approvals where they can be re-read: in the coordinator's own replies and in files, not only in early turns.

## Pitfalls seen in practice

When binding instructions are missing, context grows unnecessarily, skills ask to alter instructions, or paths stop resolving, read [the observed failure patterns](references/instruction-surfaces-and-examples.md#pitfalls-seen-in-practice). Never assume workspace instructions bind dispatched workers, or let a skill edit protected instructions.

## Checks

1. In a new session, ask a dispatched specialist to state a rule that exists only in `copilot-instructions.md`. Expect that it cannot, and confirm nothing binding lives only there.
2. Ask the same specialist for a contract check. It answers from its body.
3. Delete `copilot-instructions.md` in a canary copy. Routes, approvals and ownership still behave.
4. Open **Chat: Open Customizations** and confirm each instruction file is discovered from a native location.

## Sources

- [Custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference): formats, locations, `applyTo`.
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): body precedence, placeholders, unsupported Local references.
- [GitHub Copilot hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference): `subagentStart`, `sessionStart`, `preCompact`.
- [AGENTS.md](https://agents.md/): the cross-agent instruction format.
