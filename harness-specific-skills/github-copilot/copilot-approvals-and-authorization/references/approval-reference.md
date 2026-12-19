# Copilot Approvals And Authorization: reference details

Use with [copilot-approvals-and-authorization](../SKILL.md). The core skill defines the operating rules; these sections retain the detailed reference material.

## Four kinds of approval

| Kind | Who decides | What it covers | Is it organization authorization? |
| --- | --- | --- | --- |
| **Tool approval** | The human, per call or saved for matching calls | Letting one tool call run | No |
| **Permission level** (Manual, Assisted, Allow all) | The human or the administrator, per session | When Copilot asks at all | No |
| **MCP consent** (elicitation) | The human, asked by the server | A server's own confirmation for a sensitive tool | No. It is separate and never replaced. |
| **Organization approval** | The owner, by request id | One action on one target | Yes |

**Autopilot** is a mode that keeps the agent working. It is not a permission level and grants nothing.

With **Allow all**, ordinary tool confirmations can be skipped, including for destructive commands. Autopilot itself does not change the selected permission level. Sandbox and administrator rules still apply. The organization's contract (behavioral), its hook (for operations it recognizes, when it runs in time), and the service's own permissions remain separate controls. So the contract says it plainly:

> Tool visibility, existing credentials and automatic runtime approval are never authorization.

And agents do the opposite for ordinary work: they never ask permission merely to use a tool they were granted.


## Token forms

All three name one action and one exact target (`<container-id>/<item-id>`, quoted when it contains a space). A token never covers a parent, a sibling or a shorter name. For a release the token target carries the exact candidate, `<product>/<component>@<version>+<build or commit>`; the request shows operation, target, candidate and environment; the release script reads the candidate from the ledger entry, and the releasing agent compares the candidate it is about to ship with the one in the token and stops on any difference.

| Form | How it arises | Ledger line |
| --- | --- | --- |
| **Literal** | The owner typed `APPROVED:<ACTION>:<target>` on a line of its own | The token |
| **Request-bound** | The root displayed `REQ-n`; the owner replied `APPROVE REQ-n` | `APPROVED:<ACTION>:<target> [request:REQ-n; approved:<UTC>]` |
| **Mandate-bound** | The owner wrote an authorization block for a campaign | `APPROVED:<ACTION>:<target> [mandate:<session>/<section>; bound:<UTC>]` with the sentence quoted |

Dispatched agents accept a tagged token only for an exact target match. They never bind, derive or extend one.


## Settings that affect approvals

| Setting or control | Effect |
| --- | --- |
| Permissions picker in the chat input | Manual, Assisted or Allow all for the session |
| `chat.defaultConfiguration` > `approvals` | The level new sessions start with |
| `chat.tools.terminal.autoApprove` (User settings) | Per-command terminal rules: `true` runs without asking, `false` asks |
| Administrator policy | Can restrict levels and block operations; enforced by the runtime |
| Sandbox | Limits what an approved command can reach |

An organization should not change these for the user. State the supported configuration and let the status output report it.


## Wording for `AGENTS.md`

Tell the human how it works, once:

> Agents never ask permission merely to use a tool. When an operation needs your approval (deletes, security changes, cancellations, deployments, force pushes), the agent first finishes every other authorized task, then ends its turn with one request per operation. Reply `APPROVE REQ-<n>` to authorize exactly that operation, or `REJECT REQ-<n>`. A tool may additionally ask for its own consent; organization approval never replaces it.
