# Case study — Web App Studio

![Web App Studio organization](../assets/case-study-organization.webp)

A small software studio designs, builds and maintains web applications for clients. Some requests are simple; others span the frontend, backend and user experience. This design walkthrough illustrates how seven agent roles can handle those requests without unnecessary coordination.

## 1. Organization and role contracts

| Role | Responsibility | Owned artifacts | Model class |
| --- | --- | --- | --- |
| Coordinator | Intake, routing, integration and approval requests | Delivery plan only | General |
| Architect | Cross-cutting design and complex technical decisions | `design/**` | Complex |
| Delivery lead | Coordinate implementation dependencies | Team work plan only | General |
| Backend engineer | APIs, business logic and server tests | `apps/server/**`, `tests/server/**` | Implementation |
| Frontend engineer | UI, client logic and browser tests | `apps/web/**`, `tests/web/**` | Implementation |
| UX/content specialist | Interface copy, help content and user flows | `docs/**`, `content/**` | Economical |
| Independent QA | Review evidence and identify defects | Read-only access to reviewed artifacts | Assurance |

The coordinator and lead may read relevant artifacts, but they do not become implementation owners merely by delegating work. The architect owns design artifacts, not implementation files. QA reports defects and verifies remediation without modifying the code it reviews.

A common contract defines least privilege, ownership, task status, human approval and evidence requirements. Each role inherits these constraints and adds its own responsibilities. Route eligibility and capability grants belong in the configuration, not in an agent's self-description alone.

See the [organization manifest](organization.json) for the corresponding role IDs, allowed destinations, model classes and artifact scopes. The values describe a target design; enforcement must be implemented and tested in the chosen harness.

## 2. Choose the route for the task

| Request | Route | Acceptance |
| --- | --- | --- |
| Explain the current onboarding flow | Coordinator reads the relevant contract and answers. | Ground the explanation in the approved design. |
| Correct a misleading tooltip | Coordinator → UX/content specialist. | Verify copy against the current interface. |
| Add a dashboard widget | Coordinator → delivery lead → backend and frontend engineers. | Check API, UI and browser behavior. |
| Introduce workspace invitations | Architect if access rules change; then lead, specialists and independent QA before release. | Design decision where required, security and integration checks. |

A simpler route does not reduce required safeguards. If direct delegation discovers a dependency, the coordinator can introduce the lead or another eligible specialist for that remaining scope without discarding accepted work.

## 3. Feature delivery: workspace invitations

![Dependency-aware web app delivery workflow](../assets/case-study-workflow.webp)

The requested change adds a way to invite a teammate into a workspace. Assume the existing access design permits invitations; if it does not, obtain an architecture decision before implementation. The coordinator assigns the implementation to the delivery lead.

| ID | Owner | Task | Dependency | Acceptance |
| --- | --- | --- | --- | --- |
| WEB-01 | Backend engineer | Define invitation API and token rules | Approved design | API contract, expiry behavior and server tests |
| WEB-02 | Frontend engineer | Implement invitation dialog and result states | WEB-01 accepted | UI matches API behavior; browser tests pass |
| WEB-03 | UX/content specialist | Update labels and help content | WEB-02 accepted | Copy matches the final interaction |
| WEB-04 | Independent QA | Review evidence and targeted release checks | WEB-01–03 accepted | Findings closed or explicitly dispositioned |
| WEB-05 | Human owner | Decide whether to deploy | WEB-04 accepted | Explicit scope-bound approval |

WEB-04 is required in this scenario because the outcome includes a release and a user-management feature. A low-risk copy fix may only need a deterministic check and targeted review.

The dependency graph is not permission to run everything at once. The UX/content specialist can prepare unrelated help content while backend work is underway, but cannot finalize the invitation flow text before the UI contract is accepted. The coordinator joins the required results before release review.

## 4. Handoffs and exception handling

The [work order and result](work-order-result.md) show how the lead assigns WEB-02 and how the frontend engineer reports a missing backend decision. The result remains PARTIAL. The lead routes the clarification to the backend owner, retains the frontend draft and releases dependent work only after the revised contract is accepted.

If QA finds a security or usability defect, the coordinator returns the finding to the accountable specialist. QA retests the correction without becoming the implementation writer. Previously accepted evidence can be reused only when tested inputs remain unchanged.

## 5. Models, tools and authorization

Choose a model appropriate to each task. A copy refinement may be handled by an economical qualified model, whereas architecture and independent assurance may require stronger reasoning. Record the effective model where the harness exposes it, and compare the cost of accepted outcomes rather than counting agents.

Keep read access and write ownership separate. Engineers need tools for their scoped artifacts and tests. The reviewer has read-only access. Deployment is outside routine implementation grants; the coordinator requests authorization for the exact target and environment after the required evidence is available. If approval is missing, deployment remains unexecuted.

## 6. Qualify the design before use

Use an isolated workspace to verify direct routes, eligible delegation, rejected writes outside ownership, dependency ordering, partial-result recovery, effective model selection, independent review and a genuine approval/denial scenario. Record the actual runtime and outcomes. This is a design walkthrough and test plan, not a report of a completed deployment or benchmark.

Related skills: [organization contracts](../skills/organization-contracts/SKILL.md), [adaptive orchestration](../skills/adaptive-orchestration/SKILL.md), [inter-agent communication](../skills/inter-agent-communication/SKILL.md), [adaptive QA](../skills/adaptive-quality-assurance/SKILL.md) and [organization validation](../skills/organization-validation/SKILL.md).

[Back to handbook](../README.md)
