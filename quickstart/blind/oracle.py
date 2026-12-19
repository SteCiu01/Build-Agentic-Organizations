"""Public independent acceptance oracle; keep outside the blind packet."""
import argparse
import copy
import importlib.util
import hashlib
import json
from tempfile import TemporaryDirectory
import random
from pathlib import Path

def expected(windows):
    if any(a > b for a,b in windows):
        raise ValueError("invalid interval")
    units = sorted({n for a,b in windows for n in range(a,b)})
    result = []
    for n in units:
        if result and n == result[-1][1]:
            result[-1] = (result[-1][0], n+1)
        else:
            result.append((n,n+1))
    return result

def cases():
    fixed = [[], [(0,2),(2,4)], [(0,10),(2,4)], [(0,0)],
             [(-5,-1),(-1,2)], [(4,2)], [(2,3),(7,5)],
             [(3,6),(0,3),(9,9),(6,9)], [[3,5],[0,2]]]
    r = random.Random(4901)
    for _ in range(128):
        fixed.append([tuple(sorted((r.randrange(-12,13),r.randrange(-12,13))))
                      for _ in range(r.randrange(0,9))])
    return fixed

def evaluate(path):
    spec = importlib.util.spec_from_file_location("candidate",path)
    mod = importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
    passed = 0; failures=[]
    for i, original in enumerate(cases()):
        sample=copy.deepcopy(original)
        try:
            want=expected(original)
        except ValueError:
            try: mod.merge_windows(sample)
            except ValueError: ok=sample==original
            except Exception: ok=False
            else: ok=False
        else:
            try: got=mod.merge_windows(sample);ok=got==want and sample==original
            except Exception:ok=False
        if ok:passed+=1
        else:failures.append(i)
    print(f"Oracle: {passed}/{len(cases())}; failed case indexes: {failures}")
    return len(failures)==0

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("candidate",type=Path,nargs="?")
    p.add_argument("--recorded",action="store_true",help="Reproduce exact recorded candidate code after review")
    args=p.parse_args()
    if args.recorded == (args.candidate is not None):
        p.error("choose either a candidate path or --recorded")
    if args.recorded:
        record=json.loads(Path(__file__).with_name("results.json").read_text())
        ok=True
        with TemporaryDirectory() as d:
            for run in record["runs"]:
                target=Path(d)/f"route_{run['route']}.py"
                data=run["candidate"].encode()
                if hashlib.sha256(data).hexdigest()!=run["candidateSha256"]:
                    raise ValueError("recorded candidate hash mismatch")
                target.write_bytes(data)
                print("Route",run["route"])
                ok=evaluate(target) and ok
        raise SystemExit(0 if ok else 1)
    raise SystemExit(0 if evaluate(args.candidate) else 1)
