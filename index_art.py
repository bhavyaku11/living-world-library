"""Build a private local catalog from the Yugaantar art directory.


Requires Pillow only when rebuilding thumbnails. The gallery itself needs Python 3.
"""
from pathlib import Path
from collections import defaultdict
import hashlib
import json
import re
import shutil
import sys
import os
from PIL import Image, ImageOps

HERE = Path(__file__).resolve().parent
source_arg = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("YUGAANTAR_SOURCE")
if not source_arg:
    sys.exit("Usage: python3 index_art.py /path/to/Yugaantar/public/art")
SOURCE = Path(source_arg).resolve()
WIDTHS = {48, 64, 96, 128, 144, 160, 200, 224, 240, 256, 320, 384, 390, 448, 480, 569, 720, 768, 780, 800, 960, 1024, 1280, 1320, 1440, 1536, 1600, 1680, 1920, 2560, 3360}
EXTS = {".webp", ".avif", ".png", ".jpg", ".jpeg", ".gif", ".svg"}

def clean_stem(p):
    return re.sub(r"-[a-f0-9]{10}-[12]x$", "", p.stem)

files_in_source = [p for p in sorted(SOURCE.rglob("*")) if p.is_file() and p.suffix.lower() in EXTS]
stems = {(p.parent, clean_stem(p)) for p in files_in_source}
suffixes = defaultdict(set)
for parent, stem in stems:
    m = re.search(r"-(\d+)$", stem)
    if m and int(m.group(1)) >= 32:
        suffixes[(parent, stem[:m.start()])].add(m.group(1))

def key_for(p):
    stem = clean_stem(p)
    m = re.search(r"-(\d+)$", stem)
    base = stem[:m.start()] if m else stem
    if m and int(m.group(1)) >= 32 and ((p.parent, base) in stems or len(suffixes[(p.parent, base)]) > 1):
        stem = stem[:m.start()]
    return (p.parent.relative_to(SOURCE) / stem).as_posix()

def category(key):
    s = key.lower()
    if "merch" in s or any(x in s for x in ("tee", "mug", "tote")): return "Merch"
    if any(x in s for x in ("campus", "map/", "pond", "venue")): return "Maps"
    if any(x in s for x in ("starnight", "stage", "show", "spot", "truss")): return "Stage"
    if "hero-" in s: return "Hero layers"
    if any(x in s for x in ("cloud", "sky", "star", "moon", "spark")): return "Sky & atmosphere"
    if any(x in s for x in ("wheel", "fairground", "cabin")): return "Mechanical scenes"
    if s.startswith("day-"): return "Landmarks"
    if any(x in s for x in ("pass", "badge", "ticket", "id-card")): return "Passes & badges"
    if any(x in s for x in ("cat-", "event", "sponsor", "logo")): return "Identity & events"
    return "Other plates"

groups = defaultdict(list)
for p in files_in_source:
    groups[key_for(p)].append(p)
for folder in ("plates", "thumbs"):
    (HERE / folder).mkdir(exist_ok=True)
catalog_path = HERE / "catalog.json"
custom = []
if catalog_path.exists():
    custom = [p for p in json.loads(catalog_path.read_text()).get("plates", []) if p.get("custom")]
records = []
for key, files in sorted(groups.items()):
    candidates = []
    for p in files:
        try:
            with Image.open(p) as im:
                candidates.append((im.width * im.height, p.suffix.lower() == ".webp", p))
        except (OSError, ValueError):
            pass
    if not candidates:
        continue
    _, _, best = max(candidates, key=lambda v: (v[0], v[1]))
    ident = hashlib.sha256(key.encode()).hexdigest()[:16]
    target = f"{ident}{best.suffix.lower()}"
    shutil.copy2(best, HERE / "plates" / target)
    with Image.open(best) as im:
        w, h = im.size
        preview = im.convert("RGBA")
        if "frames" in key.lower() and im.width / im.height > 6:
            frame_width = im.height * 510 / 330
            preview = preview.crop((0, 0, min(im.width, round(frame_width)), im.height))
        thumb = ImageOps.contain(preview, (480, 320))
        thumb.save(HERE / "thumbs" / f"{ident}.webp", "WEBP", quality=82)
    records.append({"id": ident, "name": Path(key).name.replace("-", " ").replace("_", " ").title(),
        "key": key, "category": category(key), "width": w, "height": h,
        "plate": f"plates/{target}", "thumb": f"thumbs/{ident}.webp",
        "source": best.relative_to(SOURCE).as_posix(),
        "variants": [p.relative_to(SOURCE).as_posix() for p in files]})
catalog_path.write_text(json.dumps({"source": "Yugaantar/public/art", "files": sum(map(len, groups.values())),
    "plates": records + custom}, indent=2))
print(f"Indexed {len(records)} logical plates from {sum(map(len, groups.values()))} files.")
