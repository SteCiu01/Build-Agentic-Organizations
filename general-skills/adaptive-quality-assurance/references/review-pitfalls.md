# Adaptive Quality Assurance: reference material

## Pitfalls seen in practice

- **Review of everything.** Early designs sent every change to the architect and QA. Cost rose and reviewers started rubber-stamping.
- **Review findings not persisted.** A first review's wording lived only in a chat turn, so a later re-review could not reassess two of its findings.
- **Tests that skip silently.** When a test harness failed to start, its tests were skipped and the suite stayed green. Fail instead of skip; allow a skip only for an explicit environment refusal.
- **False positives treated as defects.** A validator reported hundreds of errors caused by context missing from the local copy. Judge only what the change touched; never delete references to make a validator pass.
- **A gate verdict read as a release decision.** Write the difference into the reviewer's role.

