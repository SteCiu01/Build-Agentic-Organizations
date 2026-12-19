# Copilot instructions and context: detailed references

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

## What goes where

| Content | Put it in |
| --- | --- |
| Organization contract, class contract | Every agent body, verbatim |
| Role scope, playbook, validation | That agent's body |
| The roster and how to start | `AGENTS.md` and `copilot-instructions.md` |
| Startup procedure for the root | A reference document the coordinator reads at the first relevant revision and re-checks on material change or resumption |
| Long protocol explanations, templates | A reference document read by coordinators and leads only |
| Tool availability on this machine | A generated inventory file, read when a tool is needed |
| File-type coding conventions | Targeted instruction files |
| Procedures | Skills |

Specialists should not need the flow documents. Their work order is their brief.

## Pitfalls seen in practice

- **A rule added to `copilot-instructions.md` and assumed to bind dispatched workers.** It did not.
- **Tens of kilobytes of always-on instructions** because nothing else was trusted to load.
- **Upstream skills instructing the agent to write instruction or memory files.** Contract rule: skip the step and report it. Hook rule: instruction files are protected paths.
- **Absolute paths baked into reference documents** broke on the next machine. Resolve from the workspace root.

