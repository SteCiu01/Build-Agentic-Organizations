# Organization design: design decisions

## First question: do you need an organization at all?

Start with one agent and a representative set of tasks. Add a role only when at least one of these is true:

| Reason to split | What it buys you |
| --- | --- |
| **Different tools or permissions** | A reviewer confined by verified read-only permissions, a deployer holding the sole qualified release authority. |
| **Context that would not fit or would distract** | A specialist loads its own knowledge and returns a short result. |
| **Independent judgment** | The agent that accepts work is not the one that wrote it. |
| **Genuinely parallel work** | Independent tasks with different artifacts run at the same time. |

A department in a human company is not automatically an agent role. Coordination adds calls and handoffs, but the cost depends on the work, model and rework avoided. Compare cost per accepted result on the same tasks. If one agent with good tools does the job, stop there.

## Design rules that survived contact with real work

- **With dedicated owners, the coordinator does not implement.** Knowing the answer is not a reason to bypass the owner. The moment a coordinator starts fixing things itself, ownership, review and evidence all quietly disappear. Write this rule explicitly; models drift toward doing the work. This is the recommended design for organizations with implementation owners, not a prerequisite of every agentic system: see the note on merged roles above.
- **Keep the picker small.** A long list of selectable agents pushes the routing decision onto the human. Expose a handful of entry points and let them dispatch the rest.
- **Number or name roles so the structure is visible.** A stable prefix per team makes logs, routes and file listings readable.
- **Add a maintenance role early.** Somebody has to own the organization's own files, tool inventory and upgrades. If nobody does, every agent edits them.
- **Remove a role whose value you cannot show.** Compare against the single-agent baseline from step 1.
