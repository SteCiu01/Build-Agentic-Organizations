---
name: copilot-model-selection
description: Control which model each agent runs on in the Copilot harness - the model, model-policy and reasoning-effort fields, why entry-point roles carry no model, setting the model on the dispatch call, fallback and cost-guard behavior, and verifying the effective model from the session event log. Use when assigning models to Copilot agents, when a dispatched agent runs on an unexpected model, or when you need evidence of which model did the work.
---

# Copilot model selection

General practice is in [dynamic-model-routing](../../../general-skills/dynamic-model-routing/SKILL.md). This skill covers what the Copilot harness does with model settings.

## The fields

| Field | Effect |
| --- | --- |
| `model` | A model id, or an ordered list. Selecting the agent applies the first available one. Omitted: the currently selected model is used. |
| `model-policy` | `preferred` (default): the human may pick another model. `required`: only models from the list; if none is available, sending is blocked. VS Code enforces this for the agent selected in chat. It is not forwarded to the runtime and is not a runtime-wide restriction. |
| `reasoning-effort` | Initial effort for the selected model, where the model supports it |

Use the model identifiers the editor's completions insert with the Copilot harness selected. They are runtime model ids, and they differ from the Local harness's display-name format.

## Two rules for frontmatter

**1. Entry-point roles carry no `model`.** For a role the human selects, the model is the human's choice for that conversation. A `model` field would override it every time the agent is selected. Lint for it.

**2. Dispatched-only roles carry the model list of their default class.** That gives a sensible default when a dispatch does not name a model. The ids come from the model policy file, never typed into an agent source.

## Set the model on the dispatch

The reliable control is the dispatch itself. The `task` call accepts a model, and where supported a reasoning effort. *(observed)*

The rule for every coordinator and lead:

1. Decide the class from the work.
2. Set the model explicitly to the first model of that class that appears **in the model list of your own dispatch tool**. That list is the catalog actually available to the account.
3. Do this for routine dispatches too when you run on a premium model. Omit the override only when the class is routine and you yourself run on a routine-class model.
4. Set reasoning effort only where the class defines one.
5. Put `model class:` in the work order and record intended class, requested model and verification result in the ledger.

If the required model is unavailable, choose an equivalent model or a stronger class **only inside the owner's authorized model, provider and spending policy**. Availability in a picker is not spending approval. If there is no permitted option, return `BLOCKED` with the missing capability or budget decision; continue independent work. Do not silently downgrade a non-routine task or switch to an unapproved provider.

## What the runtime did with model requests

Runtime 1.0.x observations: a dispatch override took precedence; unavailable frontmatter models silently fell back; frontmatter above roughly three times the session cost multiplier was ignored on plans without token billing; Auto did not upgrade itself; requested effort was visible but effective effort was not. These are not permanent specifications. Re-verify after runtime or catalog changes; see [the observed model-resolution cases](references/runtime-observations-and-verification.md#what-the-runtime-did-with-model-requests) when diagnosing a mismatch.

## Verifying the effective model

Use the root's own session event log and a read-only verifier, matching exactly one dispatch after a UTC timestamp recorded immediately before it. Zero matches or more than one cannot establish the expected model; do not borrow another session's evidence. Only the root runs verification; leads report intended class and requested model per dispatch. Verify the actual effective class and record runtime version/date, not just the frontmatter or requested effort. Routine dispatches need no per-call check.

A no-write planning dispatch verifies that dispatch only. For a high-risk write that requires a model class, require enforceable runtime binding or independently confirm the actual writer before enabling the write. Otherwise hold and escalate; post-write logs are audit evidence, not prevention. Missing log means no evidence. When implementing the verifier or locating evidence for a dispatch, read [event fields, verification modes and practical details](references/runtime-observations-and-verification.md#verifying-the-effective-model).

## Cost visibility

- `chat.subagents.showCreditUsage` shows AI credit use in subagent indicators.
- Subagents make their own model requests. A smaller main context does not mean lower total use.
- The session log's usage records give per-session totals for comparing routes.

## Pitfalls seen in practice

Do not mistake `model-policy: required` or frontmatter for runtime proof, inherit a premium root's model unintentionally, or hard-code model ids into role files. For model-resolution failures and observed causes, see [pitfalls](references/runtime-observations-and-verification.md#pitfalls-seen-in-practice).

## Checks

1. Dispatch one harmless task per required class within the approved budget. Compare each requested class with the effective model for that dispatch. Pass on a permitted match, not on three different model names.
2. Put an unavailable model in a dispatched role's frontmatter and dispatch without an override. Observe what ran.
3. From a premium root, dispatch a routine task. The effective model is the routine one.
4. Run the verifier with a wrong class. It fails.
5. Run two matching dispatches after the same timestamp. The verifier reports ambiguity.
6. In a model-policy fixture, make the only suitable fallback exceed the allowed budget. The route holds without making a paid request.

## Sources

- [Custom agent file reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference): `model`, `model-policy`, `reasoning-effort`, fields not forwarded.
- [Use subagents in VS Code](https://code.visualstudio.com/docs/agents/run/subagents): model preference for a helper, credit usage display.
- [Understand agent harnesses](https://code.visualstudio.com/docs/agents/concepts/agent-harnesses): model access and harness are separate choices.
