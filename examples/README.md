# Case study — Product Catalog Engineering

![Product Catalog Engineering organization](../assets/case-study-organization.svg)

A product catalog platform exposes product information through an API consumed by several applications. Its engineering team maintains the API, schema and documentation. Some requests are simple; others span multiple artifacts, require architecture decisions or need independent assurance.

This design walkthrough shows how seven agent roles can handle those requests without adding unnecessary coordination. Use the architecture as a starting point for adapting the principles to your own environment.

## 1. Organization and role contracts

| Role | Responsibility | Owned artifacts | Model class |
| --- | --- | --- | --- |
| Coordinator | User-facing intake, routing, integration and approval requests | Delivery plan only | General |
| Architect | Interface and system design | `design/**` | Complex |
| Engineering lead | Coordinate implementation dependencies | Team work plan only | General |
| Schema specialist | Define data contracts and schema tests | `schema/**`, `tests/schema/**` | Implementation |
| API specialist | Implement and test API behavior | `src/api/**`, `tests/api/**` | Implementation |
| Documentation specialist | Maintain consumer-facing docs | `docs/**` | Economical |
| Independent QA | Review evidence and identify defects | Read-only access to reviewed artifacts | Assurance |

The coordinator and lead may read relevant artifacts, but they do not become implementation owners merely by delegating work. The architect owns design artifacts, not implementation files. QA reports defects and verifies remediation without modifying the code it reviews.

A common contract defines least privilege, ownership, task status, human approval and evidence requirements. Each role inherits those constraints and adds its own responsibilities. Route eligibility and capability grants belong in the configuration, not in an agent's self-description alone.

See the [organization manifest](organization.json) for the corresponding role IDs, allowed destinations, model classes and artifact scopes. These values describe a target design; enforcement must be implemented and tested in the chosen harness.

## 2. Choose the route for the task

| Request | Route | Acceptance |
| --- | --- | --- |
| Explain the API response | Coordinator reads the relevant contract and answers. | Ground the explanation in the contract. |
| Correct an outdated usage example | Coordinator → documentation specialist. | Verify the example against the current interface. |
| Add availability to the catalog | Coordinator → engineering lead → schema and API specialists; documentation follows. | Check interface compatibility, missing values, tests and docs. |
| Change the response structure incompatibly | Coordinator → architect; then lead and specialists; independent QA before release. | Design decision, consumer impact analysis, regression checks and review. |

A simpler route does not reduce required safeguards. If direct delegation discovers a dependency, the coordinator can introduce the lead or another eligible specialist for that remaining scope without discarding accepted work.

## 3. Feature delivery: add availability

![Dependency-aware feature delivery workflow](../assets/case-study-workflow.svg)

The requested change adds an availability field to the product response while preserving existing consumers. The coordinator identifies a schema/API dependency and assigns the implementation to the engineering lead. The lead plans the following sequence.

| ID | Owner | Task | Dependency | Acceptance |
| --- | --- | --- | --- | --- |
| CAT-01 | Schema specialist | Define the availability field and missing-value contract | None | Valid schema, compatibility check and schema tests |
| CAT-02 | API specialist | Implement the response field | CAT-01 accepted | Existing behavior preserved; API tests pass |
| CAT-03 | Documentation specialist | Update the API usage guide | CAT-02 accepted | Examples match the final interface |
| CAT-04 | Independent QA | Check release evidence and affected interfaces | CAT-01–03 accepted | Findings closed or explicitly dispositioned |
| CAT-05 | Human owner | Decide whether to deploy | CAT-04 accepted | Explicit scope-bound approval |

CAT-04 is required in this scenario because the requested outcome includes a release. For a local, low-risk documentation fix, the appropriate assurance may be a deterministic check and a targeted review rather than the whole sequence.

The dependency graph is not permission to execute all tasks at once. For example, the documentation specialist can prepare unrelated documentation improvements while the API is being developed, but cannot finalize the new response example before the contract is accepted. The coordinator joins the required results before release review.

## 4. Handoffs and exception handling

The [work order and result](work-order-result.md) show how the lead assigns CAT-02 and how the API specialist reports a missing schema decision. The result remains PARTIAL. The lead routes the clarification to the schema owner, retains the API draft, and releases the dependent work only after the revised contract is accepted.

If QA finds a backwards-compatibility defect, the coordinator returns the finding to the accountable specialist. QA retests the correction; it does not become the implementation writer. Previously accepted evidence can be reused only when its inputs remain unchanged.

## 5. Models, tools and authorization

Choose the model appropriate to each task. A documentation correction may be handled by an economical qualified model, whereas interface design and independent assurance may require stronger reasoning. Record the effective model where the harness exposes it, and compare the cost of accepted outcomes rather than the number of agents involved.

Keep read access and write ownership separate. The specialists need only the local tools required for their scoped artifacts and tests. The reviewer has read-only access. The deployment capability is outside routine implementation grants; the coordinator requests authorization for the exact target and environment only after the required evidence is available. If approval is missing, deployment remains unexecuted.

## 6. Qualify the design before use

Use an isolated workspace to verify the direct route, eligible delegation, rejected writes outside ownership, dependency ordering, partial-result recovery, effective model selection, independent review and a genuine approval/denial scenario. Record the actual runtime and outcomes. This case study is an architecture and test plan, not a report of a completed deployment or benchmark.

Related skills: [organization contracts](../skills/organization-contracts/SKILL.md), [adaptive orchestration](../skills/adaptive-orchestration/SKILL.md), [inter-agent communication](../skills/inter-agent-communication/SKILL.md), [adaptive QA](../skills/adaptive-quality-assurance/SKILL.md) and [organization validation](../skills/organization-validation/SKILL.md).

[Back to handbook](../README.md)
