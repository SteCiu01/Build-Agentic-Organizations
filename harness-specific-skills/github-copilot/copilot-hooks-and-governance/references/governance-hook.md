# Governance hook: policy shape and skeleton

An illustrative starting point for the hook described in the skill. It is a sketch to adapt and test, not a finished control. Field names are suggestions.

## Policy file

`.github/agent-org/policy/session-contract.json`

```json
{
  "mode": "enforce",
  "modes": {
    "observe": "log decisions only; never block",
    "warn": "visible warning on prompts; tool-time warnings are log-only",
    "enforce": "block prompts and deny tools on failed checks"
  },
  "legitimateRoots": "every user-invocable agent of organization.json, resolved at run time",
  "defaultAgentRoot": "block",
  "deselectedRoot": "block",
  "restrictedModeAllowedTools": ["view", "read", "grep", "glob", "ask_user"],
  "sessionOrchestrationTools": ["create_session", "create_chat", "send_message"],
  "protectedPaths": [
    ".github/agents/", ".github/agent-org/", ".github/hooks/", ".github/instructions/", ".github/skills/",
    ".github/copilot-instructions.md", "AGENTS.md", ".mcp.json", ".vscode/mcp.json", ".github/copilot/", ".claude/"
  ],
  "protectedPathWriters": "agents of the maintenance team",
  "decisionBudgetMs": 4000,
  "authorizationGate": {
    "ledgerFile": "authorization-ledger.md",
    "shell": [
      { "label": "git force push", "action": "FORCE-PUSH", "pattern": "<regex>", "idGroup": "id" },
      { "label": "git branch delete", "action": "DELETE", "pattern": "<regex>", "idGroup": "id", "targetMode": "each" },
      { "label": "HTTP DELETE to the service API", "action": "DELETE", "pattern": "<regex>", "idGroup": "id", "targetMode": "rest" }
    ]
  },
  "runtimeQualification": { "qualifiedRuntimes": ["<runtime version>"] },
  "limitations": [
    "Defense in depth, not a security boundary: a timeout fails open.",
    "The session event log format is undocumented; re-verify after runtime updates.",
    "Shell inspection recognizes listed patterns only; scripts, variables and other interpreters are not seen."
  ]
}
```

MCP tools that need a token are marked in the capability catalog (`token`, `targetKeys`), so the hook can build the canonical target from the call's arguments.

## Script skeleton

One script, three events. It reads the event from stdin, decides within a budget, logs metadata and writes exactly one JSON object.

```js
// .github/agent-org/runtime/governance-hook.cjs   usage: node governance-hook.cjs <event>
const fs = require('node:fs');
const path = require('node:path');

const eventName = process.argv[2] || 'unknown';
const root = path.resolve(__dirname, '..', '..', '..');
const policy = JSON.parse(fs.readFileSync(path.join(root, '.github/agent-org/policy/session-contract.json'), 'utf8'));
const started = Date.now();
const entry = { t: new Date().toISOString(), event: eventName };

function emit(output) {
  entry.ms = Date.now() - started;
  entry.mode = policy.mode;
  try { fs.appendFileSync(path.join(root, '.github/agent-docs/local/governance.jsonl'), JSON.stringify(entry) + '\n'); } catch {}
  process.stdout.write(JSON.stringify(output));   // exactly one JSON object on stdout
  process.exit(0);
}
const allow = (why) => { entry.decision = why; emit({}); };   // {} = no decision, normal permissions apply

function problem(reason, kind) {                               // kind: 'prompt' | 'tool'
  entry.reason = reason;
  if (policy.mode === 'observe') { entry.decision = `observe-${kind}`; emit({}); }
  if (policy.mode === 'warn') {
    entry.decision = `warn-${kind}`;
    emit(kind === 'prompt' ? { additionalContext: `GOVERNANCE WARNING: ${reason}. Stop and report this before any change.` } : {});
  }
  entry.decision = kind === 'prompt' ? 'block' : 'deny';
  emit(kind === 'prompt'
    ? { decision: 'block', reason: `WORKSPACE GOVERNANCE: ${reason}` }
    : { permissionDecision: 'deny', permissionDecisionReason: `WORKSPACE GOVERNANCE: ${reason}` });
}

let event;
try { event = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { problem('unreadable hook event', eventName === 'preToolUse' ? 'tool' : 'prompt'); }

const caller = resolveCaller(event);          // { root, isLegitimateRoot, agentName, class, team }  - see note 1
entry.root = caller.root; entry.agent = caller.agentName;

if (eventName === 'sessionStart') allow('session-start');

if (eventName === 'userPromptSubmitted') {
  if (!caller.isLegitimateRoot) problem(`active root '${caller.root}' is not an organization entry point`, 'prompt');
  allow('prompt');
}

if (eventName === 'preToolUse') {
  const tool = event.toolName;
  const args = event.toolArgs || {};
  entry.tool = tool;

  if (!caller.isLegitimateRoot && !policy.restrictedModeAllowedTools.includes(tool)) problem(`tool '${tool}' in a session without a legitimate root`, 'tool');
  if (policy.sessionOrchestrationTools.includes(tool)) problem(`session orchestration tool '${tool}'`, 'tool');

  const target = fileTarget(tool, args, root);                 // resolved against the workspace - see note 2
  if (target && isProtected(target, policy.protectedPaths) && caller.team !== 'maintenance') problem(`write to protected path ${target}`, 'tool');

  if (caller.class === 'lead') { const why = leadWriteGuard(tool, args, root); if (why) problem(why, 'tool'); }

  const gated = recognizeGatedOperation(tool, args, policy);   // [{ action, target }]  - see note 3
  for (const op of gated) {
    if (!ledgerHoldsVerifiedToken(op, caller, root)) problem(`needs APPROVED:${op.action}:${op.target}; return NEEDS APPROVAL`, 'tool');
  }
  allow('tool');
}
allow('unhandled-event');
```

Notes on the functions left out:

1. **`resolveCaller`** needs to know which custom agent is the root and, inside a subagent, which agent is calling. Hook inputs inside a subagent carry `agentId`, `agentType` and `parentAgentId`. The selected root was read from the session's event log (`~/.copilot/session-state/<sessionId>/events.jsonl`), which is undocumented: isolate that code, record the runtime version it was written for, and fail to "not legitimate" when the log cannot be read.
2. **`fileTarget`** must resolve relative paths against the workspace and treat ambiguous forms (device prefixes, short names, alternate streams) as denials. File tools observed: `create`, `edit`, `apply_patch`, with the target in `path` or inside the patch text.
3. **`recognizeGatedOperation`** matches only what the policy lists: catalog-marked MCP tools and shell patterns. Unwrap one level of `cmd /c` or `powershell -Command`. Everything else stays under the behavioral contract, and the limitations list says so.

## Registration

`.github/hooks/governance.json`, written by an installer with absolute paths for the machine:

```json
{
  "version": 1,
  "hooks": {
    "sessionStart":        [{ "type": "command", "command": "node \"<abs>/.github/agent-org/runtime/governance-hook.cjs\" sessionStart", "timeoutSec": 15 }],
    "userPromptSubmitted": [{ "type": "command", "command": "node \"<abs>/.github/agent-org/runtime/governance-hook.cjs\" userPromptSubmitted", "timeoutSec": 10 }],
    "preToolUse":          [{ "type": "command", "command": "node \"<abs>/.github/agent-org/runtime/governance-hook.cjs\" preToolUse", "timeoutSec": 10 }]
  }
}
```

Exclude the registration file from version control if it holds machine paths, and remember that a worktree session will then not have it.

## Test matrix

| Case | observe | warn | enforce |
| --- | --- | --- | --- |
| Legitimate root, ordinary tool | allow | allow | allow |
| No custom agent, no engineering window | log | warning on prompt | prompt blocked, tools read-only |
| Deselected custom agent | log | warning on prompt | prompt blocked, tools read-only |
| Operational agent edits `.github/agents/` | log | log | denied |
| Maintenance agent edits `.github/agents/` | allow | allow | allow |
| Lead writes a product file | log | log | denied |
| Gated delete, no token | log | log | denied, token named |
| Gated delete, verified token for that target | allow | allow | allow |
| Gated delete, token for another target | log | log | denied |
| Malformed event | log | log | denied |
| Script exceeds the timeout | call proceeds (runtime behavior) | same | same |
