# Shopify shader and render notes

Read alongside [the architecture walkthrough](Shopify-Architecture.md). These notes describe the local source, not verified behavior of the live site.

## Render order

1. The R3F frame callback takes over rendering at priority 1 and advances Lenis with the same clock.
2. It clears and renders the active scene to `rtCurrent` with the scene's perspective camera. During the hero handoff it also renders Developer to `rtNext`.
3. It binds those textures to the crossfade effect. Outside the handoff, both inputs refer to the current texture and progress is zero.
4. The composer combines crossfade, overlay and SMAA. The bloom pass follows when enabled; otherwise the main pass renders to the screen. Half float render targets preserve values above one.

The render target dimensions use canvas size × renderer pixel ratio. Increasing DPR raises pixel work and memory quadratically. Resize recreates targets and disposes the old pair.

## Crossfade

The fade center is a world point. Multiply by projection × inverse camera world matrix, divide clip xy by w, then map −1…1 to 0…1. In hero mode the mask center mixes this point with the pointer by 0.1.

The shader samples current and next textures at different scaled UVs around that center. This changes apparent framing independently of camera movement. It combines aspect corrected distance, horizontal bias, repeating noise and mud normal offset into a threshold. The edge is progress minus threshold. The blend is `smoothstep(-aa, aa, edge)`, with `aa = fwidth(edge) * 10`. A narrow band around zero edge receives extra brightness for bloom. Luminance derivatives add a dark edge treatment as the two images exchange.

The shader has a nonhero branch and an `uIsFallback` branch. The current pipeline enables hero mode during handoff and does not set the fallback uniform. Some expressions use reversed smoothstep bounds; use explicitly ordered bounds and inversion when porting to another shader implementation.

## Overlay

The overlay has its own signed position. At absolute position ≥ 1 it returns the input unchanged. Otherwise it constructs a noise perturbed threshold from UV coordinates, chooses the direction from the sign, and mixes a color into the input. A narrow glow follows the threshold. Effects.tsx selects the mobile or desktop position from the active Theatre object.

## Material dissolve

On shader compilation the material wrapper adds world position and uniforms for visibility, loading visibility, time and mud normal. The combined visibility is the product of the two visibility values. Four octaves of 3D gradient noise, a radial term and mud variation determine whether a fragment survives. Fragments below `1 - combinedVisibility` are discarded. A narrow surviving band interpolates from an eightfold brightened color to the original. This affects a material's cutout and depth behavior; it does not perform a conventional alpha fade.

Standard materials preserve PBR maps and use the environment and lights. Basic materials are unlit. The wrapper selects a basic material for nonstandard materials or those with an emissive map. Check the actual material names when applying overrides.

## Points

The vertex shader adds velocity × time × speed, wraps positions into a unit box and perturbs them using three noise samples. Point size depends on view depth and a per point scale. A sinusoid controls blink alpha. The fragment shader uses distance from the point center for soft falloff. Additive blending and disabled depth writes keep overlapping motes luminous.

## Noise and environment

The CPU builds a periodic 256 × 256 texture using a seeded permutation, quintic interpolation and four octaves of gradient noise. The dissolve shader also has its own 3D FBM function. They serve different sampling spaces. The shared PMREM texture supplies image based lighting; displaying it as a background is a separate setting.

## Source map

| Effect | Local file |
| --- | --- |
| Crossfade, overlay, SMAA, bloom | `src/three/PostProcessingPipeline.tsx` |
| Material patch and 3D FBM | `src/three/DissolveMaterial.ts` |
| Point vertex and fragment shaders | `src/three/Particles.tsx` |
| Periodic texture generation | `src/three/noiseTexture.ts` |
| Animated effect parameters | `src/three/Effects.tsx` |
