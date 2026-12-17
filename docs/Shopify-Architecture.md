# Shopify clone antigravity: architecture and design study

## Scope

This describes the local checkout at `Shopify clone antigravity`. It is a two scene WebGL recreation. The source contains comments describing Shopify's Winter 2026 implementation; those comments are not independent evidence of the live site. No live site comparison was performed. A separate older checkout called `Shopify clone` uses different hero and artwork components; do not assume its behavior applies here.

See [the source inventory](Shopify-Source-Inventory.md) for every source file, [the timeline index](Shopify-Timeline-Index.md) for the serialized tracks, and [the shader notes](Shopify-Shader-Notes.md) for render order and equations. The original timeline JSON is available in `shopify/timelines/`. The gallery's asset viewer displays individual assets with its own neutral lighting; it does not reproduce the full scene or its camera.

## 1. Page and render layers

There is one React root and one fixed full viewport React Three Fiber canvas. A 610vh document shell provides the scroll distance. CSS fixes the canvas to the viewport, clips overflow and allows vertical touch panning. The rest of the apparent page is rendered inside WebGL. There is no text or navigation UI implemented in the scene shell. For a new site, place readable HTML headings and controls over the canvas.

The canvas disables renderer antialiasing and requests a high performance GPU. Device pixel ratio is capped at 2 and further bounded by a 3840 pixel maximum dimension, with a floor of 1. A ResizeObserver and resolution media query update it. Context restoration resets decoder, environment and shared texture caches and remounts the canvas.

Inside the canvas, two React portals populate separate Three scenes. Each scene gets its own camera, environment, lights, particles, effects and assets. One render pipeline owns rendering, rather than two independent canvases. Scene composition is controlled by Theatre.js state and the GLB files.

## 2. Scroll and time

`sceneStore.ts` computes metrics from scroll distance S, viewport height H and maximum scroll M. The actual constants are transition start 0.4H, handoff 1.75H, and document height 610vh. Some comments mention 1.9H; use the constants.

- Hero sequence position = 1 + clamp(S / 1.75H) × (2.667 − 1).
- Between 0.4H and 1.75H, transition progress = (S − 0.4H) / 1.35H. Developer sequence moves from 0.60 to 1.15 during that interval.
- After 1.75H, Developer moves from 1.15 to 5.40 over the remaining scroll range. The active scene changes to Developer at the handoff.
- The hero intro adds a separate offset from −1 to 0 over five seconds with cubic ease out, after 100ms. Direct Developer entry skips it. The timeline position remains based on current scroll.

`useSmoothScroll.ts` uses native scroll on widths up to 768px. Desktop uses Lenis, fed by the render loop's RAF. It measures the first wheel events to choose a shorter duration for high frequency input. Native scroll and Lenis both update the same store; equal metrics are skipped. Hash navigation targets the handoff. The path check also recognizes /developer on initial load.

`TheatreContext.tsx` fetches each project state once per name and URL, including across StrictMode remounts. A sheet binds named objects to authored keyframes. Desktop subscribes directly to sequence position; touch devices ease toward the target in a scheduled frame loop. The intro and scroll update the same sequence, so their offsets must be coordinated.

## 3. Scene composition

`HeroScene.tsx` loads a compressed GLB and a KTX2 background plane. `DeveloperScene.tsx` loads its own GLB and background plane. Both use the same component types with different saved values. Hero and Developer each have a camera, two point lights, environment, particles and effects. The Developer material overrides recolor a named foreground material and a layering material when its theme flag is enabled.

`Asset.tsx` chooses a texture plane or GLTF model from the extension. It binds transforms, material properties, visibility and responsive mode to a Theatre object. Cover and contain scale against aspect ratio; position x/y and scale are adjusted together. The model loader wraps each distinct material once, loads overrides, and builds an AnimationMixer. A clip can loop or be scrubbed using progress × duration. Loading visibility eases in over 400ms. Cleanup releases owned resources and stops the mixer.

`loaders.ts` configures Draco for compressed meshes and Basis transcoding for KTX2. `Environment.tsx` loads a shared PMREM texture, sets scene environment intensity and rotation, and optionally displays it as the background. A background plane can still cover that environment. Point lights in `Light.tsx` are controlled by named Theatre values.

## 4. Camera and pointer

`Camera.tsx` reads position, target, FOV, rotation and gaze from Theatre. Pointer coordinates are normalized to −1…1. The camera computes bounded pan and tilt, eases them with 1 − (1 − smoothness)^(min(delta, 0.1) × 60), then rotates the target-to-camera direction while preserving distance. It looks at the target and applies any rotation offset. Resize updates projection without replacing the animated FOV. This is a camera effect; changing the transition UV zoom changes a different layer.

## 5. Portal, dissolve and post processing

`PostProcessingPipeline.tsx` renders the active scene into a half float target. During the hero transition it also renders Developer into a second target. The hero fade center is projected from world space through the camera projection and view matrix into UV space. The crossfade shader combines aspect corrected distance, horizontal bias, repeating noise and mud normal samples into a threshold. It samples both targets, blends around the threshold using derivatives for edge smoothing, and boosts a narrow edge for bloom. UV scaling creates apparent movement independently of camera motion. The shader also contains a fallback branch; the current pipeline does not set its fallback uniform.

The overlay shader uses a separate noise threshold and signed position to sweep a color across the frame. Effects.tsx transfers the active scene's animated fade center, darkening, overlay and bloom values into the store. The pipeline runs SMAA and bloom through a composer; bloom can be disabled in store settings. Order matters: render targets first, composite and overlay, then bloom. A high dynamic range target retains bright edge values.

`DissolveMaterial.ts` patches standard and basic Three materials through onBeforeCompile. It supplies world position, visibility, loading visibility, time and a mud texture. Four octaves of 3D FBM and a radial term determine a threshold; fragments below it are discarded and a narrow surviving edge is brightened. Standard materials retain PBR maps; basic materials are unlit. Visibility is a cutout, not ordinary opacity. Check shadow, depth and color handling when porting a shader.

## 6. Particles and textures

`Particles.tsx` creates a shared buffer geometry with up to 1,000 random positions, velocities, phases and size scales. Its vertex shader wraps drifting coordinates, samples turbulence and sizes points by view depth. The fragment shader softens the point edge. Additive blending, disabled depth writes and blink uniforms produce light motes. The active count uses draw range; the saved timeline controls settings. Source randomness is not seeded.

`noiseTexture.ts` builds a deterministic 256 × 256 repeating texture using periodic gradient noise and four FBM octaves. It also caches mud normal, white and flat normal textures. Periodicity matters at texture boundaries. Resetting caches disposes GPU resources.

## 7. Study assets

The library contains two GLB models and five textures: the hero and developer backgrounds, colored foreground, mud normal and studio environment. The PMREM file is a packed environment atlas; the viewer shows its raw 2D representation. KTX2 color and orientation depend on usage and renderer settings. The viewer's neutral lights and default model pose differ from the project scene. The two Theatre JSON files are in `shopify/timelines/`; they include objects that are not mounted by the current scene code.

The Draco and Basis files are decoder infrastructure, not artwork. Treat all copied art as local study references and obtain rights or create new assets for new work.

## 8. Build an original experience together

1. Choose a new subject and user action. Sketch two distinct scenes and define their camera, focal point, visual hierarchy and mobile crops. Make original or licensed models, textures and environment maps.
2. Start with a semantic HTML shell, a static poster and a usable reduced motion mode. Choose whether 3D is necessary for the experience.
3. Set up one canvas and one scene first. Define named objects and a timeline for camera, light, material and asset transforms. Use a predictable mapping from scroll to timeline time.
4. Add the second scene and render targets. Prototype a simple blend before adding noise, a projected center and a luminous edge. Budget pixel ratio, target size and draw calls.
5. Add a material dissolve and particles only where they help the story. Use seeded data for repeatability, and pause expensive rendering when hidden or reduced motion is requested.
6. Review at matching viewport and scroll positions. Check brightness, framing, focal point and clipping independently of pointer motion. Inspect touch, direct links, loading, context loss and fallback behavior.

## Evidence and limits

The architecture and timing above come from source inspection. Gallery asset previews were rendered locally with Three.js and neutral lighting. The six scene recipes are original Canvas illustrations of the techniques; they do not run the project's shaders. The local project has no explicit reduced motion handling or static fallback in the inspected shell. Full visual fidelity to the live Shopify site has not been established.
