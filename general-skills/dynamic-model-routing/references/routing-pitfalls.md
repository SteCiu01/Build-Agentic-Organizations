# Dynamic Model Routing: reference material

## Pitfalls seen in practice

- **No model policy at all.** Earlier organizations ran every agent on whatever the human had selected. Hard work could land on a weak model and trivial work on a premium one, and nothing in the record showed which.
- **A human checkpoint for the model.** One team asked the human to confirm the model before a security review. The checkpoint was skipped repeatedly and recorded as a residual. An explicit model on the dispatch plus log verification replaced it.
- **Model ids scattered through agent files.** A catalog change then needs a search-and-replace across the organization. Keep ids in the policy file.
- **Ambiguous model attribution.** A record that matches multiple dispatches cannot prove which effective model ran. Hold any gate requiring that fact and qualify the collector; never guess.
- **Upgrading before diagnosing.** A failure caused by a missing input or a wrong tool is not fixed by a stronger model. Classify the failure first.

