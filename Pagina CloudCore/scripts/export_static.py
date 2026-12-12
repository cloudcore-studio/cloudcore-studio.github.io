"""Render the Flask homepage and package its public assets for GitHub Pages."""

from pathlib import Path
import re
import shutil
import sys
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
STATIC = (ROOT / "static").resolve()
OUTPUT = ROOT / "dist"
STATIC_URL = re.compile(r'''(?P<quote>["'(])(?P<url>/static/[^"'()\s<>]+)''')


def export() -> None:
    sys.path.insert(0, str(ROOT))
    from app import app

    with app.test_client() as client:
        response = client.get("/")
    if response.status_code != 200:
        raise RuntimeError(f"Flask returned {response.status_code}; export cancelled.")
    html = response.get_data(as_text=True)
    resources = {}
    for match in STATIC_URL.finditer(html):
        relative = Path(unquote(urlsplit(match["url"]).path.removeprefix("/static/")))
        source = (STATIC / relative).resolve()
        if not source.is_relative_to(STATIC) or not source.is_file():
            raise RuntimeError(f"Missing or invalid public asset: {match['url']}")
        resources[Path("static") / relative] = source

    if not resources:
        raise RuntimeError("No static resources found; export cancelled.")
    # Relative URLs work both at username.github.io/ and under /repository-name/.
    html = STATIC_URL.sub(lambda match: match["quote"] + "." + match["url"], html)
    expected = {Path("index.html"), Path(".nojekyll"), *resources.keys()}
    if OUTPUT.is_symlink() or OUTPUT.resolve() != ROOT / "dist":
        raise RuntimeError("The dist destination must be a local folder inside this project.")
    if OUTPUT.exists():
        unexpected = [path.relative_to(OUTPUT) for path in OUTPUT.rglob("*")
                      if path.is_symlink() or (path.is_file() and path.relative_to(OUTPUT) not in expected)]
        if unexpected:
            raise RuntimeError(f"dist contains unrelated files; export cancelled: {unexpected}")

    OUTPUT.mkdir(exist_ok=True)
    for relative, source in resources.items():
        destination = OUTPUT / relative
        if not destination.resolve().is_relative_to(OUTPUT.resolve()):
            raise RuntimeError(f"Invalid output destination: {relative}")
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, destination)
    (OUTPUT / "index.html").write_text(html, encoding="utf-8")
    (OUTPUT / ".nojekyll").write_text("", encoding="utf-8")
    print(f"Exported CloudCore to dist/: index.html and {len(resources)} public assets.")


if __name__ == "__main__":
    export()
