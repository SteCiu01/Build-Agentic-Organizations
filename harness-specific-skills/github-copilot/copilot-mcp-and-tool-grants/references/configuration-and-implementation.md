# Copilot MCP and tool grants: detailed references

## Where servers are configured

| File | Scope | Format |
| --- | --- | --- |
| `.mcp.json` at the workspace root | Shared with the team | Top-level `mcpServers` |
| `~/.copilot/mcp-config.json` (or `$COPILOT_HOME/mcp-config.json`) | Personal | Top-level `mcpServers` |
| A plugin | Travels with the plugin | Plugin format |
| `.vscode/mcp.json`, profile `mcp.json` | **Local format**, top-level `servers` | Forwarded by the editor when eligible; the runtime does not read them |

For an organization, use workspace-root `.mcp.json` and nothing else. Leave `.vscode/mcp.json` empty or absent, and have the validator fail if an organization server appears there.

```json
{
  "mcpServers": {
    "docs": {
      "type": "http",
      "url": "https://docs.example.com/mcp",
      "tools": ["search_docs", "fetch_doc"]
    },
    "issues-readonly": {
      "type": "stdio",
      "command": "node",
      "args": ["<workspace>/.github/agent-org/runtime/server-launcher.mjs", "--", "start", "--read-only"],
      "env": { "ISSUES_TOKEN": "${ISSUES_TOKEN}" },
      "tools": ["list_issues", "get_issue"]
    }
  }
}
```

| Field | Notes |
| --- | --- |
| `type` | `stdio`, `http`, or legacy `sse` |
| `command`, `args`, `env` | stdio. Install the runtime where the harness runs. |
| `cwd` | stdio, **Copilot user configuration only**. Workspace-root `.mcp.json` does not support it. |
| `url`, `headers` | http |
| `tools` | The tools made available. `["*"]` is all of them. **List exact names.** |
| `oauthClientId` | A flat field, for a pre-registered OAuth client |

The example uses `<workspace>` as a placeholder, not a configuration variable. Resolve the launcher path during setup on the target machine. If the server needs files relative to the project, let the launcher resolve them from its own location rather than relying on the session's working directory.

## Extension-provided servers

Extensions can contribute MCP servers and tools. They need the extension installed and an editor window running, and they are available in editor chat only.

- "Extension installed" is not "tools callable". Keep those as separate lines in the tool inventory.
- Grant their tools by exact name under the detected namespace.
- If you need a **restricted second instance** of an extension's server (for example, read-only), start it yourself from `.mcp.json` through a small launcher script that resolves the extension's current install folder at run time. A versioned path in configuration breaks at the next update. The launcher should refuse, with a reason on standard error, when the extension or binary is missing.

## Server-side limits beat grants

Exact grants choose tools. They cannot express "only this project" or "only this item type" when a tool is generic.

| Need | Mechanism |
| --- | --- |
| Reviewers and planners must not write | A second server instance started with the server's read-only flag, granted to read-only roles |
| A server bound to one project | A launcher that takes the project path and an expected identifier, and refuses a mismatch |
| Writes limited to one environment | The credential's permissions on the service |

State plainly in your documentation what the grants do not restrict.

## Managing the file

Treat `.mcp.json` as generated for the organization's servers:

- A catalog lists each managed server with its exact tools.
- An updater script stages the entries, applies them between sessions, keeps a backup, and records which keys it manages so user-added servers are left alone. It edits its own entries in place and leaves everything else byte for byte, comments included. It refuses a malformed file, takes a lock, rejects the write if the file changed since it was read, and replaces the file atomically, so neither a reserialization nor a concurrent writer loses content that is not its own.
- The validator compares the applied entries with the catalog: type, address, exact tool list, no wildcard.
- Offer optional remote servers on an explicit yes. Never sign in to them from setup.
- Avoid commands that download the latest version at each start. Pin versions.

MCP configuration is read at session start. Open a new session after changing it.

