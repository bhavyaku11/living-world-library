"""Index Mood Indigo's local artwork and media. Pillow is required."""
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import tempfile
import os

parser = argparse.ArgumentParser()
parser.add_argument("project", type=Path, nargs="?", default=os.environ.get("MOOD_INDIGO_SOURCE"))
parser.add_argument("--video-thumbs", type=Path, help="Directory of <filename>.png frames")
args = parser.parse_args()
if not args.project:
    parser.error("provide the Mood Indigo project directory")
root = Path(__file__).resolve().parent
catalog = root / "catalog.json"
data = json.loads(catalog.read_text())
data["plates"] = [p for p in data["plates"] if p.get("collection") != "Mood Indigo"]
image_ext = {".webp", ".png", ".jpg", ".jpeg", ".svg", ".avif"}
video_ext = {".mp4", ".webm"}
audio_ext = {".mp3", ".wav", ".ogg"}

def category(name, ext):
    n = name.lower()
    if ext in video_ext | audio_ext or "hero" in n: return "Mood Indigo · Hero & media"
    if any(k in n for k in ("city", "cities", "stamp", "monument", "india", "kerela", "raipur", "powai")): return "Mood Indigo · Cities"
    if any(k in n for k in ("avatar", "guest", "team", "raina", "prajakta", "khushi")): return "Mood Indigo · People"
    if any(k in n for k in ("logo", "star", "guitar", "shur", "spiral", "tiger", "illustration", "leafy", "torch", "arrow")): return "Mood Indigo · Artwork"
    if any(k in n for k in ("bg", "background", "long", "banner", "part", "texture")): return "Mood Indigo · Backgrounds"
    return "Mood Indigo · Portal assets"

def placeholder(name, kind):
    im = Image.new("RGB", (480, 300), "#24204c")
    d = ImageDraw.Draw(im)
    for i in range(35):
        x = 30 + i * 12
        h = 20 + int(70 * abs(__import__("math").sin(i * .43)))
        d.rounded_rectangle((x, 135-h//2, x+6, 135+h//2), radius=3, fill="#c5a7ff")
    d.text((24, 245), kind.upper() + " / " + name[:40], fill="#f3eaff")
    return im

files = sorted((args.project / "public").rglob("*"))
for p in files:
    ext = p.suffix.lower()
    if not p.is_file() or ext not in image_ext | video_ext | audio_ext: continue
    name = re.sub(r"-[A-Za-z0-9_-]{8}$", "", p.stem).replace("_", " ").strip() or p.stem
    key = p.relative_to(args.project).as_posix()
    ident = hashlib.sha256(("Mood Indigo/" + key).encode()).hexdigest()[:16]
    kind = "video" if ext in video_ext else "audio" if ext in audio_ext else "image"
    target = f"plates/{ident}{ext}"
    shutil.copy2(p, root / target)
    preview = None
    try:
        if ext == ".svg":
            with tempfile.TemporaryDirectory() as tmp:
                png = Path(tmp) / "preview.png"
                subprocess.run(["magick", "-background", "none", str(p), "-thumbnail", "480x320", str(png)],
                    check=True, capture_output=True)
                with Image.open(png) as im: preview = im.convert("RGBA")
        elif kind == "image":
            with Image.open(p) as im: preview = ImageOps.exif_transpose(im).convert("RGBA")
        elif kind == "video" and args.video_thumbs:
            frame = args.video_thumbs / (p.name + ".png")
            with Image.open(frame) as im: preview = im.convert("RGBA")
    except (OSError, subprocess.CalledProcessError, FileNotFoundError):
        pass
    width, height = preview.size if preview and kind == "image" else (0, 0)
    if preview:
        thumb = ImageOps.contain(preview, (480, 320))
    else:
        thumb = placeholder(name, kind)
    thumb.save(root / "thumbs" / f"{ident}.webp", "WEBP", quality=82)
    data["plates"].append({"id": ident, "name": name.title(), "key": p.stem,
        "category": category(name, ext), "width": width, "height": height,
        "plate": target, "thumb": f"thumbs/{ident}.webp", "source": key,
        "variants": [key], "custom": True, "collection": "Mood Indigo", "media": kind,
        "rights": "Local Mood Indigo study reference; confirm rights before reuse."})
catalog.write_text(json.dumps(data, indent=2))
print("Mood Indigo entries:", sum(p.get("collection") == "Mood Indigo" for p in data["plates"]))
