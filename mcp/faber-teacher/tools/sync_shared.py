#!/usr/bin/env python3
"""Copy shared/ files into each skill's references/. Use --check to only report drift."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAP = {
    "faber-teacher": ["rules.md"],
    "faber-lesson-plan": ["rules.md"],
    "faber-teacher-activity": ["rules.md"],
    "faber-check": ["rules.md"],
    "faber-attendance": ["rules.md"],
    "faber-grade": ["rules.md", "deped-grading.md"],
}

check = "--check" in sys.argv
drift = []
for skill, names in MAP.items():
    for name in names:
        source = (ROOT / "shared" / name).read_bytes()
        target = ROOT / "skills" / skill / "references" / name
        if target.exists() and target.read_bytes() == source:
            continue
        drift.append(str(target.relative_to(ROOT)))
        if not check:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(source)

print("\n".join(drift) if drift else "All copies match.")
sys.exit(1 if check and drift else 0)
