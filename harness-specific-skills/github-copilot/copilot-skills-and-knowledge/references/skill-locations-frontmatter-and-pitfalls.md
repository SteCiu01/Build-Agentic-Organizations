# Copilot skills and knowledge: detailed references

## Where skills live

| Scope | Location |
| --- | --- |
| Project | `.github/skills/<name>/SKILL.md` (also `.agents/skills/`) |
| Personal | `~/.copilot/skills/<name>/SKILL.md` (also `~/.agents/skills/`) |
| Plugin | Inside the plugin, invoked as `/<plugin>:<skill>` |
| MCP server | Provided by a server, behind `chat.agentHost.mcpSkills.enabled` and a per-server approval |

A skill is its whole folder: `SKILL.md` plus any `scripts/`, `references/` and `assets/`. Copy the folder, not the file.

`chat.agentSkillsLocations` is deprecated. VS Code forwards skills from those locations to a Copilot session, but the CLI and the app do not inherit the setting, and an organization that depended on it worked in one window and not in another. Use native folders. *(setting documented; the failure observed)*

## `SKILL.md` frontmatter

| Field | Rule |
| --- | --- |
| `name` | Required. Lowercase letters, digits and hyphens, at most 64 characters, **equal to the folder name**. No slashes, colons, dots or prefixes. An invalid name makes the skill fail to load without an error. |
| `description` | Required, at most 1024 characters. What it does **and when to use it**. This is what the agent sees when deciding to load it. |
| `user-invocable` | Default `true`: appears as a `/` command. `false` hides it from the menu but still lets the agent load it. |
| `disable-model-invocation` | Default `false`. `true` means manual `/` invocation only. |
| `argument-hint` | Hint shown when invoked as a slash command |
| `context: fork` | Experimental. Runs the skill in a dedicated subagent and returns only its result. Needs `github.copilot.chat.skillTool.enabled`. |

Keep the body under roughly 500 lines and move detail into `references/`, linked with relative paths, one level deep. Resolve references at the relevant revision; when installing an individual skill, inspect any cross-folder dependency and obtain it from the same authoritative revision, not a divergent copied skill.

## Pitfalls seen in practice

- **A skill name with a prefix or a mismatched folder name** did not load, with no message.
- **A description that says only what, not when.** The agent never chose it.
- **Skill paths pointing into a versioned extension folder** broke at the next extension update.
- **Converted prompt files.** Migration turns `*.prompt.md` into skills with `disable-model-invocation: true`, and drops the prompt's agent, model and tools settings. Review each one.

