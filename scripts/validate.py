#!/usr/bin/env python3
"""✅ Validation statique d’InfoServ : structure, HTML, liens, README, SVG."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse
import re, sys, xml.etree.ElementTree as ET

sys.stdout.reconfigure(encoding="utf-8", errors="replace"); ROOT = Path(__file__).resolve().parent.parent
errors: list[str] = []

REQUIRED = [
    "README.md", "CHANGELOG.md", "LICENSE", "index.html", "404.html",
    "robots.txt", "sitemap.xml", "site.webmanifest", ".gitignore",
    ".editorconfig", ".gitattributes", ".github/dependabot.yml",
    ".github/CODEOWNERS", ".github/workflows/ci.yml",
    ".github/workflows/codeql.yml", ".github/workflows/pages.yml",
    "docs/README.md", "docs/assets/banner.svg",
]
for name in REQUIRED:
    if not (ROOT / name).is_file():
        errors.append(f"Fichier requis manquant : {name}")

readme = (ROOT / "README.md").read_text(encoding="utf-8")
if len(readme.splitlines()) > 150:
    errors.append("README.md dépasse 150 lignes")
for marker in ("```mermaid", "docs/assets/banner.svg", "badge.svg", "v2.0.0"):
    if marker not in readme:
        errors.append(f"README.md sans marqueur : {marker}")

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.lang=False; self.title=False; self.desc=False; self._t=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=="html" and a.get("lang"): self.lang=True
        if tag=="title": self._t=True
        if tag=="meta" and a.get("name")=="description" and a.get("content"): self.desc=True
        for key in ("href","src"):
            if a.get(key): self.refs.append(a[key])
        if tag=="a" and a.get("target")=="_blank" and "noopener" not in a.get("rel",""):
            errors.append("Lien _blank sans noopener")
    def handle_endtag(self, tag):
        if tag=="title": self._t=False
    def handle_data(self, data):
        if self._t and data.strip(): self.title=True

for path in sorted(ROOT.glob("*.html")):
    text=path.read_text(encoding="utf-8", errors="replace")
    if not text.lstrip().lower().startswith("<!doctype html"):
        errors.append(f"{path.name}: doctype manquant")
    page=Page(); page.feed(text)
    for ok,label in ((page.lang,"lang"),(page.title,"title"),(page.desc,"meta description")):
        if not ok: errors.append(f"{path.name}: {label} manquant")
    for ref in page.refs:
        parsed=urlparse(ref)
        if parsed.scheme or ref.startswith(("#","//","mailto:","tel:")): continue
        target=unquote(parsed.path)
        if target and not target.startswith("images/") and not (ROOT/target).exists():
            errors.append(f"{path.name}: lien interne cassé {ref}")

for path in ROOT.rglob("*.svg"):
    try: ET.parse(path)
    except ET.ParseError as exc: errors.append(f"{path}: SVG invalide {exc}")
for path in (ROOT/".github/workflows").glob("*.yml"):
    if "macos" in path.read_text(encoding="utf-8").lower():
        errors.append(f"{path.name}: macOS interdit")
for path in (ROOT/"css").glob("*.css"):
    text=re.sub(r"/\*.*?\*/","",path.read_text(encoding="utf-8"),flags=re.S)
    if text.count("{") != text.count("}"):
        errors.append(f"{path.name}: accolades CSS déséquilibrées")

if errors:
    print("❌ Validation échouée :")
    print("\n".join(f"- {e}" for e in errors)); sys.exit(1)
print("✅ InfoServ validé : structure, HTML, liens internes, README, SVG, CSS.")
