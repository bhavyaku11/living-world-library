# Living World Library

A private, portable gallery of art plates, animated scene studies, backgrounds and typography from the Yugaantar, Mood Indigo and Shopify study collections. The gallery includes its media and works without the original project folders.

## Open in a browser from anywhere

1. Open [this repository](https://github.com/bhavyaku11/living-world-library) on GitHub while signed in to an account with access.
2. Select **Code → Codespaces → Create codespace on main**.
3. When the workspace starts, open port **8765** from the **Ports** panel if the browser does not open automatically. Keep the port visibility **Private**.

The included Codespaces configuration starts the gallery automatically. Codespaces usage may incur charges beyond your allowance; stop the codespace when finished.

## Run on any laptop

Install Git and Python 3, then clone and start the library:

```sh
git clone https://github.com/bhavyaku11/living-world-library.git
cd living-world-library
python3 serve.py
```

Open **http://127.0.0.1:8765**. On Windows use `py serve.py` if `python3` is unavailable. If the port is busy, use `python3 serve.py --port 8766` and open the matching URL. The gallery requires no package installation.

## Browse and save

- **Art plates**: search and filter the three collections; open a card for its source and full media.
- **Scene recipes**: explore procedural motion, palettes and scrub controls.
- **Backgrounds**: browse Mood Indigo videos, clean frames, still layers and motion studies.
- **Fonts**: preview custom text in local font files and copy CSS for text treatments.
- Use **☆** to save references and **＋** to build a prompt. In **Saved**, export a JSON backup and import it in another browser to merge saved items and selections. Browser storage is local; it does not sync automatically.

## Study notes

Read the architecture and inventories in [docs](docs/), and [Mood Indigo background and type notes](mood-studio/README.md). Source paths in the inventories refer to the original study projects; those projects are not needed to browse the library.

## Optional source indexing and rendering

The included catalog and previews are ready to use. Reindexing is optional and requires the corresponding original project checkout. The index scripts accept source paths:

```sh
python3 index_art.py /path/to/Yugaantar/public/art
python3 index_mood.py /path/to/Mood-Indigo
python3 index_shopify.py /path/to/Shopify
python3 index_shopify_docs.py /path/to/Shopify
```

Reindexing requires Pillow for image processing; SVG conversion may require ImageMagick. On macOS, `video_thumbs.swift` can generate video frames for `index_mood.py --video-thumbs`. The optional `render_shopify.mjs` and `mood-studio/render.mjs` scripts require Node 22+, Chrome and ImageMagick. Set `CHROME_PATH` if Chrome is not in the default location.

## Rights

This is a private study library. The media and some fonts come from the source projects; their inclusion does not grant reuse or redistribution rights. Owners font files are marked TRIAL. Check permissions before using assets in another project or making this repository public.
