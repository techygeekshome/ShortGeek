"""Decides whether to offer "See what's new": once, the first time an updated copy is opened."""
from __future__ import annotations

from pathlib import Path


def just_updated(version: str, folder: Path, used_before: bool) -> bool:
    """Note the running version in a small file in folder. True when that file named another
    version, or when there is no file yet but the app has clearly been used before."""
    file = folder / "last-version.txt"
    try:
        last = file.read_text(encoding="utf-8").strip() if file.exists() else None
        if last == version:
            return False
        file.write_text(version, encoding="utf-8")
        return last is not None or used_before
    except OSError:
        return False
