# Capability And Tool Design: reference material

## Profiles, not lists

Do not hand-write a tool list per agent. Define named **capability profiles** and assign profiles to roles.

| Profile | Grants | Typical holders |
| --- | --- | --- |
| `core.read` | Read, search | Everyone |
| `core.edit` | Edit files | Artifact owners |
| `core.exec` | Run commands | Roles that build, test or call CLIs |
| `core.delegate` | Dispatch other agents | Coordinators and leads only |
| `<service>.read` | The read tools of one integration | Reviewers, planners |
| `<service>.author.<area>` | The write tools for one area | The owner of that area |

The generator resolves profiles to exact tool names. An unknown profile or tool stops generation. The profile is a declaration, not evidence that dispatch is impossible: qualify native grant enforcement, effective capabilities and applicable security boundaries in a fresh session. Record version and test scope; leave broader guarantees unknown unless demonstrated.

## Pitfalls seen in practice

- **Granted, but resolves to nothing.** A grant for a tool or server name the runtime does not know is dropped without an error. The agent simply lacks the tool. Lint every grant against the catalog.
- **A legacy server name** kept working in documents long after the runtime renamed it.
- **A "compile" tool that committed.** Name and effect disagreed. Record the real effect class in the catalog.
- **Package runners in server commands** (`run latest`) download code at every start. Pin versions.
- **Agents adding servers or signing in.** Configuration and authentication belong to the owner or a maintenance role.

