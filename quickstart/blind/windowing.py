"""Synthetic interval-normalization task. Deliberately incomplete baseline."""

def merge_windows(windows):
    result = []
    for start, end in sorted(windows):
        if result and start < result[-1][1]:
            result[-1] = (result[-1][0], end)
        else:
            result.append((start, end))
    return result
