# Organization lifecycle: lifecycle failure patterns

## Who owns which file

Decide this before the first upgrade.

| Class | Rule |
| --- | --- |
| **Managed** | Shipped by the organization. Overwritten on every update. Users extend by adding new files, not by editing these. |
| **Merged** | Shared configuration files. Only required keys are enforced; the user's other keys survive. |
| **User-owned** | Settings, credentials, environment maps, local overrides. Never overwritten, never shipped. |
| **Generated** | Produced from sources by the generator. Never edited by hand. |
| **Machine-local** | Tool inventory, detected names, logs. Excluded from version control. |

Keep a manifest of managed files with hashes. It gives you drift detection, a clean uninstall and an upgrade that prunes files no longer shipped. A dedicated role reviews local changes to managed files instead of silently overwriting them.

## Pitfalls seen in practice

- **An installer treated a warning as a missing tool** and started a machine-wide reinstall.
- **A build step wrote into the user's profile.** Isolate tool runs that create certificates, caches or configuration, and check the user profile before and after.
- **User edits lost on update.** Fixed by the managed, merged and user-owned classes and by steering edits into new files.
- **The roster went stale after a vendor refresh.** Discovery ran at install time, the refresh ran later. Detect the difference and say so at startup.
- **A setting that only applied in one kind of window.** The organization worked or failed depending on how the workspace was opened. Prefer mechanisms that do not depend on editor settings.
- **A legacy state marker left behind.** Remove what you stop using.
