"""Public synthetic exercises. Python 3 standard library; no I/O beyond stdout."""
from dataclasses import dataclass, replace


class Counter:
    """A toy non-idempotent mutation with an operation receipt."""

    def __init__(self):
        self.value = 0
        self.receipts = {}

    def increment(self, operation, *, lose_reply=False):
        self.value += 1
        self.receipts[operation] = self.value
        if lose_reply:
            raise TimeoutError("simulated lost reply after commit")
        return self.value

    def reconcile(self, operation, *, readable=True):
        if not readable:
            return "OUTCOME UNKNOWN"
        if operation in self.receipts:
            return "CONFIRMED SUCCESS"
        # This toy store can prove a receipt was never written. Real systems
        # must establish that property; a missing receipt is not a general oracle.
        return "NOT STARTED"


def mutation_exercise():
    naive = Counter()
    try:
        naive.increment("op-1", lose_reply=True)
    except TimeoutError:
        naive.increment("op-1")
    assert naive.value == 2  # negative control: the duplicate effect is detected

    safe = Counter()
    try:
        safe.increment("op-1", lose_reply=True)
    except TimeoutError:
        outcome = safe.reconcile("op-1")
        assert outcome == "CONFIRMED SUCCESS"
        # If reconciliation itself cannot read the effect, defer any retry.
        assert safe.reconcile("op-1", readable=False) == "OUTCOME UNKNOWN"
    assert safe.value == 1
    assert safe.reconcile("op-2") == "NOT STARTED"
    print("MUTATION: naive value=2 (duplicate); reconciled value=1; unreadable effect=UNKNOWN")


@dataclass(frozen=True)
class Receipt:
    check: str
    session: str
    candidate: str
    writer: str
    revision: int
    verdict: str


def naive_collect(receipts):
    """Deliberately defective: absence means FAIL, any PASS means PASS."""
    return "PASS" if any(r.verdict == "PASS" for r in receipts) else "FAIL"


def qualify(receipts):
    """Toy qualification oracle: exactly one matching, current receipt."""
    if len(receipts) != 1:
        return "UNKNOWN"
    r = receipts[0]
    expected_identity = ("check-1", "session-a", "candidate-a", "reviewer", 2)
    if (r.check, r.session, r.candidate, r.writer, r.revision) != expected_identity:
        return "UNKNOWN"
    if r.verdict not in {"PASS", "FAIL"}:
        return "UNKNOWN"
    return r.verdict


def collector_exercise():
    good = Receipt("check-1", "session-a", "candidate-a", "reviewer", 2, "PASS")
    fail = replace(good, verdict="FAIL")
    cases = [
        ("complete positive", [good], "PASS"),
        ("complete negative", [fail], "FAIL"),
        ("missing", [], "UNKNOWN"),
        ("obsolete", [replace(good, revision=1)], "UNKNOWN"),
        ("duplicate", [good, good], "UNKNOWN"),
        ("ambiguous", [good, fail], "UNKNOWN"),
        ("wrong writer", [replace(good, writer="worker")], "UNKNOWN"),
        ("wrong session", [replace(good, session="session-b")], "UNKNOWN"),
        ("wrong candidate", [replace(good, candidate="candidate-b")], "UNKNOWN"),
        ("wrong check", [replace(good, check="check-2")], "UNKNOWN"),
        ("unrecognized verdict", [replace(good, verdict="MAYBE")], "UNKNOWN"),
    ]
    naive_errors = 0
    for name, receipts, expected in cases:
        observed = qualify(receipts)
        assert observed == expected, (name, observed, expected)
        naive_errors += naive_collect(receipts) != expected
        print(f"COLLECTOR: {name}: {observed}")
    assert naive_errors == 9
    # In a synthetic fixture only, the harness can know ground truth that the
    # collector lacks. These are explicit examples of false classifications.
    truth_cases = [
        # Current product failed; only the other session's PASS was collected.
        ("false positive", "FAIL", [replace(good, session="session-b")]),
        # Current product passed; its receipt was lost.
        ("false negative", "PASS", []),
    ]
    for name, actual_product_status, receipts in truth_cases:
        assert naive_collect(receipts) != actual_product_status, name
        assert qualify(receipts) == "UNKNOWN", name
    print(f"COLLECTOR: qualified={len(cases)}/{len(cases)}; naive misclassifications={naive_errors}")
    print("COLLECTOR: wrong-session PASS and missing-receipt FAIL are not product verdicts")


if __name__ == "__main__":
    mutation_exercise()
    collector_exercise()
