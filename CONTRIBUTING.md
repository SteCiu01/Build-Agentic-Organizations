# Contributing

Contributions are welcome, especially practical guidance for additional agent harnesses.

Keep the cross-harness layer independent of provider-specific paths, tools and model names. Put a new harness adapter under `harnesses/<provider-or-harness>/`, with a short README, a skill catalog and links to official documentation. Use self-contained examples with clear prerequisites and expected outcomes. Submit only material you have the right to share; exclude credentials, confidential information and unlicensed third-party content.

When proposing a rule, explain the problem it solves, its applicability, trade-offs and limits. Include a small reproducible test plan. Distinguish documented capabilities from simulated results and observed runtime evidence; record version, host, permission mode and session type where relevant. Do not imply that another provider endorses this repository.

For a new skill, follow the [Agent Skills specification](https://agentskills.io/specification), use a concise description, and include actionable steps, acceptance checks and references. Keep examples safe and non-destructive.

Open an issue for a substantial design change or submit a pull request. By contributing, follow the repository's existing [license](LICENSE).
