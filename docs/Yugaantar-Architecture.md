# Yugaantar: source walkthrough and original design guide

## Scope

For individual CSS animations and their selectors, see the [CSS motion index](CSS-Motion-Index.md).

This describes the local checkout at `Yugaantar`. It is a recreation of a festival site. The implementation below is evidence from this checkout; it does not establish how the original live website was built. The accompanying [file inventory](Source-Inventory.md) lists every source file, its imports and declared symbols. Decorative artwork is stored separately in the gallery. The 1,417 files under `public/art` include responsive sizes and formats; the catalog groups them into 258 logical plates. This grouping is based on filenames and may combine variants or leave some related pieces separate.

## 1. The application shell

The stack is Next.js 16, React 19, TypeScript, Tailwind 4, GSAP, Leaflet and Phosphor icons. The App Router resolves a URL to a page. The root layout imports global CSS, preloads local fonts, sets metadata and viewport colors, then wraps all pages in `DemoProvider`. The shell adds `RouteProgressLine`, `Nav`, the page content, `Footer`, `FestPassNudge`, `CartDrawer` and `CursorStar`. Navigation uses Next links and shared button styles. The cursor effect is a separate pointer driven animation; keyboard interaction remains through the actual links and buttons.

Global tokens define the dark navy background, pale text, lime primary, cyan secondary accent, gold and paper surfaces. Font roles distinguish display, HUD, body and custom print. `globals.css` imports Tailwind and `src/styles/yugaantar.css`; the latter is a large minified collection of scene selectors, responsive rules, transitions and keyframes. Many component class names are hooks for those rules. The pixel look comes from square geometry, stepped edges, image rendering choices, the font hierarchy and illustrated assets together.

`Button.tsx` maps variant and size to classes and supplies button and link wrappers. `ArtImage.tsx` constructs width descriptors and selects AVIF or WebP with a picture element. Explicit dimensions reserve layout space. `SectionChrome.tsx` supplies headings, date labels, arrows, dividers and edge treatments. `PageSky` and `AppPageFrame` reuse sky decoration, heading areas and content framing on inner routes.

## 2. Home page assembly

`src/app/page.tsx` reads event and schedule JSON, derives counts and renders these sections in order:

| Section | What it draws | How it connects |
|---|---|---|
| Hero | Layered landscape, logo, text and calls to action | Schedule labels come from the page; sign in state selects Register or Dashboard. |
| Star Night | Stage scene, act name and playback controls | A controller receives act changes; a custom event can request an act from another section. |
| About | Paper section, headings, statistics and type treatment | Counts come from the page; scoped GSAP timelines reveal text and counters. |
| Featured Events | Illustrated sky, cards, progress and event links | Event records become cards. Desktop scroll drives the track; mobile uses a horizontal track. |
| Days | Map like landmarks and day cards | Schedule day metadata links to the schedule view. |
| Pro Shows | Show illustrations and fireworks | Section motion and canvas effects frame links to relevant content. |
| Sponsors | Sponsor marks and calls to action | Shared headings and responsive layouts organize the marks. |
| FAQ | Expandable questions | Native details elements hold content; GSAP animates measured opening and closing. |

## 3. Hero: every visual layer and its motion

`HeroSection.tsx` separates `HeroBackdrop` from the semantic copy. Its `HeroLayerSpec` holds an id, art name, intrinsic size, landscape anchor and width, optional portrait anchor and width, bob duration, flip and optional waterfall or petal details. Coordinates are percentages in a designed stage, not a single fixed screenshot. CSS custom properties such as `--lx`, `--ly`, `--lw`, `--px`, `--py`, `--pw` and `--r` carry those values into the layout.

The stack includes:

1. **Sky and stars:** a sky background and `Ambient` canvas. Seeded positions keep stars stable through redraws.
2. **Moon:** a distant disk with a separate inner treatment; depth is low.
3. **Horizon:** `FAR_LAYERS` holds the horizon and distant islands. Their sizes and placements establish scale.
4. **Lake:** the lake surface and `hp-mirror` reuse scene pieces as reflections. The castle and selected middle layers have reflected copies.
5. **Castle and islands:** `HeroCastle`, `HeroIsland`, `SIDE_LAYERS` and `MID_LAYERS` assemble transparent images. Some islands bob; waterfall spans and petal spans sit inside their parent.
6. **Clouds and veils:** sky named layers are separated from other middle layers; some are mirrored. Their relative movement adds depth.
7. **Foreground:** cliff pieces, grass and blooms cover the lower frame. Sparkles and a flock provide small moving cues.
8. **Copy:** the logo picture, shine mask, kicker, rules, edition, registration and event links, and schedule link occupy a separate high stacking layer.

The count of visible nodes is larger than a fixed count of art plates because reflections, repeated flowers and decorative spans are separate nodes. A picture chooses an appropriate AVIF or WebP width using `srcSet` and `sizes`. Landscape only pieces may be hidden in portrait. `LAND_MQ` requires at least 640 px and a 5:4 aspect ratio.

The layout effect measures copy, logo, lake and cloud bounds. Resize observers and font readiness update CSS variables so content avoids the art. The scroll timeline pins the section for about 0.7 viewport heights, scrubs with a 0.4 second smoothing setting, and applies `SCROLL_DELTAS` to individual targets. Deltas are scaled by viewport width or height. Reflected children subtract the far plane movement because their parent already moves. On a fine pointer, `quickTo` shifts planes by normalized pointer x times each plane's depth. The effect is conditional on motion preference and cleaned up with its observers and timeline context.

To recreate the principle: draw original transparent planes, define their common coordinate system, compose the still frame, then assign small far and larger near motion. Keep copy independent. Set scroll start and end from the same anchor and check identical scroll offsets at each viewport size.

## 4. Ambient canvas and small effects

`AmbientCanvas.tsx` seeds stars and fireflies using Mulberry32. Stars vary size, color, phase and speed; a sine wave changes alpha. Fireflies oscillate around anchors and can avoid text rectangles. Meteors use a short lived trajectory and fading tail. The canvas measures its host and handles coarse pointers and reduced motion. A single animation frame loop draws the particles for each mounted instance. `Sparkles` supplies smaller decorative accents.

`lib/gsap-helpers.ts` registers ScrollTrigger, SplitText and Physics2DPlugin on the client. It provides scoped reveal helpers: clip a wipe, stagger elements, spread cards, count numbers and split headlines into masked lines. The shared IntersectionObserver marks offscreen elements with `data-off`, allowing CSS to pause decorative animation. Do not assume a helper is used everywhere just because it is registered.

## 5. Ordered edge mask

`DitherEdge` in `SectionChrome.tsx` constructs an SVG mask from column order `[0,4,2,6,1,5,3]`, row thresholds `[1,3,5,7]` and row shifts. It emits 8 px rectangles inside a 56 by 32 tile, encodes the SVG as a data URI and repeats it horizontally with CSS mask properties. A surface color fills the visible cells. The paper variant instead uses a gradient. This creates a crisp boundary without a shader or a large bitmap.

For a new visual style, choose a cell size and threshold pattern that match the art. An ordinary alpha gradient may be more appropriate for a soft photographic composition.

## 6. Star Night: photo, matte and WebGL

`StarNightSection.tsx` owns React state for act selection, playback and fallback. It mounts `mountHouseLights` with a stage element, canvas, responsive mode and callbacks. It listens for `yugaantar:starnight-act` to accept external selection. Still pictures have separate wide and narrow variants. Reduced motion or a failed renderer uses the still path.

`mountHouseLights.ts` loads photo and aligned matte textures for both acts, plus props such as brick, truss and stool. It requests WebGL2 with antialiasing and depth disabled, compiles a vertex and fragment shader, and renders a full screen triangle. The renderer caps DPR at 2. Uniforms carry stage dimensions, photo rectangle, fade, spotlight, beam arrays, color palettes, noise and animation state.

The fragment shader converts fragment coordinates to CSS pixel coordinates, then to photo UVs. The matte identifies the subject. A distance field and smoothstep create the spotlight; exposure wash, tint and a dark background compose the photo. Offset matte samples generate rim light. Beam directions use sine and cosine; each beam uses along and perpendicular distances, width growth, noise and exponential attenuation. The matte suppresses beams behind the subject. Additional texture and color terms produce haze, rim and stage props. A seeded multiscale noise texture supplies variation.

The controller maintains rig state and drives it with GSAP timelines. It handles act switching, intro, light movement, pointer lean, playback, hover and touch pauses. Intersection observers bind active listeners only when the stage is relevant. The renderer updates uniforms from state rather than rebuilding the shader on every frame. A new project can use simpler CSS gradients first; choose WebGL when the masking and per pixel lighting justify it.

## 7. Featured cards and day scenes

On desktop, `FeaturedEventsSection` measures the visible window and card gap, calculates how many cards fit, then sets a scroll area height from remaining pages times the card step. A scrubbed timeline translates the horizontal track. Separate cloud groups move at different rates. Refresh recalculates widths; progress drives the indicator. The mobile branch uses a horizontal scroller, entrance reveals and pointer appropriate behavior. Cards link to event detail routes, while the data supplies category, title and other facts.

`DaysSection` composes a ground plate, landmark sprites, stars, labels and linked day cards. GSAP animates the signpost and land on entry. `ProShowsSection` includes a seeded canvas fireworks effect and scene entrance timelines. `SponsorsSection` and `FaqSection` share section chrome; FAQ closing uses a measured body height and kills competing tweens. Their CSS is in the shared scene stylesheet rather than in a separate component stylesheet.

## 8. Ferris wheel and leaderboard

`FerrisWheelScene` in `LeaderboardView.tsx` separates wheel art, light art, stand, fairground base and cabins. It stores one angle in `angleState` and writes `--fw-turn` to rotor and cabin elements. CSS uses the shared angle to place or rotate pieces; cabin content stays upright. The stand does not rotate. GSAP animates the angle toward a board dependent target and staggers label opacity. A waiting, armed and live phase controls the entrance; the reduced motion path snaps to the final pose. The selected board determines the visible labels and the appropriate rider content.

For a general wheel, put cabin i at angle theta + 2πi/N, with x = cx + r cos(angle) and y = cy + r sin(angle). Rotate the wheel and counter rotate cabin contents about their own anchors. Choose a single phase source so the artwork and labels stay aligned.

## 9. Merchandise and curved printing

`src/data/merch.ts` describes product slugs, prices, views, source widths, frame dimensions, normalized view rectangles, name placement and movement type. The index and detail routes use these records. `MerchProductClient` owns view choice, size, name and cart interaction. `MerchStage` layers a photo, cloud base and optional print. `MerchNamePrint` fits the text using measured widths and repeats the fit after fonts load.

The mug overlay loads world, HUD and sign textures into an offscreen canvas. A time based offset scrolls the texture; a small hopping element is drawn into it. For each narrow visible screen column, the code estimates the angle on a calibrated cylinder, converts that angle to a wrapped texture coordinate and draws a slice. Cosine terms adjust vertical position, apparent height and opacity. Parameters differ by view. This is a calibrated 2D projection over a photo, not a full 3D mesh. `BadgeLiveOverlay` supplies a separate live effect. `MerchSky` provides storefront clouds and detail atmosphere; the orders scene has a fireworks loop.

## 10. Illustrated campus map

`CampusMapView` frames the route. `CampusMapClient` owns the view, day, time, search, filters, selected place and panels; the Leaflet module is dynamically imported without SSR. `map.generated.json` provides per view art states, places and graph data; `ponds.json` supplies pond data. `sun-light.ts` normalizes places and rooms and computes lighting state from time and the campus location. It calculates solar elevation, finds horizon crossings and maps the result to day, golden, dusk and night. The map chooses matching artwork and resolution. Walking times come from a graph, not straight line distance.

`CampusMapLeaflet` uses `L.CRS.Simple`, because the illustrated map is not a geographic tile basemap. Art coordinates are mapped to Leaflet coordinates. Image overlays supply the scene; markers, labels, SVG outlines, route endpoint markers and a location marker are separate layers. The engine fits the visible area around panels, clamps bounds and moves the camera to selected places. After zoom or resize it recalculates labels, using collision candidates and optional leader lines. It can load higher resolution art at zoom. The client calls engine methods to update selection, light, routes and home view; the engine reports zoom and taps back. The component removes listeners, observers and the map on teardown.

## 11. Routes, data and state

| Routes | Main wiring |
|---|---|
| `/` | Home section composition and counts from events and schedule. |
| `/events`, `/events/[slug]` | Event list filters and detail view; static slugs, metadata and not-found handling. Registration uses demo state. |
| `/schedule` | Day selection over schedule slots; links to events and venues. |
| `/map` | Schedule input to the map client and illustrated map engine. |
| `/leaderboard` | Local standings and top performers feed the wheel and rankings. |
| `/merch`, `/merch/[slug]`, `/merch/orders` | Product data, stage views, cart and local orders. |
| `/auth`, `/account`, `/dashboard` | Demo sign in, profile and account overview. |
| `/pass`, `/pass/share` | Pass purchase state, card visuals, QR and seat sharing. |
| `/xp` | XP display, reward stock and redemption interactions. |
| `/playercam` | Camera or selfie interaction and illustrated moving scene. |
| `/report` | Report form and local submission state. |
| `/about`, `/contact`, `/guidelines`, `/dos-and-donts`, `/privacy`, `/terms`, `/refunds`, `/shipping` | Shared information page renderer over local page data. |

`DemoProvider` owns typed user, registration, pass, cart, order, XP and report state. Its persistence helper writes a localStorage snapshot under `yugaantar_2026_demo_v1`; `useDemo` exposes actions to consumers. This is a browser demonstration, not server authentication, a payment processor or a secure ticket authority. A production version would need server side authorization, trusted transactions and durable storage.

## 12. How the parts connect

The usual flow is local data → route → view props → semantic markup → CSS classes and art URLs. A client component attaches an effect to its own DOM refs. GSAP, Canvas or WebGL updates transforms or pixels; state changes remain in React or the scene controller. User controls dispatch actions to the owning state, and callbacks synchronize the visual scene. Each effect must release its listeners, timelines, animation frames and graphics resources.

The art directory is not a component library by itself. Many files are the same plate at several widths or formats. The gallery stores one representative per filename group, thumbnails, the original file list and source paths. Related props, mattes and backgrounds still need to be assembled in the correct coordinate system. A matte must match its photo exactly.

## 13. Build a new world with vibe coding

1. Write the audience, primary action, content and constraints in plain language. Pick a distinct concept and three visual motifs.
2. Choose gallery references for their techniques. Use the selection tray to make a prompt, then add the actual product brief. Create original or licensed artwork for the new concept.
3. Ask the coding agent for a scene contract: layer role, dimensions, anchors, responsive placement, stacking, motion range, and fallback. Start with a static first viewport.
4. Build the route shell and real interactions. Add one complete scene before expanding the design system.
5. Add motion in layers: CSS loops, scoped scroll timelines, then Canvas or GPU effects only where needed. Make reduced motion a finished composition.
6. Review the rendered desktop and phone views at the same scroll positions. Check text contrast, loading, clipping, keyboard focus, touch controls and performance. Fix the composition before adding more effects.
7. Record the asset sources and rights. Never use a festival logo, person photo or merch print merely because it appeared in a reference library.

### Example brief

Build an original astronomy archive for students. The primary action is searching observations. Use deep teal, warm ivory and copper, with an editorial type system. Compose a night observatory from an original sky, distant ridge, dome and foreground railing. Move the ridge slowly and the railing farther during a short scroll. Keep the search field independent and visible. Use a small canvas star field with a still reduced motion mode. Make the mobile composition portrait specific. Explain the layer coordinates and event flow before implementing the scene.

## Evidence and limits

The walkthrough is based on source inspection of the local checkout. It does not establish pixel equivalence to the external website or report a live browser comparison of that website. The gallery previews are original procedural illustrations of techniques, not copies of the original renderers. Source inventory import and symbol extraction is mechanical and can omit dynamically constructed relationships. Review the linked source for exact behavior.
