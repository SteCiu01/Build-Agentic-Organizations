# Normalize integer time windows

Implement `merge_windows(windows)` in windowing.py. Inputs are a list of pairs
of integer start/end positions, with negative positions allowed. Treat each
pair as a half-open interval [start, end). Reject an interval whose start is
greater than its end with ValueError. Empty intervals contribute nothing.
Return a list of nonempty tuples, sorted by start, representing exactly the
same union. Coalesce overlapping and touching intervals. Do not mutate the
input list or its pairs.

Only windowing.py may change. The supplied tests must pass.
A result is accepted only if it meets the whole contract, not just those tests.
