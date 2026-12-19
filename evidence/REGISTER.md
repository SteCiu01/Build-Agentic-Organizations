# Public evidence register

The register makes the scope of each claim explicit. IDs identify observations, not runs or independent samples. A dash means not applicable; **unknown** means the information is not available or cannot be disclosed. Historical underlying records are not publicly reproducible; their aggregate observations are not a benchmark dataset.

## Evidence classification

| Category | Meaning |
| --- | --- |
| Documented | An official source states the behavior; not necessarily observed in a deployed runtime. |
| Historical author-reported | An observation reported from past engineering work; no public original record or rerun is supplied. |
| Synthetic executed | An original synthetic experiment was actually executed in a controlled environment. |
| Independently reproduced | A separate verifier repeated the stated procedure, with the same result within the stated scope. |
| Illustrative | An explanatory design, example or simulation without an observed execution claim. |
| Hypothesis | An explanation or prediction that still needs testing. |
| Unknown | Evidence or attribution is unavailable, inconclusive or inadmissible. |

These are evidence categories, not an ordered confidence score. For example, an independently repeated toy fixture may prove its own logic without saying anything about a real runtime. Official documentation supports a documented claim; positive and negative runtime checks are necessary to establish the corresponding observed behavior. See [sources](../SOURCES.md) for cited official documentation.

## Historical author-reported observations

The figures below repeat the published rounded observations only. Raw measurements, dates, source identities and underlying artifacts are intentionally not supplied. No fresh historical claim or public rerun is made.

| ID | Claim and method | Runs and denominator | Measure and unit | Acceptance and limitations |
| --- | --- | --- | --- | --- |
| H-01 | Configuration scale and controlled agent invocations; separate historical qualification records | Unknown; configuration count and observed exercise count are different populations | More than 50 definitions; more than ten distinct roles and several dozen dispatches | Configured definitions are not live simultaneous agents; no production census; raw records unavailable. |
| H-02 | Deterministic organization qualification checks and separate regression suite | Separate inventories; exact denominators unknown | Approximately 500 organization checks; over 1,000 passing regression cases, no reported failures, environment-dependent skip | Counts not additive; skipped cases not passes; raw tests/results unavailable. |
| H-03 | Same bounded routing task: direct specialist vs hierarchy, repeated | 3 runs per route, 6 accepted outcomes | Median measured usage roughly one-third lower; median elapsed time about 30% shorter | Both routes accepted; overlapping usage ranges; raw dispersion unknown; usage not money; session and coordinator inclusion possible. |
| H-04 | Parallel vs sequential independent inspections | One run per condition; 2 accepted outcomes | About 30% shorter elapsed time, 15–20% higher measured usage | Exploratory, not a population estimate; concurrency/resource conditions may affect result. |
| H-05 | Repeated tool discovery vs reduced discovery, matched specialist task | One matched pair; 2 acceptance-equivalent outputs | Around half counted tokens and calls; roughly half elapsed time | Possible cache/timing effects; counted tokens not billable cost; no general effect. |

For H-01–H-05, monetary cost, production utilization, exact sampling frame and independently reproducible telemetry are unknown. See [field lessons](README.md) for interpretation. The six historical lessons are qualitative observations, not incident prevalence measurements.

### Qualitative field lessons

Each row is **Historical author-reported**; the per-lesson denominator, run count and quantitative measure are unknown. These summaries preserve already published observations; no original incident data is supplied. The verification column describes the transferable acceptance condition for a correction, not an assertion that the historical incident was independently rerun.

| ID | Observed problem or consequence | Verification condition for the correction |
| --- | --- | --- |
| HL-01 | Correct artifact rejected for ownership violation | Verify outcome and trustworthy writer attribution against the work order; route correction to owning role. |
| HL-02 | Declared grants did not necessarily match effective access | Positive and negative tests of the exact runtime mechanism, version and role. |
| HL-03 | Child context missing; existing sessions could retain stale definitions | Bind effective session context to the current contract and qualify freshness; inspect runtime evidence. |
| HL-04 | File operation resolved to wrong target; recovery distinct from attribution | Compare the authorized same-target baseline and intended final artifact; preserve incident evidence. |
| HL-05 | Correct output failed cleanup; shared-resource approach missed a cleanup gate | Reconcile task-owned resources and check unrelated resources remain unchanged. |
| HL-06 | Independent review identified defects after fixes; a collector produced misleading results | Qualify both evidence collector and product against an independent oracle; retain rejected outcomes. |

The full [field lessons](README.md#field-lessons) supply context and related skills. A synthetic reconstruction may test the lesson without establishing more facts about its historical origin.

## Executable synthetic evidence

| ID | Category | Claim and method | Denominator, measure and acceptance | Reproduction / limits |
| --- | --- | --- | --- | --- |
| S-01 | Synthetic executed | Ownership acceptance, simulated actor labels in temporary fixture | 2 role-labelled attempts; both content-correct, only owner accepted | Run the first [educational reconstruction](README.md#1-correct-content-is-not-enough). Not runtime permissions or actual actor attribution. |
| S-02 | Synthetic executed | Wrong-target write followed by same-target recovery and explicit target selection | 1 temporary fixture; recovery matches baseline and intended final contents | Run the second [educational reconstruction](README.md#4-correct-the-failure-without-erasing-its-history). Not a historical transcript or proof of recovery authority. |
| S-03 | Synthetic executed | A simulated response is lost after a non-idempotent increment; compare blind retry and receipt reconciliation | 1 run per route; counter 2 vs 1, unreadable effect remains unknown | Run `python -B evidence/fixtures.py`. In-memory receipt is a toy oracle; no real service or transport was tested. |
| S-04 | Synthetic executed | Qualify a collector against positive and negative controls and nine invalid receipt conditions | 11 cases; qualified 11/11 expected classifications; naive collector misclassifies 9/11 | Same command; expected classifications are predeclared. No production collector or runtime identity mechanism is qualified. |
| S-05 | Synthetic executed; code behavior independently reproduced | Decimal Quickstart baseline, deliberately seeded faulty candidate and correction | 4 supplied checks, 7 contract-derived cases, scoped to the documented exercise | [Quickstart evidence](../quickstart/EVIDENCE.md) contains exact results and limits. Independent code execution does not imply separately repeated role dispatch. |
| S-06 | Synthetic executed | Four-route interval-normalization pilot; solution-free packets for C and D | One run per route, all four accepted; 4/4 supplied and 137/137 external oracle cases each; 1, 1, 2, 3 dispatches respectively | [Protocol and recorded candidates](../quickstart/BENCHMARK.md); no effectiveness advantage observed on this bounded task, no technical permission isolation, timing/cost unavailable. |

All S-01–S-06 use synthetic inputs. Except for explicitly reported test counts and outputs, no token, cost, wall-time or generalizable performance claim is made. The checks are deliberately small and do not constitute independent statistical samples.
