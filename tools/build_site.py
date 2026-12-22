"""Build a local copy of RADLAB in _site/ so you can test without Jekyll.

GitHub Pages renders the Liquid includes itself. This script does the same
thing with plain Python so `python3 -m http.server` can serve the app locally.
"""
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "_site"


def render_template():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    # Remove the empty YAML front matter that GitHub Pages needs.
    if html.startswith("---\n---\n"):
        html = html[len("---\n---\n"):]

    def include(match):
        name = match.group(1)
        return (ROOT / "_includes" / name).read_text(encoding="utf-8")

    return re.sub(r"\{%\s+include\s+([\w.\-]+)\s+%\}", include, html)


def main():
    OUT.mkdir(exist_ok=True)
    (OUT / "index.html").write_text(render_template(), encoding="utf-8")
    for name in ("css", "js", "icons"):
        target = OUT / name
        if target.exists():
            shutil.rmtree(target)
        shutil.copytree(ROOT / name, target)
    for name in ("manifest.webmanifest", "sw.js"):
        shutil.copy2(ROOT / name, OUT / name)
    print("Built", OUT / "index.html")


if __name__ == "__main__":
    main()
