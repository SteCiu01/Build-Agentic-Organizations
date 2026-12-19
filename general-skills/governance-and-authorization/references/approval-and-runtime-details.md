# Governance And Authorization: reference material

## On-demand approval, step by step

1. **Stop.** The agent that hits a gated action changes nothing and returns `NEEDS APPROVAL` with the action, exact target, environment, integration, impact and the proposed token.
2. **Record.** The root gives the request an id (`REQ-001`) and notes what depends on it.
3. **Continue.** Every independent operation whose authority already exists goes ahead. Operations that depend on the pending one are held.
4. **Ask once.** When no authorized work remains, the root ends its turn with one consolidated request, one block per pending operation:

   ```
   Request: REQ-001
   Action: DELETE | Target: <exact id> | Environment: TEST | Integration: <tool>
   Impact: removes the item and its schedule | Status: NOT EXECUTED
   Reply APPROVE REQ-001 to authorize this operation only (REJECT REQ-001 to drop it).
   ```

5. **Bind.** Only the named ids are approved. Record the owner's reply, request and session id, action, exact target, environment, candidate where applicable, time and expiry. `APPROVED` means eligible to run, not already executed. Sending a work order does not consume it.
6. **Claim at execution.** Immediately before the effect, the executor checks the binding, expiry and independent service permissions. The trusted executor must atomically change `APPROVED` to `CLAIMED` for one operation id. Revocation competes for the same transition: if `REVOKED` wins, no call is made; if the claim wins, a later revocation cannot promise cancellation. A second worker cannot use the same approval. An editable task-folder ledger alone cannot enforce that rule.
7. **Reconcile.** Read back the service's operation and target. Record `CONFIRMED SUCCESS`, `CONFIRMED FAILURE` or `OUTCOME UNKNOWN` against the claim; `NOT STARTED` requires independent evidence. Keep communication status separate. Confirmed failure does not establish zero partial effects. A lost response never reopens the token. If state is unknown, hold dependent work and investigate the existing operation; fresh approval is not proof that the old effect did not happen. Close the record with evidence, not merely a successful dispatch. Release dependent work only on verified success.

The root never waits, polls or loops for an answer. It ends the turn.

**Advance mandates.** For a long unattended run, the human can authorize a campaign up front, in their own words: each action named, the container identified exactly, and a rule for targets (for example, only items this run creates). The root binds tokens from it one at a time. A mandate never covers production, security or permission changes, hard deletion, release, or anything that existed before the run, and a later refusal revokes it.

## Runtime checks: design notes

When the harness supports hooks or similar interception points:

- **Modes.** Ship `observe` (log only), `warn` and `enforce`. Roll out in observe, read the log, then enforce.
- **Identity.** Check that the active root is a legitimate entry-point role, and decide what an unselected or deselected session may do (often: read-only tools).
- **Recognized operations only.** A check may recognize some operations and miss others. Qualify the exact observation and effect surface and document the limits without implying a verified bypass where none was tested. Never treat coverage of recognized operations as a comprehensive security boundary.
- **Failure behavior.** Find out what happens on a timeout, an error and malformed output. Some runtimes fail open. Do not assume.
- **A recovery path.** The owner can switch the check to observe or remove it from a terminal. A maintenance window is explicit, logged and expires.
- **Not a boundary.** Anyone who can write the ledger or the session log can forge them. If you need a real boundary, use permissions on the service and the file system.

## Prefer a script to a paragraph

The clearest trend across organizations that matured: prose rules were progressively replaced by deterministic gates with exit codes. A deployment script that refuses a mismatched environment, deletes a stale package before packing and verifies the result afterwards protects more than three paragraphs in every agent. Give each refusal its own exit code so the agent can report the cause.

