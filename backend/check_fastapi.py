from __future__ import annotations

import importlib.metadata
import importlib.util
from pathlib import Path


def find_fastapi_references(project_root: Path) -> list[Path]:
    matches: list[Path] = []
    for path in project_root.rglob("*.py"):
        if any(part in {".venv", "__pycache__", "node_modules"} for part in path.parts):
            continue
        if path.name == "check_fastapi.py":
            continue
        try:
            content = path.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if "fastapi" in content.lower():
            matches.append(path)
    return matches


def main() -> None:
    backend_root = Path(__file__).resolve().parent
    project_root = backend_root.parent

    fastapi_installed = importlib.util.find_spec("fastapi") is not None

    print("FastAPI installation check")
    print("-------------------------")
    if fastapi_installed:
        try:
            version = importlib.metadata.version("fastapi")
        except importlib.metadata.PackageNotFoundError:
            version = "unknown"
        print(f"Installed: yes (version {version})")
    else:
        print("Installed: no")

    print("\nCode reference scan")
    print("-------------------")
    references = find_fastapi_references(project_root)
    if references:
        print("Found FastAPI references in:")
        for ref in references:
            print(f"- {ref.relative_to(project_root)}")
    else:
        print("No FastAPI references found in Python files.")


if __name__ == "__main__":
    main()
