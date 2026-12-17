# Mood Indigo backgrounds and typography

Open the library at http://127.0.0.1:8765 and choose **Backgrounds** or **Fonts**. Search by page, font name or `motion`; use the category menu to narrow the results. Click a card to view its source and download the file. The Fonts tab lets you change the specimen text and copy CSS for a treatment.

## Backgrounds

The catalog contains 49 entries: six original source videos, 36 still images or layers, five exported motion studies and two desktop frames. The Home and Competitions desktop frames are clean stills extracted from the videos, with the Competitions frame cropped to a desktop composition. The videos themselves retain their original dimensions and duration.

The six videos cover Home desktop and mobile, Competitions, Accommodation, and Indigo Art Project desktop and mobile. The other page entries cover background sheets, textures and individual layers for Multicities, Public Relations, Contingent Leader, MI Creator, CCP Portal and Registration. The five motion studies illustrate the moving city strips, spotlight and scroll driven sheets using source layers. They are six second reconstructions, not recordings of the original site. Hover or focus a video card for a preview; open it for playback controls.

The source media is separated from the site's HTML headings, buttons and interface rules. Decorative borders, line art and lettering printed inside the original artwork remain part of the artwork. Some stills are individual layers and need other layers to reproduce the composed page. The catalog records original asset names in `backgrounds.json`.

`compose.js`, `compose.html` and `motion-sources.json` describe the motion studies. `render.mjs` is the local Chromium rendering script. The exported WebM files and their posters are in `motion/`; extracted frames are in `stills/`.

## Typography

`fonts.json` lists 36 font entries, including the five Owners and three Nohemi local faces. Google Fonts and Fontshare files and the project’s local faces are stored in `fonts/`; `fonts.css` includes local face definitions and Unicode subsets. A card's download is one font file, while the stylesheet and font directory contain the other weights and subsets. `type-effects.js` records 15 editable CSS treatments inspired by the source styles, including the Home outline and Competitions stacked shadow. These are scalable approximations of the original sizes and shadows.

The Owners files in the source are marked **TRIAL**. Verify the license for Owners, Nohemi and any other font before using or redistributing it. Provider URLs and local source names are recorded per entry. Original artwork and videos are study references; obtain permission or create original replacements for a new site.
