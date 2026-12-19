"""Create a solution-free blind-review packet. Never overwrite an existing folder."""
import argparse
import hashlib
from pathlib import Path
import shutil

FILES = {"CONTRACT.md", "windowing.py", "test_windowing.py", "REVIEW.md"}

def prepare(candidate: Path, destination: Path) -> None:
    base = Path(__file__).resolve().parent
    if candidate.is_symlink() or not candidate.is_file():
        raise ValueError("candidate must be a regular, non-symlink file")
    destination.mkdir(parents=False, exist_ok=False)
    for name in sorted(FILES):
        source = candidate if name == "windowing.py" else base / name
        target = destination / name
        shutil.copyfile(source, target)
        target.chmod(0o444)
        print(name, hashlib.sha256(target.read_bytes()).hexdigest())
    destination.chmod(0o555)

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("candidate", type=Path)
    p.add_argument("destination", type=Path)
    a = p.parse_args()
    prepare(a.candidate, a.destination)
