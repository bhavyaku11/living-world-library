"""Regenerate the source and Theatre track indexes from the local checkout."""
from pathlib import Path
import json
import re
import sys
import os

root = Path(__file__).resolve().parent
source = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("SHOPIFY_SOURCE")
if not source:
    sys.exit("Usage: python3 index_shopify_docs.py /path/to/Shopify")
project = Path(source).resolve()
descriptions = {
    "src/App.tsx": "Canvas shell, pixel ratio, context recovery and scene portals.",
    "src/main.tsx": "React root, StrictMode and global CSS.",
    "src/hooks/useSmoothScroll.ts": "Native and Lenis scrolling, wheel detection and hash navigation.",
    "src/store/sceneStore.ts": "Scroll mapping, active scene and shared effect parameters.",
    "src/three/HeroScene.tsx": "Hero sheet, scene components and asset bindings.",
    "src/three/DeveloperScene.tsx": "Developer sheet, material overrides and scene bindings.",
    "src/three/TheatreContext.tsx": "Cached project loading, intro offset and sequence scrubbing.",
    "src/three/Camera.tsx": "Theatre camera schema, pointer gaze and projection.",
    "src/three/Light.tsx": "Named point lights and optional helper meshes.",
    "src/three/Environment.tsx": "Shared PMREM loading and scene lighting.",
    "src/three/Asset.tsx": "Texture planes, model loading, material wrapping and clip scrubbing.",
    "src/three/loaders.ts": "Renderer aware Draco, Basis and GLTF loader caches.",
    "src/three/DissolveMaterial.ts": "PBR and basic material shader patches and dissolve uniforms.",
    "src/three/noiseTexture.ts": "Periodic FBM data texture and shared texture caches.",
    "src/three/Particles.tsx": "Point geometry, vertex drift, fragment falloff and blink.",
    "src/three/Effects.tsx": "Theatre effect values routed into the scene store.",
    "src/three/PostProcessingPipeline.tsx": "Render targets, crossfade, overlay, SMAA and bloom.",
    "src/styles/global.css": "Fixed stage, viewport sizing, clipping and Lenis styles.",
    "index.html": "HTML entry and React mount.",
    "vite.config.ts": "Vite React plugin and build target.",
    "tsconfig.json": "TypeScript compiler configuration.",
    "package.json": "Runtime dependencies and local commands.",
    "package-lock.json": "Dependency lockfile.",
    ".gitignore": "Ignored generated and local files.",
}
files = [p for p in (project / "src").rglob("*") if p.is_file()]
files += [project / name for name in descriptions if "/" not in name and (project / name).is_file()]
lines = ["# Shopify source inventory", "", "Line numbers refer to the local checkout. Declarations and hook sites are indexed below; read the source for full bodies.", ""]
for p in sorted(files):
    rel = p.relative_to(project).as_posix()
    lines.extend([f"## `{rel}`", "", descriptions.get(rel, "Supporting configuration."), ""])
    if p.suffix not in {".tsx", ".ts", ".css"}: continue
    src = p.read_text().splitlines()
    lines.append(f"{len(src)} lines.")
    lines.append("")
    for n, line in enumerate(src, 1):
        if re.match(r"^(export (default |async )?(function|class|const|interface|type) |(function|class|const) [A-Za-z_])", line) or re.search(r"\b(useFrame|useEffect|useLayoutEffect|useMemo|useCallback)\(", line):
            lines.append(f"- {n}: `{line.strip()[:150]}`")
    lines.append("")
lines.extend(["## Public assets", "", "The seven visual assets are in the gallery. Decoder files under `public/basis` and `public/draco` are runtime infrastructure. Theatre JSON is indexed separately.", ""])
for p in sorted((project / "public").rglob("*")):
    if p.is_file(): lines.append(f"- `{p.relative_to(project)}` ({p.stat().st_size:,} bytes)")
(root / "docs/Shopify-Source-Inventory.md").write_text("\n".join(lines) + "\n")

lines = ["# Shopify Theatre timeline index", "", "Each row lists the serialized property track, number of keys and first and last key positions. Values and Bezier handles remain in the linked JSON files. Some saved objects are not mounted by the current scene components.", ""]
for p in sorted((project / "public/assets/theatre").glob("*.json")):
    data = json.loads(p.read_text())["sheetsById"]["Scene"]["sequence"]
    lines.extend([f"## {p.name}", "", f"[Full state](../shopify/timelines/{p.name}) · length {data['length']} · subunits {data['subUnitsPerUnit']}", ""])
    for obj, entry in data["tracksByObject"].items():
        lines.extend([f"### {obj}", "", "| Property | Keys | Position range |", "| --- | ---: | --- |"])
        for track in entry.get("trackData", {}).values():
            keys = track.get("keyframes", [])
            span = f"{keys[0]['position']}–{keys[-1]['position']}" if keys else "none"
            label = track.get("__debugName", "").replace("|", "\\|")
            lines.append(f"| `{label}` | {len(keys)} | {span} |")
        lines.append("")
(root / "docs/Shopify-Timeline-Index.md").write_text("\n".join(lines) + "\n")
