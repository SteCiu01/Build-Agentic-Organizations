# Governance hook: policy shape and skeleton

An illustrative starting point for the hook described in the skill. It shows the shape of the policy and the control flow of the script. It is **not a working control**:

- **The script does not run as printed.** Six functions are left for you to write (listed under [What you must supply](#what-you-must-supply)). Until they exist the script throws, exits non-zero, and the runtime then denies every tool call.
- **Declaring a rule in the policy file enforces nothing.** A rule holds only where code reads it. The table under [What the skeleton reads](#what-the-skeleton-reads) says which fields the skeleton uses.
- **Even complete, a hook is defense in depth.** A timeout lets the call through, and the hook sees only what it recognizes.

The control flow was exercised offline with synthetic events and trivial stand-ins for the six functions. Nothing here was taken from, or tested as, a complete installation. Field names are suggestions.

## Policy file

`.github/agent-org/policy/session-contract.json`

```json
{
  "mode": "enforce",
  "modes": {
    "observe": "log decisions only; never block",
    "warn": "visible warning on prompts; tool-time warnings are log-only",
    "enforce": "deny tools on failed checks; block prompts where the runtime honors it"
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
  "protectedPathWriterTeam": "maintenance",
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

### What the skeleton reads

| Policy field | Read by the skeleton below | Enforced only when |
| --- | --- | --- |
| `mode` | Yes | - |
| `defaultAgentRoot`, `deselectedRoot` | Yes, on the prompt event | `resolveCaller` reports the root state correctly |
| `restrictedModeAllowedTools`, `sessionOrchestrationTools` | Yes | The tool names match your runtime's names |
| `protectedPaths`, `protectedPathWriterTeam` | Yes | `fileTarget` and `isProtected` are written. File tools only: a shell write to a protected path is not seen. |
| `decisionBudgetMs` | Yes, before the authorization gate | - |
| `authorizationGate` | Passed to `recognizeGatedOperation` | That function and `ledgerHoldsVerifiedToken` are written |
| `legitimateRoots` | No. A description for the reader. | `resolveCaller` implements it |
| `runtimeQualification` | **No** | You add the version check and the `RECERTIFY` notice |
| `modes`, `limitations` | No. Documentation kept beside the rules. | - |

The skill also describes a route guard, an engineering window, a guard on the runtime's user configuration and a deny rule for the installer script. None of them is in this skeleton.

## Script skeleton

One script, three events. It reads the event from stdin, decides, logs metadata and writes exactly one JSON object. It is written for the **camelCase** event names. Payload and output shapes are those of the runtime version named in the policy; check them against the [hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference) for yours.

```js
// .github/agent-org/runtime/governance-hook.cjs   usage: node governance-hook.cjs <event>
// ILLUSTRATIVE SKELETON. Not runnable until the six functions marked "supply" exist.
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
    ? { decision: 'block', reason: `WORKSPACE GOVERNANCE: ${reason}` }                                  // see note 4
    : { permissionDecision: 'deny', permissionDecisionReason: `WORKSPACE GOVERNANCE: ${reason}` });
}
const kindOf = eventName === 'preToolUse' ? 'tool' : 'prompt';

let event;
try { event = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { problem('unreadable hook event', kindOf); }

// supply: { rootState: 'legitimate' | 'deselected' | 'none' | 'unknown', root, agentName, class, team }   - note 1
const caller = resolveCaller(event, policy, root);
entry.root = caller.root; entry.agent = caller.agentName;
const governed = caller.rootState === 'legitimate';

if (eventName === 'sessionStart') allow('session-start');

if (eventName === 'userPromptSubmitted') {
  if (caller.rootState === 'unknown') allow('prompt-identity-deferred');   // enforced at the first tool call instead
  if (!governed) {
    const rule = caller.rootState === 'none' ? policy.defaultAgentRoot : policy.deselectedRoot;
    if (rule === 'block') problem(`active root '${caller.root}' is not an organization entry point`, 'prompt');
  }
  allow('prompt');
}

if (eventName === 'preToolUse') {
  const tool = event.toolName;
  let args = event.toolArgs || {};                              // an object or a JSON string, depending on the version
  if (typeof args === 'string') { try { args = JSON.parse(args); } catch { problem('unreadable tool arguments', 'tool'); } }
  entry.tool = tool;

  if (!governed && !policy.restrictedModeAllowedTools.includes(tool)) problem(`tool '${tool}' in a session without a legitimate root`, 'tool');
  if (policy.sessionOrchestrationTools.includes(tool)) problem(`session orchestration tool '${tool}'`, 'tool');

  const target = fileTarget(tool, args, root);                 // supply - note 2
  if (target && isProtected(target, policy.protectedPaths)     // supply - note 2
      && caller.team !== policy.protectedPathWriterTeam) problem(`write to protected path ${target}`, 'tool');

  if (caller.class === 'lead') { const why = leadWriteGuard(tool, args, root); if (why) problem(why, 'tool'); }   // supply - note 3

  const gated = recognizeGatedOperation(tool, args, policy);   // supply: [{ action, target }]  - note 3
  if (gated.length && Date.now() - started > policy.decisionBudgetMs) problem('decision budget exceeded before the authorization check', 'tool');
  for (const op of gated) {
    if (!ledgerHoldsVerifiedToken(op, caller, root))           // supply - note 5
      problem(`needs APPROVED:${op.action}:${op.target}; return NEEDS APPROVAL`, 'tool');
  }
  allow('tool');
}
allow('unhandled-event');
```

## What you must supply

| Function | Must do | Until it does |
| --- | --- | --- |
| `resolveCaller` | Say whether the session's root is a legitimate entry point, deselected or never selected, and which agent is calling | No identity check exists |
| `fileTarget` | Return the absolute path a file tool is about to write, or nothing | Protected paths are not protected |
| `isProtected` | Compare that path with `protectedPaths`, safely | Same |
| `leadWriteGuard` | Refuse a lead's writes outside an open task folder | Leads are limited by instruction only |
| `recognizeGatedOperation` | Recognize token-requiring calls and build their canonical target | Nothing is gated |
| `ledgerHoldsVerifiedToken` | Find a matching open token and verify its provenance | No approval is checked |

A stand-in that returns "nothing found" makes the script run and protects nothing. Use stand-ins only to test the control flow.

Notes:

1. **`resolveCaller`** needs to know which custom agent is the root and, inside a subagent, which agent is calling. Hook inputs inside a subagent carry `agentId`, `agentType` and `parentAgentId` *(documented)*. The selected root was read from the session's event log (`~/.copilot/session-state/<sessionId>/events.jsonl`), which is **undocumented**: isolate that code and record the runtime version it was written for. Return `unknown` when the log cannot be read, which is normal for the first prompt of a session, before the log exists. `unknown` is never blocked on the prompt and is treated as not legitimate at tool time, so identity is enforced at the first tool call.
2. **`fileTarget`** must resolve relative paths against the workspace and treat ambiguous forms (device prefixes, short names, alternate streams) as denials. File tools observed: `create`, `edit`, `apply_patch`, with the target in `path` or inside the patch text. Tool names and argument shapes are version-specific. This guard sees file tools only.
3. **`leadWriteGuard`** and **`recognizeGatedOperation`** match only what the policy lists: catalog-marked MCP tools and shell patterns. Unwrap one level of `cmd /c` or `powershell -Command`. A command built at run time, held in a variable, run from a script file or passed through another interpreter is not seen. Everything unrecognized stays under the behavioral contract, and the limitations list says so.
4. **Blocking a prompt.** `{ "decision": "block" }` on `userPromptSubmitted`, and `additionalContext` on the same event, were *observed* to take effect in editor chat on runtime 1.0.x. The GitHub reference does not promise either: it says the output of a config-file `userPromptSubmitted` command hook is dropped. Do not build enforcement on the prompt event. `preToolUse` denial is the documented control, and the skeleton repeats the identity check there.
5. **`ledgerHoldsVerifiedToken`** reads a plain ledger file and the undocumented session log. It catches mistakes and wishful binding. Anyone who can write those files can forge them.
6. **The budget.** The check before the authorization gate turns a slow decision into a denial inside the script. It does not help if the process itself hangs: the runtime's timeout then lets the call through.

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

The behavior a **completed** hook should show. It is a specification to test against, not a record of results, and the skeleton alone satisfies only the rows marked "skeleton".

| Case | observe | warn | enforce | Needs |
| --- | --- | --- | --- | --- |
| Legitimate root, ordinary tool | allow | allow | allow | `resolveCaller` |
| No custom agent selected | log | warning on prompt | read-only tools only; prompt blocked where the runtime honors it | `resolveCaller` |
| Deselected custom agent | log | warning on prompt | read-only tools only; prompt blocked where the runtime honors it | `resolveCaller` |
| Root not yet known (first prompt, unreadable log) | allow | allow | prompt allowed; read-only tools only until the root is known | `resolveCaller` |
| Session orchestration tool | log | log | denied | skeleton |
| Operational agent edits `.github/agents/` with a file tool | log | log | denied | `fileTarget`, `isProtected` |
| Maintenance agent edits `.github/agents/` | allow | allow | allow | same |
| Any agent writes `.github/agents/` through the shell | not seen | not seen | **not seen** | Out of reach of this hook. Behavioral rule, file permissions. |
| Lead writes a product file with a file tool | log | log | denied | `leadWriteGuard` |
| Gated delete, no token | log | log | denied, token named | `recognizeGatedOperation`, `ledgerHoldsVerifiedToken` |
| Gated delete, verified token for that target | allow | allow | allow | same |
| Gated delete, token for another target | log | log | denied | same |
| Delete built in a variable or run from a script file | not seen | not seen | **not seen** | Out of reach of this hook |
| Malformed event | log | log | denied | skeleton |
| Tool arguments that do not parse | log | log | denied | skeleton |
| Script throws | call denied (runtime behavior, every mode) | same | same | - |
| Script exceeds the timeout | call proceeds (runtime behavior, every mode) | same | same | - |

To reproduce the "skeleton" rows without a session: save the script in a scratch folder with the policy file at the path it expects, add stand-ins for the six functions, and feed it synthetic events from files. Quoting JSON on a command line differs between shells, and a mangled event would take the malformed-event path and pass for the wrong reason.

```
node governance-hook.cjs preToolUse < fixtures/send-message.json     # {"toolName":"send_message","toolArgs":{}}
node governance-hook.cjs preToolUse < fixtures/not-json.txt
```

Expect one JSON object on stdout each time, a `deny` in `enforce` and `{}` in `observe`, and check the `reason` in the log line, not only the decision. Then replace the stand-ins one at a time, each with its own positive and negative fixture, before registering the hook anywhere.
