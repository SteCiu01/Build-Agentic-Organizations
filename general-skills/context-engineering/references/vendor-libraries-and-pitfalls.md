# Context Engineering: reference material

## Long tasks and state

A conversation is poor storage. Keep durable state where a fresh context can find it:

| State | Where |
| --- | --- |
| What was asked, routed, changed, approved | The coordinator's ledger, restated in its replies |
| Working files and evidence | A task folder named in every work order |
| Approvals | A ledger file in the task folder |
| Environment facts (tool paths, versions, what is installed) | One machine-local inventory file, refreshed at session start |
| Cross-session facts about the work | A plan or record file owned by a named role |

When a context is about to be compacted or a session resumed, the agent should be able to rebuild its position from these, not from memory. Stamp generated status with the time it was produced, and treat a stale block as stale.

## Revision and freshness

Record the source identity (path and revision or content hash), relevant dependencies, session/configuration identity and observation time alongside facts that drive a decision. A path or previously returned text alone is not proof of freshness.

| Trigger | Action |
| --- | --- |
| File content or candidate changes | Verify identity and reload the affected sections. |
| Dependency or contract changes | Re-evaluate the facts that depend on it, even when the file itself is unchanged. |
| Session, model, tools or effective grants change | Refresh facts that depend on that session. |
| New evidence contradicts an earlier fact | Reconcile provenance and update the decision; do not silently overwrite the previous observation. |
| Work resumes after an interruption | Reconcile candidate, ledger, pending effects and freshness before acting. |
| A time-sensitive fact is beyond its stated validity | Obtain a current observation, or report it as unknown if freshness cannot be established. |

This is a scoped invalidation policy, not a requirement to reread the entire library. A pinned immutable document can be reused; a mutable target or authorization may need verification immediately before an effect.

## External skill libraries

Third-party skill collections are valuable and move without notice. Treat them as dependencies.

- **Reference, do not copy.** Keep the library where it was cloned and point to skills by their original path. Copies go stale and can breach the license.
- **Record identity.** Provider, repository, commit, license. Check the license before redistributing anything; a copyleft library can be read locally without being shipped inside your repository.
- **Pin what you depend on.** List the skill paths your roles name. After a refresh, verify every pinned path still resolves.
- **Hold on incompatibility.** If an upstream change removes a pinned skill, stay on the last compatible commit until the organization is updated. Do not ask the user to remap skills.
- **Never substitute.** A missing skill may have moved folder: look for the same name from the same provider. A differently named skill, or the same name from another provider, is a different skill.
- **Precedence.** House skills win on style and local conventions. Upstream skills win on syntax and specification.
- **One role refreshes.** Agents do not pull or reset vendor clones in passing.
- **Runtime translation.** A library written for another harness refers to tools that do not exist in yours. Give the role a translation table (their question tool becomes `NEEDS INPUT`, their plan mode becomes `NEEDS APPROVAL` with the plan attached) rather than editing the library.

## Pitfalls seen in practice

- **A very large always-on file.** One workspace carried tens of kilobytes of always-on instructions because nothing was trusted to load on demand. Most of it belonged in skills.
- **Rules duplicated across files** drifted apart. Author once, generate copies.
- **Skills registered through editor settings** worked in one window and not in another opened differently. Prefer the harness's native skill folders.
- **Stale file reads.** A cached reader can return old content of a fast-changing file. Check the source identity, refresh through a supported read and bind the result to the intended candidate.
- **Upstream skills that say "write this to your memory file"** or "install this tool". Skipped by rule, reported in the result.

