# Mood Indigo: source walkthrough and original design guide

## Scope

This describes the local checkout at `Mood Indigo`. It explains the code in that checkout. It does not establish how the original live website was implemented. See the [source inventory](Mood-Indigo-Source-Inventory.md) for every source file, imports, hooks and literal asset paths, and the [CSS motion index](Mood-Indigo-CSS-Motion.md) for keyframes and selectors.

## 1. Runtime and page shell

Vite serves a React 19 application using JavaScript and JSX. The Vite config loads the React and Tailwind plugins. `index.html` supplies the root and external font links; `src/main.jsx` mounts React in StrictMode, registers ScrollTrigger, imports the global stylesheet and wraps the app in BrowserRouter. It sets scroll restoration to manual.

`App.jsx` owns the route table and the current demo user. It listens for the custom auth change event and browser storage events, resets scroll on pathname changes and renders the shared navbar. The `/register` route displays an auth overlay over the home composition. After a successful demo sign in, pending sessionStorage keys direct the user back to the intended competition, city, PR, accommodation or leader flow. The CCP routes use a client side guard.

The path aliases redirect to canonical pages. The wildcard returns home. A real deployment with BrowserRouter needs a server rewrite to `index.html` for direct route requests.

## 2. Visual language

The design combines a dark base, high contrast white display type, thick black outlines and hard offset shadows with vivid purple, pink, yellow and red. It uses illustration as a foreground layer and text as a separate interactive layer. The result resembles a graphic poster or sticker collage.

`src/index.css` imports Tailwind and defines theme colors, font roles and local font faces. Owners Black is used for large display words; Nohemi serves smaller text. Other routes choose their own display families. Several external font services are also referenced. Check licenses before using trial fonts in a new project.

The reusable techniques are a narrow type hierarchy, strong contrast, clear foreground hierarchy and carefully positioned illustrations. For an original project, choose new typography, colors, artwork and copy. A thick stroke can reduce legibility at small sizes; use it for display text and keep body text clean.

## 3. Home page layers

`HomePage.jsx` renders a fixed, full viewport video layer, a one viewport spacer, then a rounded scrolling content sheet above it. The sheet repeats `longBg` vertically at full width. It contains Emotion, Tiger, CCP intro, statistics and anthem, benefits, incentives, FAQ, testimonials and footer in that order.

### Video hero

`HeroVideo.jsx` selects laptop or mobile video on mount using a 767 px media query. The video fills the stage with object-fit cover and has muted, inline, looping playback. An IntersectionObserver pauses it out of view and attempts playback on return. Visibility, focus, page show and user interaction can retry playback. The initial choice is made on mount; a new implementation should also consider resize changes and a still poster.

The overlay uses separate semantic actions and outlined display text. A desktop title is one line; smaller screens stack words and split the year. `AnimatedHeading` uses Framer Motion opacity and y transitions with staggered delays. `BlurText` splits words or characters, uses an observer to set in-view state, and animates each span through keyframes with a per-token delay. The register button navigates to `/register`.

For a new site, prepare original wide and portrait footage, choose a safe text area in each crop, set a poster, and put text and actions above the video. Supply a pause control and respect reduced motion.

### Scroll collage and foreground art

`EmotionAndCcp.jsx` separates the guitar and spinning ornament. Desktop and mobile have different anchors and sizes. A GSAP tween spins the ornament continuously; a responsive ScrollTrigger moves the art with a scrubbed timeline. Desktop travel depends on maximum page scroll, while mobile uses viewport height. The effect kills the spin and reverts matchMedia on cleanup.

The Tiger section uses separate desktop and mobile illustrations with large cropped placement and an outlined headline. The CCP intro combines decorative stars, display type, body copy and a register action. These are composed with absolute positioning and stacking, not a 3D engine. The responsive layouts are separate compositions.

### Statistics and sound

`StatsAndAnthem.jsx` has a black banner image, three statistics, an audio element and a vinyl image button. ScrollTrigger starts a one time card reveal and number tweens. The tween updates formatted text from numeric state. The button controls audio and a repeating GSAP rotation; leaving the section pauses playback and rotation. Browser autoplay rules can reject a play request. A robust implementation should synchronize UI with actual media play and pause events.

### Benefits and incentives

`WhyAndIncentives.jsx` maps data to illustrated cards with separate mobile layouts. Card artwork and labels are independent. The section uses repeatable card wrappers and responsive sizing, while the supplied image plates provide much of the visual texture. Define card content and art role in data before positioning decoration.

### FAQ and testimonials

`FaqAndTestimonials.jsx` uses accordion state for questions. A decorative image has a GSAP rotation whose time scale reacts to scroll direction; an observer and animation frame logic limit activity. Desktop testimonials use a perspective stage and a virtual ring. Each card gets an angle, x = sin(angle) × 520, z = cos(angle) × 520 − 520 and a compensating Y rotation. Opacity, scale, stacking and pointer events depend on cosine. A frame loop eases the current angle toward a target. Drag updates the angle, release adds velocity and snaps to the nearest card. An interval advances the active card when not hovering or dragging.

Mobile uses a horizontal track with repeated slides to support wraparound. It distinguishes horizontal from vertical touch movement, calculates a centered offset and snaps with GSAP. The `mi-carousel-goto` event lets external controls request an index. A new version should provide explicit previous and next buttons, pause autoplay and avoid hiding focused content.

## 4. Navigation and menu

`Navbar.jsx` selects desktop links or the mobile `StaggeredMenu`. It changes positioning and color on the Multicities route and shows registration or a user entry depending on demo session state. The menu receives navigation and social arrays as props.

`StaggeredMenu.jsx` keeps refs for colored prelayers, the panel, icon strokes, labels and social links. A paused GSAP timeline moves the prelayers from the edge with a small stagger, then slides the panel in. Labels enter with y percentage and rotation; social links fade and rise. A separate close tween returns panels to their starting edge. Busy state and killed tweens prevent competing transitions. The toggle updates aria-expanded and the panel aria-hidden. The wrapper uses pointer-events rules so decorative layers do not block the page. Inspect focus and Escape behavior before adopting it for a new accessible menu.

## 5. Distinct route compositions

| Route | Composition and wiring |
|---|---|
| `/competitions` | Genre discovery from `competitionsData.js`; links open `/competitions/:genreId`. |
| `/competitions/:genreId` | Competition cards, team form and demo registration/submission state. |
| `/multicities` | A large travel stamp hero, moving monument strip, city stamp grid, dialog, championship, FAQ and footer. City records supply dates and competitions. The selected city is shared through context. |
| `/accommodation` | Illustrated information and booking/registration flow with responsive section layouts. |
| `/cl` | A pointer spotlight hero, decorative art, responsibility carousel, sticky perks deck and application dialog. |
| `/pr` | Programme information and PR registration interaction. |
| `/micreator` | Creator poster art composed from positioned stickers, tags, pass artwork and step cards; a popup handles application. |
| `/iap` | Video background, layered art and photo cards positioned in a scaled design coordinate system, plus an application dialog. |
| `/ccp/home`, `/ccp/task`, `/ccp/leaderboard`, `/ccp/community`, `/ccp/rewards`, `/ccp/info`, `/ccp/profile` | Protected demo portal pages with a shared responsive navigation language and local data. |

### Multicities stamp

`StampHero` builds a paper ticket with a border image, a background photograph, a title, India mark, year and register button. A repeated monument graphic forms a moving strip. The city grid maps records to stamp cards; `StampPerforatedBorder` supplies the edge treatment. A selected city opens a modal, and registration can set a pending session key before navigating to sign in. Keep a frame and image separate so each can resize independently.

### CL spotlight

`SpotlightHero` follows pointer coordinates with a requestAnimationFrame smoothing loop. A moving radial lighting layer reveals the decorated hero. The loop approaches the target until the delta is small. The rest of the page uses scroll and sticky card layouts for responsibilities and perks. A new version should provide a fixed light for touch and reduced motion, and keep text contrast independent of the spotlight.

### IAP and creator art

IAP defines a design unit `--u` based on container width and uses `absPos`, `insetPct` and rotated images to place pieces. `BG_LAYERS` and `STEPS` hold placement data. This is useful for a poster composition, but the mobile layout needs its own anchors and readable text. The creator page builds a similar collage with JSX sticker components such as `MerchTag`, `CreatorPassTicket`, `NetworkNote` and `StepSticker`. Their visual styles are part of the component, while placement is passed as coordinates.

### CCP portal and generated documents

`CcpLayout.jsx` presents a fixed desktop sidebar or a mobile bottom bar. Icons link to route paths. It also contains onboarding and a PR approval banner. Portal pages compose cards, task lists, rewards, community threads and a leaderboard from local state. `CcpProfilePage.jsx` draws ID and offer letter previews onto canvas using image layers and measured text. It exports images as blobs and constructs a PDF from the rendered letter. Font loading and long names affect fit; use a stable design coordinate system and measure before export.

## 6. Data, state and security boundary

`src/data/competitionsData.js` and `multicitiesData.js` provide local records. `avatars.js` resolves avatar assets and generates an initials fallback. `clOrnaments.js` records decorative placements. `mockSession.js` stores demo user, registrations, community and task state in localStorage. It dispatches `mi-auth-change` when the demo user changes. SessionStorage keys preserve pending flows through the registration screen.

The client guard and local token are demonstration mechanisms. Production authentication, authorization, private user data, registration integrity, rewards and document access require a trusted server and persistent storage. Avoid shipping real personal data in client seed files.

## 7. Asset and motion catalog

The gallery includes local raster images, SVGs, videos and audio from `public`. Fonts and CSV data are listed in the source rather than copied into the gallery. A video thumbnail is a still frame when available; the WebM uses a placeholder if the system cannot decode it. Open a media card to use its player. Asset names and category labels are heuristic, and rights must be checked before reuse.

Most animation lives in JSX via GSAP or Framer Motion, so the CSS keyframe index is only one part of the motion system. Inspect the component's source for timelines, observers, event listeners and frame loops. The global CSS also has responsive breakpoints, font roles, utility classes and reduced motion rules. Individual effects still need their own reduced motion review.

## 8. Build an original site with vibe coding

1. State the audience, main action, page content and mood. Choose a new visual language with a distinct palette, type hierarchy and motifs.
2. Select a scene recipe and reference plates in the gallery. Copy the brief, then describe the new art you will create or license. Do not copy the festival's title, logos, celebrity images, footage or music into the new site without permission.
3. Sketch the first viewport and the next scrolling sheet at desktop and phone sizes. Define layer roles, anchor coordinates, crop safety and text contrast.
4. Build the route shell and static content first. Compose a hero with a poster, then add media playback and reduced motion.
5. Add one motion system at a time. Use a scoped GSAP context for scroll and menus, Framer Motion for component transitions, and a frame loop only when a continuous spatial effect needs it.
6. Wire actions to typed state and routes. Keep real authorization and transactions on the server. Add focus management, keyboard controls and pause controls.
7. Review matching viewport and scroll states, including loading, reduced motion, touch and errors. Record which behavior was observed and which was inferred from source.

### Example brief

Create an original independent music archive. Use warm cream, cobalt and burnt orange with a condensed display face and a readable body face. Lead with a licensed looping studio video and an original title. Make a scrolling paper collage of instrument illustrations, a spatial album carousel and a slide menu. On phones, use a portrait video and swipeable cards. Provide still fallbacks and a clear audio toggle. Explain the layers, state and event flow before building.

## Evidence and limits

This is a source inspection of the local project. The gallery's six Mood Indigo previews are original Canvas illustrations of the techniques; they do not execute the original video, GSAP or Framer Motion implementation. The source inventory is mechanically extracted and may omit dynamically constructed paths. No comparison with the live festival website is claimed.
