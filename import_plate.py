"""Add an original or licensed local image to the gallery. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageOps
import argparse
import hashlib
import json
import shutil

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("image", type=Path)
parser.add_argument("--name", required=True)
parser.add_argument("--category", default="Other plates")
parser.add_argument("--rights", required=True, help="Source and permission or license")
args = parser.parse_args()
root = Path(__file__).resolve().parent
data = json.loads((root / "catalog.json").read_text())
with Image.open(args.image) as im:
    w, h = im.size
    thumb = ImageOps.contain(im.convert("RGBA"), (480, 320))
ident = hashlib.sha256(args.image.read_bytes()).hexdigest()[:16]
if any(p["id"] == ident for p in data["plates"]):
    raise SystemExit("This image is already in the catalog.")
ext = args.image.suffix.lower()
if ext not in {".webp", ".avif", ".png", ".jpg", ".jpeg", ".gif"}:
    raise SystemExit("Use a raster image supported by Pillow.")
target = f"plates/{ident}{ext}"
shutil.copy2(args.image, root / target)
thumb.save(root / "thumbs" / f"{ident}.webp", "WEBP", quality=82)
data["plates"].append({"id": ident, "name": args.name, "key": args.name,
    "category": args.category, "width": w, "height": h, "plate": target,
    "thumb": f"thumbs/{ident}.webp", "source": str(args.image),
    "variants": [str(args.image)], "rights": args.rights, "custom": True})
(root / "catalog.json").write_text(json.dumps(data, indent=2))
print("Added", args.name)
