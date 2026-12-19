---
name: copilot-mcp-and-tool-grants
description: Configure MCP servers and tool grants for an organization on the Copilot harness - workspace-root .mcp.json, per-server tool lists, environment references, extension-provided servers and their namespaces, server-side read-only instances, launchers, folder trust, sign-in by the root and consent-gated tools. Use when adding an integration, when a granted tool does not appear, or when moving servers out of .vscode/mcp.json.
---

# Copilot MCP and tool grants

General practice is in [capability-and-tool-design](../../../general-skills/capability-and-tool-design/SKILL.md). This skill covers the Copilot specifics.

## Where servers are configured

Use workspace-root `.mcp.json` with top-level `mcpServers` for organization-managed servers; leave `.vscode/mcp.json` empty or absent and reject organization servers there. The runtime does not directly read the Local format. Personal configuration belongs in `~/.copilot/mcp-config.json` or `$COPILOT_HOME/mcp-config.json`. Workspace-root `.mcp.json` does not support stdio `cwd`; that field is supported only in Copilot user configuration. Use exact tool names, no wildcard. Before authoring server configuration, read [file formats, the configuration example and field-level constraints](references/configuration-and-implementation.md#where-servers-are-configured).

## Two layers of tool restriction

1. **The server's `tools` list in `.mcp.json`** restricts the configured server instance's offered tools.
2. **Each agent's `tools` list** decides which of those the agent holds, as `<server name>/<tool>`.

Use both, verify the resulting effective tool inventory and requalify after changes. Neither list defines a universal execution boundary. For sensitive effects, verify independent resource and service permissions. The automatic migration writes `tools: ["*"]`; replace it.

The grant uses the **server name as the session knows it**. For a server in `.mcp.json` that is its key. For a server contributed by a VS Code extension it is the name the extension registers, which can contain spaces and can change between versions. Detect it on the machine; do not hard-code it. A grant under a former name resolves to nothing. *(observed)*

## Secrets and variables

- Reference environment variables as `${NAME}`, or `${NAME:-default}` for a non-secret default. Not `${env:NAME}`.
- The portable format has no input prompts, no `envFile` and no bridge to the editor's secret storage. Password inputs do not migrate.
- Provide variables in the environment of the host that runs the harness. An already-running Agent Host does not pick up a variable set later in a terminal; restart it.
- Never write a credential into `.mcp.json` or `mcp-config.json`. A personal configuration file is not a secret store.
- Prefer OAuth or the user's existing CLI sign-in where the server supports it.

## Extension-provided servers

An installed extension is not proof of callable tools. Detect its registered namespace, grant exact names and distinguish installation from availability. These servers require an editor window and are available in editor chat only. When adding a restricted second instance, use [extension-provided server setup](references/configuration-and-implementation.md#extension-provided-servers) for launcher discovery and missing-dependency behavior.

## Server-side limits beat grants

Use actual service permissions, read-only instances and project-bound launchers when exact grants cannot constrain the target or effect. State what grants do not restrict. When designing that restriction, consult [the mechanism table](references/configuration-and-implementation.md#server-side-limits-beat-grants).

## Trust

The Copilot runtime keeps permanently trusted folders in the `trustedFolders` array of `config.json` in the Copilot home (`~/.copilot/`, or `COPILOT_HOME`). Trusting a folder trusts everything below it. *(documented)* It loaded workspace `.mcp.json` only for a folder in that list. Editor workspace trust did not set it, and the CLI's interactive prompt did not appear while an editor window held the folder. *(observed)*

- Trust **exactly the workspace root**. A trusted parent folder trusts everything below it, including new worktrees. A helper should refuse a drive root, a profile or system folder, and the Copilot home or any folder that contains it.
- Granting trust is an **owner action from an interactive terminal**, confirmed by typing. A helper script adds exactly the root to `trustedFolders` as one in-place entry. It keeps comments and every other setting, refuses a malformed file, guards against concurrent writers, keeps a backup beside the file and reads it back. It refuses redirected input and any process started by an agent. Do not grant through an undocumented runtime interface.
- `config.json` is managed by the running runtime, which can overwrite a concurrent change. The owner closes every VS Code window and Copilot CLI session first, grants, then reopens the workspace and starts a new session. The helper refuses while a runtime is running. *(observed)*
- Agents may run the helper in check mode only. Deny, in governance, agent writes to the runtime's user configuration and any command that sets an allow-all or trust option.
- Test the helper against isolated, synthetic Copilot homes (`COPILOT_HOME` pointed at a disposable folder), never against the real configuration.
- The session status reports whether the folder is trusted and whether each managed server is applied.

## Sign-in and connections

Dispatched agents could not answer a sign-in in the historical qualified configuration; verify the current version and supported consent flow. For that setup:

1. The **root** opens the connection in the main chat, before dispatching, where a prompt can be answered.
2. It puts the connection name in every work order: `context: mcp connection: <name>`, or `mcp connection: none - reason: <error> - use the documented fallback`.
3. Dispatched agents pass that name on every call. Keep connection lifecycle with its assigned owner; separate connections may operate concurrently if target identity, session lifetime and isolation are actually qualified.
4. The root closes by name at the end and confirms nothing is left open.

Do not probe servers at startup. Make one cheap read on first use. An empty connection list on a fresh session is normal.

## Consent-gated tools

Some servers ask for confirmation through MCP elicitation before a write or a sensitive read. In an Autopilot root and in dispatched agents, such calls were cancelled automatically within a second, with no prompt shown. *(observed)*

- A cancelled consent is **not** an unavailable transport, and it is **never** authorization. The agent does not retry and does not switch to a CLI or REST route by itself. It returns `NEEDS APPROVAL` (write, destructive or secret-flagged) or `NEEDS INPUT`, tagged `transport: mcp-elicitation-cancelled`.
- The organization's token and the server's consent are different things. The token authorizes the organization's action on one target. It does not supply the server's consent, a permission on the service or an authorization of the runtime.
- The root may use a documented fallback for that exact action and target only when **all** the conditions in the table below hold. If any is unmet or unclear, the cancellation is a refusal and the operation stays blocked: the root reports it and asks the owner to run the step interactively, where the prompt can be answered.
- Agents never start or request a server with elicitation disabled.

| Condition for a fallback | Meaning |
| --- | --- |
| Supported | The fallback is a documented route of the provider (its CLI or API), listed on the role's tool ladder |
| Independently permitted | The identity is allowed to do this through that route, and the route's own confirmations and policies are met. Nothing is disabled to make it pass. |
| Equivalent scope | Same action, same target, no wider effect than the call that was cancelled |
| Organization authority | The root holds the owner's token for it, or it is an ordinary read named in the work order |
| Not a bypass | The cancelled prompt was not answered "no" by a person, and the consent is not one the provider makes mandatory for that action |
| Evidence on record | Automatic cancellation with no prompt is recorded for this client, version and mode |

## Managing the file

Manage only catalog-owned keys in `.mcp.json`: stage, back up, lock, reject malformed or changed files, atomically replace, preserve everything else byte for byte including comments, and validate exact entries and tool lists. Offer optional remote servers only after an explicit yes; never sign in from setup. Pin versions and open a fresh session after configuration changes. If implementing or changing the updater, read [the full file-management procedure](references/configuration-and-implementation.md#managing-the-file).

## Checks

1. **Chat: Open Customizations** > **MCP Servers** shows each server from `.mcp.json`.
2. A read-only role calls a read tool on the read-only instance, and a write tool is absent from its tool list.
3. A grant with a misspelled tool is caught by the validator, and in a session the agent simply lacks it.
4. A dispatched agent reuses the root's connection by name.
5. In an untrusted folder, the status reports the servers as not loaded.
6. Decline a consent prompt as the root. The agent stops and reports; it does not route around it.
7. Trigger a consent-gated tool from a dispatched agent. Record whether a prompt appeared. Confirm the agent returned `NEEDS APPROVAL` or `NEEDS INPUT` with the transport tag and did not try another route.

## Sources

- [MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration): native files, portable format, environment references, forwarding.
- [Migrate customizations to the Copilot harness](https://code.visualstudio.com/docs/agent-customization/migrate-customizations): what migrates, input prompts, sandbox differences.
- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): tool references and `<server name>/*`.
- [Configuring GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/configure-copilot-cli): trusted directories in `trustedFolders` of `config.json`, `COPILOT_HOME`.
- [Model Context Protocol](https://modelcontextprotocol.io/)
