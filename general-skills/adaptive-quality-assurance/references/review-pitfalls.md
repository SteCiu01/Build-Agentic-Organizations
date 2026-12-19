# Adaptive Quality Assurance: reference material

## Blind review and evidence

Blind review is useful when the claim is independent discovery of a defect rather than ordinary release verification. Freeze and hash the candidate and inputs; expose only the needed material. Exclude prior solutions or labeled failures. Record the reviewer's identity and granted/effective access, delivered input inventory and output verdict. Compare candidate hashes before and after the review, and retain separate read-only verification of the result. A new context does not itself impose a security boundary, and a fixture inventory check does not demonstrate control of every other accessible directory.

For ordinary acceptance, known defects and re-review evidence are valuable. Do not hide a prior finding from a reviewer whose job is to confirm its remediation. Choose the independence requirement based on the claim and risk.

## Pitfalls seen in practice

- **Review of everything.** Early designs sent every change to the architect and QA. Cost rose and reviewers started rubber-stamping.
- **Review findings not persisted.** A first review's wording lived only in a chat turn, so a later re-review could not reassess two of its findings.
- **Tests that skip silently.** A test harness that fails to start cannot establish passing behavior. Fail the completeness gate, label unexecuted checks and explain the blocker. Do not confuse that gate result with a confirmed product failure.
- **False positives treated as defects.** A validator reported hundreds of errors caused by context missing from the local copy. Judge only what the change touched; never delete references to make a validator pass.
- **A gate verdict read as a release decision.** Write the difference into the reviewer's role.

