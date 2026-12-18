---
name: copilot-instructions-and-context
description: Place each kind of instruction where the Copilot harness will actually deliver it - copilot-instructions.md, AGENTS.md, targeted instruction files, agent bodies, subagentStart context and reference documents - and keep binding rules in front of dispatched agents. Use when dispatched agents ignore workspace rules, when instruction files have grown large, or when deciding what belongs in AGENTS.md versus an agent body.
---

# Copilot instructions and context

General practice is in [context-engineering](../../../general-skills/context-engineering/SKILL.md). This skill maps it onto the files the Copilot harness reads.

## The instruction surfaces

| Surface | Location | Loaded for | Use it for |
| --- | --- | --- | --- |
| **Project instructions** | `.github/copilot-instructions.md` or `AGENTS.md` | The conversation | What the workspace is, which agent to start with, where things live, conventions |
| **Targeted instructions** | `.github/instructions/**/*.instructions.md` with `applyTo` globs, or nested `AGENTS.md` | Work on matching files | File-type conventions |
| **User instructions** | `~/.copilot/copilot-instructions.md`, `~/.copilot/instructions/` | That user's sessions | Personal preferences. Not part of a shared organization. |
| **Agent body** | The Markdown under an agent's frontmatter | That agent, selected or dispatched | Everything binding for the role |
| **Skills** | `.github/skills/<name>/SKILL.md` | On demand, or preloaded with `skills:` | Procedures and domain knowledge |
| **Reference documents** | Any path the agent is told to read | When read | Long flows, templates, maps |

When a custom agent is selected, its body is added after the custom instructions and takes precedence on conflict. *(documented)*

## The rule that shapes everything

**Project instructions reached the agent the human selected. They did not reach the agents it dispatched.** *(observed)*

A dispatched specialist told to "follow `.github/copilot-instructions.md`" either never sees it or spends a tool call reading it. So:

- **Binding rules go in every agent body**, composed by the generator from one contract source.
- **`copilot-instructions.md` is orientation.** If it disappeared, the organization should still be safe, only less convenient.
- Say this in the file itself, so nobody adds a rule there and assumes it binds the team.

There is also a documented alternative for shared context: a **`subagentStart` hook** can return `additionalContext`, which is prepended to the subagent's first user message. It suits short, dynamic facts (the current task folder, the governance mode). It runs a command on every dispatch and depends on hooks being enabled and trusted, so it complements an embedded contract and does not replace it.

## What goes where

| Content | Put it in |
| --- | --- |
| Organization contract, class contract | Every agent body, verbatim |
| Role scope, playbook, validation | That agent's body |
| The roster and how to start | `AGENTS.md` and `copilot-instructions.md` |
| Startup procedure for the root | A reference document the coordinator reads once per session |
| Long protocol explanations, templates | A reference document read by coordinators and leads only |
| Tool availability on this machine | A generated inventory file, read when a tool is needed |
| File-type coding conventions | Targeted instruction files |
| Procedures | Skills |

Specialists should not need the flow documents. Their work order is their brief.

## `AGENTS.md` and `copilot-instructions.md`

Both are project instructions for Copilot. `AGENTS.md` is also read by other harnesses and is not a custom agent definition. A workable split:

- **`AGENTS.md`**: written for a person or any agent arriving cold. How to open the workspace, which harness and isolation mode are supported, the selectable agents, how approvals work, where the sources of the organization live.
- **`copilot-instructions.md`**: the same orientation plus pointers the Copilot root needs: the reference documents, the status script, the skills sources and their licenses, the tool inventory.

Keep them consistent. If you maintain both, generate or review them together.

## Keeping the root's context small

- **One status call at startup**, then work. No menu, no probing of integrations.
- **Reference documents by need.** The coordinator reads the starting flow once. Leads read the protocol reference. Workers read neither.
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

- **A rule added to `copilot-instructions.md` and assumed to bind dispatched workers.** It did not.
- **Tens of kilobytes of always-on instructions** because nothing else was trusted to load.
- **Upstream skills instructing the agent to write instruction or memory files.** Contract rule: skip the step and report it. Hook rule: instruction files are protected paths.
- **Absolute paths baked into reference documents** broke on the next machine. Resolve from the workspace root.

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
