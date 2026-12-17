"""Index Shopify study assets. Render thumbnails with render_shopify.mjs after building the viewer."""
from pathlib import Path
import hashlib
import json
import shutil
import sys
import os

root = Path(__file__).resolve().parent
source = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("SHOPIFY_SOURCE")
if not source:
    sys.exit("Usage: python3 index_shopify.py /path/to/Shopify")
project = Path(source).resolve()
dest = root / "shopify"
(dest / "assets").mkdir(parents=True, exist_ok=True)
(dest / "timelines").mkdir(exist_ok=True)
catalog = root / "catalog.json"
data = json.loads(catalog.read_text())
data["plates"] = [p for p in data["plates"] if p.get("collection") != "Shopify clone"]
manifest = []
for source in sorted((project / "public/assets").rglob("*")):
    if source.suffix == ".json":
        shutil.copy2(source, dest / "timelines" / source.name)
        continue
    if source.suffix.lower() not in {".glb", ".ktx2", ".jpg", ".webp", ".png"}:
        continue
    path = source.relative_to(project).as_posix()
    ident = hashlib.sha256(("Shopify clone/" + path).encode()).hexdigest()[:16]
    kind = "model" if source.suffix == ".glb" else "texture"
    name = source.stem.replace("_", " ").replace("-", " ")
    file = "assets/" + source.name
    shutil.copy2(source, dest / file)
    manifest.append({"id": ident, "kind": kind, "file": file, "name": name})
    data["plates"].append({
        "id": ident, "name": name, "key": source.stem,
        "category": "Shopify · " + ("3D models" if kind == "model" else "Textures"),
        "width": 0, "height": 0, "plate": "shopify/" + file,
        "thumb": "thumbs/" + ident + ".webp", "source": path, "variants": [path],
        "custom": True, "collection": "Shopify clone", "media": kind,
        "rights": "Local study reference; confirm rights before reuse."
    })
(dest / "manifest.json").write_text(json.dumps(manifest, indent=2))
catalog.write_text(json.dumps(data, indent=2))
print("Shopify assets:", len(manifest))
