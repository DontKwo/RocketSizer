"""Fail when a class token used in a className attribute has no rule in the built desktop stylesheet."""

from __future__ import annotations

import collections
import re
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / "src"


def defined_classes() -> set[str]:
    """Return all CSS class selectors compiled into src/dist/app.css."""
    css = (SRC / "dist" / "app.css").read_text(encoding="utf-8")
    return {re.sub(r"\\(.)", r"\1", match.group(1)) for match in re.finditer(r"\.((?:\\.|[A-Za-z0-9_-])+)", css)}


def used_classes() -> collections.Counter[str]:
    """Count static className tokens referenced across src/src/*.tsx."""
    used: collections.Counter[str] = collections.Counter()
    for path in (SRC / "src").rglob("*.tsx"):
        for match in re.finditer(r'className=(?:"([^"]*)"|\{`([^`]*)`\})', path.read_text(encoding="utf-8")):
            text = re.sub(r"\$\{[^}]*\}", " ", match.group(1) or match.group(2) or "")
            used.update(tok for tok in text.split() if re.match(r"^[a-z!-][A-Za-z0-9:_\-\[\]\./%#]*$", tok))
    return used


def main() -> int:
    """Exit non-zero if any TSX className token is missing from src/dist/app.css."""
    defined = defined_classes()
    missing = {tok: count for tok, count in used_classes().items() if tok not in defined}
    for tok, count in sorted(missing.items(), key=lambda item: -item[1]):
        print(f"MISSING {tok} ({count} uses)")
    print("CSS class check passed." if not missing else f"CSS class check failed: {len(missing)} token(s).")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
