# Contributing

Thank you for being here. This repository gets better every time someone adds what they learned the hard way, and you do not need to be an expert in everything to help.

## The biggest gap: other harnesses

Today the harness-specific skills cover **GitHub Copilot in VS Code** only, because that is the one I have run organizations on. If you build agent teams on **Claude Code, OpenAI Codex, Cursor, Gemini CLI, Windsurf** or anything else, your knowledge is exactly what is missing.

You do not have to write a complete set. One good skill is a real contribution.

**How to add a harness**

1. Create `harness-specific-skills/<harness-name>/` with a short `README.md`.
2. Add one folder per skill, each with a `SKILL.md`.
3. Use the questions below as your outline. They are the same ones the Copilot set answers, so readers can compare harnesses side by side.

| Question to answer | Copilot skill to use as a model |
| --- | --- |
| What is this harness, where do its files live, what does it enforce? | `copilot-harness-foundations` |
| How is one agent defined? Which fields does the runtime honor? | `copilot-custom-agents` |
| How does one agent dispatch another? What can a dispatched agent not do? | `copilot-delegation-and-subagents` |
| Which instructions reach which agent? | `copilot-instructions-and-context` |
| How do skills and external knowledge load? | `copilot-skills-and-knowledge` |
| How are integrations configured and granted to a role? | `copilot-mcp-and-tool-grants` |
| What can intercept a tool call, and how does it fail? | `copilot-hooks-and-governance` |
| How does a human approve something? | `copilot-approvals-and-authorization` |
| How is the model chosen, and how do you verify what ran? | `copilot-model-selection` |
| How do you prove it works in a real session? | `copilot-session-qualification` |

A harness skill should be **specific**: file names, field names, tool names, what happens on failure. The general principle already lives in `general-skills/`; link to it instead of repeating it.

## Other ways to help

| Contribution | Where |
| --- | --- |
| A correction, or something that changed in a newer version | The skill it affects. Say which version you saw it on. |
| A pitfall you hit that is not listed | The "Pitfalls" section of the matching skill |
| A test scenario | The "Checks" or "Acceptance checks" section |
| A new general skill | `general-skills/<name>/`, plus a row in its README |
| A second case study | `case-study/<name>/` |
| A clearer figure | `assets/diagram-source/` (see below) |
| A typo or an unclear sentence | Anywhere. These are welcome too. |

Not sure where something fits? Open an issue and describe what you learned. We can find the place together.

## What makes a contribution easy to merge

**Keep it neutral.** This repository is meant to be shared widely. Leave out company, client, product and people names, internal addresses, environment names and anything confidential. Describe the mechanism, not the business. Never include a credential, even an expired one.

**Say how you know.** Mark each claim as one of:

- **documented**: the provider's documentation says so. Link it.
- **observed**: you saw it in a real session. Give the harness version and the date.
- **simulated** or **inferred**: say that too. It is still useful.

An honest "observed on version X, not re-tested since" is worth more than a confident general statement.

**Write for a reader in a hurry.** State the problem, give the rule and the reason, show a template, list what went wrong for you, and end with a way to check it. Plain sentences beat clever ones.

**Follow the skill format.** Skills use the [Agent Skills specification](https://agentskills.io/specification):

- the folder name and the `name` field are identical: lowercase letters, digits and hyphens;
- the `description` says what the skill does **and when to use it**, in at most 1024 characters;
- the body stays under about 500 lines, with longer material in a `references/` folder;
- examples are safe to copy: no destructive commands, no real endpoints.

**Keep general and specific apart.** No provider paths, tool names or model names in `general-skills/`. No restating of general theory in a harness folder.

## Figures

Every image in `assets/` is generated from an HTML page in [`assets/diagram-source`](assets/diagram-source/README.md). To change one, edit the HTML (or `diagram.css` for the shared style), run the render script, and commit the page and the image together. Please do not add hand-drawn or AI-generated bitmaps: the point is that anyone can amend a figure in a text editor.

If your change alters something a figure shows, such as the number of skills, a skill name or a role in the case study, update the figure too. The README in that folder lists what each figure mirrors.

## Before you open a pull request

- Links work, including the relative ones.
- If a change affects the handbook, skills, references, figures or case study, identify the corresponding Interactive Guide content and downloads that need updating. The repository is authoritative; the web edition is maintained from it, not edited as a competing source. The site maintainer validates the corresponding update before publication.
- A new or renamed skill is listed in its catalog README, and the counts on the cover and in the READMEs still match.
- Nothing identifies a company, a project or a person.
- You have the right to share what you are submitting, and it carries no third-party content under an incompatible license.

By contributing you agree that your contribution is licensed under the repository's [license](LICENSE). This project is independent. Please do not imply that any provider endorses it.

Small pull requests are easier to review than large ones, and a draft is fine. Thank you.
