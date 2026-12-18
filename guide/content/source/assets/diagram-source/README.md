# Figures: source

Every image in [`assets/`](..) is generated from an HTML page in this folder. To change a figure you edit text, run one script and commit the result. Nothing is drawn by hand.

There are two series. The **handbook figures** sit in this folder and render to `assets/`. The **case study figures** sit in [`case-study/`](case-study) and render to `assets/case-study/`. They share one style sheet and differ only in the color of the title band.

### Handbook

| Source | Image | Shown in | Mirrors |
| --- | --- | --- | --- |
| `cover.html` | `cover.png` | Under the title of the [README](../../README.md) | The **number of skills** in `general-skills/` and `harness-specific-skills/github-copilot/` |
| `foundations.html` | `foundations.png` | README section 4 | The **skill names** per discipline in [`general-skills/README.md`](../../general-skills/README.md) |
| `contracts.html` | `contracts.png` | README section 5 | `general-skills/organization-contracts` |
| `routing.html` | `routing.png` | README section 6 | `general-skills/adaptive-orchestration` |
| `protocol.html` | `protocol.png` | README section 7 | The status vocabulary in `general-skills/inter-agent-communication` |
| `governance.html` | `governance.png` | README section 10 | `general-skills/governance-and-authorization` |
| `lifecycle.html` | `lifecycle.png` | README section 12 | `general-skills/organization-lifecycle` |
| `case-study-overview.html` | `case-study-overview.png` | README section 13 | Four of the requests in the case study |
| `copilot-harness-map.html` | `copilot-harness-map.png` | Copilot README and foundations skill | File locations in the provider documentation |
| `local-to-copilot-migration.html` | `local-to-copilot-migration.png` | Copilot migration skill | The mapping table in that skill |

### Case study

All shown in [`case-study/README.md`](../../case-study/README.md). Roles, paths and model classes mirror [`case-study/organization.json`](../../case-study/organization.json).

| Source | Image | Section | Mirrors |
| --- | --- | --- | --- |
| `case-study/studio-roster.html` | `case-study/studio-roster.png` | 2 | The roster: owned paths, tools, model class |
| `case-study/request-map.html` | `case-study/request-map.png` | 4 | The six requests: agents, dispatch counts, models |
| `case-study/small-requests.html` | `case-study/small-requests.png` | 5 | The direct answer and the fast-path fix |
| `case-study/team-and-parallel.html` | `case-study/team-and-parallel.png` | 6 | The parallel investigation and the team request |
| `case-study/full-feature.html` | `case-study/full-feature.png` | 7 | The task table and the ten dispatches |
| `case-study/models-at-work.html` | `case-study/models-at-work.png` | 8 | Model class per task |
| `case-study/approval-and-release.html` | `case-study/approval-and-release.png` | 9 | The request block and the replies |
| `case-study/when-things-go-wrong.html` | `case-study/when-things-go-wrong.png` | 10 | The failure table |

### Shared files

| File | Purpose |
| --- | --- |
| `diagram.css` | Style of all figures |
| `diagram.js` | Icons, figure numbering, page height |
| `Render-Diagrams.ps1` | Renders HTML to PNG with a locally installed browser |

## Regenerate

From the repository root, in Windows PowerShell 5.1 or PowerShell 7:

```powershell
# every figure
powershell -NoProfile -File assets/diagram-source/Render-Diagrams.ps1

# one figure, as a preview that leaves the published image alone
powershell -NoProfile -File assets/diagram-source/Render-Diagrams.ps1 -Name routing -OutDir $env:TEMP
```

Each image is 2000 pixels wide (a 1000-pixel page at 2x). The height follows the content.

The script runs under the PowerShell execution policy your machine already has. Where that policy does not allow local scripts, PowerShell refuses to start it, and whether to allow it is a decision for whoever administers the machine. The script itself changes no policy, trust setting or other configuration.

**Requirements.** Windows with Microsoft Edge or Google Chrome. Pass `-Browser <path>` for another location. Nothing is installed or downloaded: the script starts the browser headless with a throw-away profile in the temporary folder and deletes it afterwards. The design uses the Segoe UI fonts of Windows. On another system the pages fall back to a system font and line breaks can differ slightly.

For a quick look while editing, open an `.html` file directly in a browser.

## Change a figure

- **Text or a box.** Edit the page. Each page is plain HTML with a few building blocks:

  ```html
  <div class="card row" style="--c:var(--blue)">
    <div class="tile"><svg class="ic"><use href="#i-doc"/></svg></div><div class="bar"></div>
    <div><div class="t">Title</div><div class="s">One line of explanation</div></div>
  </div>
  ```

  `--c` sets the accent color (`--teal`, `--blue`, `--purple`, `--amber`, `--green`, `--rose`, `--slate`). `grid g2` to `g6` lay cards out in columns. `down`, `right`, `stem` and `fork` are connectors. `note` is the pill at the bottom.
- **An icon.** Use any name from the `ICONS` list in `diagram.js` as `#i-<name>`. To add one, add a line there: a name and the SVG shapes on a 24 by 24 grid, drawn with strokes.
- **The look.** Colors, type and card shapes live in `diagram.css`. Change the style there, never in one page.
- **A new figure.** Copy a page, give it a new name, and add that name to the `FIGURES` list in `diagram.js` (or to `CASE_FIGURES` for a page in `case-study/`, which also uses `<header class="band cs">` and loads `../diagram.css` and `../diagram.js`). The "FIG. 03 / 09" and "CASE 03 / 08" labels are computed from those lists, so numbering never needs editing by hand.
- **The cover.** `cover.html` is a full-bleed light page with its own block of styles in `diagram.css`. It reuses the colors and card shapes of the figures.

## Keep figures true

A figure that disagrees with the text is worse than no figure. The **Mirrors** column says what each one must match. When you add, rename or remove a skill, change a role in the case study or change a status name, update the figure in the same commit.

The icons are original line drawings. No third-party logo or trademark is used or stored here.
