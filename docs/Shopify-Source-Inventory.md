# Shopify source inventory

Line numbers refer to the local checkout. Declarations and hook sites are indexed below; read the source for full bodies.

## `.gitignore`

Ignored generated and local files.

## `index.html`

HTML entry and React mount.

## `package-lock.json`

Dependency lockfile.

## `package.json`

Runtime dependencies and local commands.

## `src/App.tsx`

Canvas shell, pixel ratio, context recovery and scene portals.

136 lines.

- 13: `function computeDpr(width: number, height: number): number {`
- 27: `export function App() {`
- 41: `const updateDpr = useCallback((w: number, h: number) => {`
- 45: `useEffect(() => {`

## `src/hooks/useSmoothScroll.ts`

Native and Lenis scrolling, wheel detection and hash navigation.

154 lines.

- 10: `function detectHighFrequencyScroll(): Promise<boolean> {`
- 39: `function getMaxScroll(): number {`
- 46: `function syncScroll(scrollY: number) {`
- 55: `function getDeveloperAnchorScrollY(): number {`
- 59: `export function useSmoothScroll() {`
- 61: `useLayoutEffect(() => {`
- 76: `useEffect(() => {`

## `src/main.tsx`

React root, StrictMode and global CSS.

10 lines.


## `src/store/sceneStore.ts`

Scroll mapping, active scene and shared effect parameters.

170 lines.

- 5: `export interface BloomSettings {`
- 20: `export const HERO_TRANSITION_START_VH = 0.4;`
- 21: `export const HERO_SECTION_END_VH = 1.75;`
- 22: `export const TOTAL_TRACK_HEIGHT_VH = 610; // maxScroll = 510vh (5.1 * vh)`
- 24: `export const HERO_T_START = 1.0;`
- 25: `export const HERO_T_END = 2.667;`
- 26: `export const DEV_T_PORTAL_START = 0.6;`
- 27: `export const DEV_T_HERO = 1.15;`
- 28: `export const DEV_T_END = 5.4;`
- 30: `export interface DualScrollMetrics {`
- 38: `export function computeDualScrollMetrics(`
- 93: `function getInitialSectionFromUrl(): 0 | 1 {`
- 121: `const initialSection = getInitialSectionFromUrl();`
- 123: `export const useSceneStore = create<SceneState>()(`

## `src/styles/global.css`

Fixed stage, viewport sizing, clipping and Lenis styles.

61 lines.


## `src/three/Asset.tsx`

Texture planes, model loading, material wrapping and clip scrubbing.

608 lines.

- 18: `function disposeOwnedTextures(mat: THREE.Material): void {`
- 36: `function computeResponsiveScale(mode: string, aspect: number): number {`
- 48: `function sanitizeAnimKey(name: string): string {`
- 55: `function easeInOutQuad(t: number): number {`
- 59: `function animateLoadingVisibility(`
- 86: `export interface MaterialOverride {`
- 99: `export function Asset({`
- 133: `const applyValues = useCallback((vals: any) => {`
- 181: `const baseSchema = useMemo(`
- 211: `useEffect(() => {`
- 243: `useEffect(() => {`
- 255: `useFrame((state) => {`
- 262: `const handleLoaded = useCallback(() => {`
- 307: `function TextureAsset({`
- 319: `useEffect(() => {`
- 358: `useEffect(() => {`
- 382: `useEffect(() => {`
- 416: `function ModelAsset({`
- 431: `useEffect(() => {`
- 556: `useEffect(() => {`
- 587: `useFrame((_, delta) => {`
- 592: `useEffect(() => {`

## `src/three/Camera.tsx`

Theatre camera schema, pointer gaze and projection.

218 lines.

- 7: `const HALF_PI = Math.PI * 0.5;`
- 8: `const DEFAULT_GAZE = 0.5;`
- 9: `const PAN_BOUNDS: [number, number] = [-0.1, 0.1];`
- 10: `const TILT_BOUNDS: [number, number] = [-0.1, 0.1];`
- 25: `export function Camera({`
- 70: `useEffect(() => {`
- 91: `useEffect(() => {`
- 145: `useFrame((_, delta) => {`
- 193: `useEffect(() => {`
- 204: `useEffect(() => {`

## `src/three/DeveloperScene.tsx`

Developer sheet, material overrides and scene bindings.

81 lines.

- 9: `const THEATRE_STATE_URL =`
- 12: `const CAMERA_DEFAULT_POS: [number, number, number] = [0, 0, 4];`
- 13: `const LIGHT_1_DEFAULT_POS: [number, number, number] = [-0.5, 0, 0.5];`
- 14: `const LIGHT_2_DEFAULT_POS: [number, number, number] = [0.5, 0, 0.5];`
- 20: `export const ENABLE_DEVELOPER_COLOR_THEME = true;`
- 22: `const DEVELOPER_COLOR_OVERRIDES: Record<string, MaterialOverride> = {`
- 33: `const DEVELOPER_ASSETS = [`
- 48: `export function DeveloperScene() {`

## `src/three/DissolveMaterial.ts`

PBR and basic material shader patches and dissolve uniforms.

364 lines.

- 9: `const FBM_GLSL = /* glsl */ ``
- 50: `const DISSOLVE_FRAG_GLSL = /* glsl */ ``
- 85: `function patchDissolveShader(`
- 122: `export interface DissolveMaterialLike extends THREE.Material {`
- 130: `export interface DissolveMaterialParams {`
- 154: `export class DissolveStandardMaterial`
- 235: `export class DissolveBasicMaterial`
- 315: `export function createDissolveMaterial(`

## `src/three/Effects.tsx`

Theatre effect values routed into the scene store.

125 lines.

- 18: `export function Effects({`
- 58: `useEffect(() => {`

## `src/three/Environment.tsx`

Shared PMREM loading and scene lighting.

125 lines.

- 8: `const ENV_TEXTURE_URL = '/assets/textures/studio_small_09_1k.pmrem.ktx2';`
- 10: `const envProps = {`
- 23: `export function resetEnvironmentCache(): void {`
- 29: `export function Environment() {`
- 39: `useEffect(() => {`
- 75: `useEffect(() => {`

## `src/three/HeroScene.tsx`

Hero sheet, scene components and asset bindings.

57 lines.

- 9: `const HERO_THEATRE_STATE_URL =`
- 12: `const LIGHT_1_POS: [number, number, number] = [-0.5, 0, 0.5];`
- 13: `const LIGHT_2_POS: [number, number, number] = [0.5, 0, 0.5];`
- 16: `const HERO_ASSETS = [`
- 33: `export function HeroScene() {`

## `src/three/Light.tsx`

Named point lights and optional helper meshes.

115 lines.

- 15: `export function Light({`
- 23: `const initialColor = useMemo(() => new THREE.Color(color), [color]);`
- 35: `useEffect(() => {`
- 91: `useEffect(() => {`

## `src/three/Particles.tsx`

Point geometry, vertex drift, fragment falloff and blink.

243 lines.

- 9: `const PARTICLE_VERT = /* glsl */ ``
- 55: `const PARTICLE_FRAG = /* glsl */ ``
- 71: `const MAX_PARTICLES = 1000;`
- 72: `const DEFAULT_COUNT = 100;`
- 76: `function getBaseParticleGeometry(): THREE.BufferGeometry {`
- 106: `function createParticleMaterial(): THREE.ShaderMaterial {`
- 130: `const particleSchema = {`
- 156: `export function Particles({ theatreKey = 'particles' }: { theatreKey?: string }) {`
- 166: `useEffect(() => {`
- 171: `useEffect(() => {`
- 181: `useFrame((state) => {`

## `src/three/PostProcessingPipeline.tsx`

Render targets, crossfade, overlay, SMAA and bloom.

458 lines.

- 16: `const CROSSFADE_FRAG = /* glsl */ ``
- 129: `const OVERLAY_FRAG = /* glsl */ ``
- 180: `export function PostProcessingPipeline({`
- 189: `const heroClearColor = useMemo(() => new THREE.Color('#1c2620'), []);`
- 190: `const devClearColor = useMemo(() => new THREE.Color('#dcdcd0'), []);`
- 192: `const heroScene = useMemo(() => {`
- 199: `const devScene = useMemo(() => {`
- 210: `const [rtCurrent, rtNext] = useMemo(() => {`
- 224: `useEffect(() => {`
- 248: `useEffect(() => {`
- 258: `useEffect(() => {`
- 332: `useEffect(() => {`
- 336: `useFrame((state, delta) => {`

## `src/three/TheatreContext.tsx`

Cached project loading, intro offset and sequence scrubbing.

198 lines.

- 5: `const SheetContext = createContext<ISheet | null>(null);`
- 7: `export function SheetProvider({`
- 19: `export function useSheet(): ISheet | null {`
- 23: `const INTRO_DELAY_MS = 100;`
- 24: `const INTRO_DURATION_MS = 5000;`
- 27: `const sheetPromises = new Map<string, Promise<ISheet>>();`
- 29: `function loadTheatreSheet(projectName: string, stateUrl: string): Promise<ISheet> {`
- 48: `function shouldRunHeroIntro(playIntro: boolean): boolean {`
- 56: `export function useTheatreSheet(`
- 68: `useEffect(() => {`
- 92: `useEffect(() => {`
- 134: `useEffect(() => {`

## `src/three/loaders.ts`

Renderer aware Draco, Basis and GLTF loader caches.

43 lines.

- 11: `export function resetLoaders(): void {`
- 20: `export function getKTX2Loader(gl: THREE.WebGLRenderer): KTX2Loader {`
- 33: `export function getGLTFLoader(gl: THREE.WebGLRenderer): GLTFLoader {`

## `src/three/noiseTexture.ts`

Periodic FBM data texture and shared texture caches.

164 lines.

- 3: `const NOISE_SIZE = 256;`
- 4: `const NOISE_PERIOD = 8;`
- 12: `const perm = new Uint8Array(512);`
- 26: `const GRADIENTS: ReadonlyArray<[number, number]> = [`
- 37: `function fade(t: number): number {`
- 41: `function lerp(a: number, b: number, t: number): number {`
- 45: `function grad(hash: number, x: number, y: number): number {`
- 50: `function perlinTileable(x: number, y: number, period: number): number {`
- 74: `function fbmTileable(x: number, y: number, basePeriod: number): number {`
- 88: `export function getNoiseTexture(): THREE.DataTexture {`
- 122: `const textureLoader = new THREE.TextureLoader();`
- 124: `export function getMudNormalTexture(): THREE.Texture {`
- 137: `export function getWhiteTexture(): THREE.DataTexture {`
- 146: `export function getFlatNormalTexture(): THREE.DataTexture {`
- 155: `export function resetSharedTextures(): void {`

## `tsconfig.json`

TypeScript compiler configuration.

## `vite.config.ts`

Vite React plugin and build target.

13 lines.


## Public assets

The seven visual assets are in the gallery. Decoder files under `public/basis` and `public/draco` are runtime infrastructure. Theatre JSON is indexed separately.

- `public/assets/models/EW26_Developer_251207v5_compressed-optimized.glb` (748,640 bytes)
- `public/assets/models/EW26_Hero_251207v3_compressed-optimized.glb` (1,080,492 bytes)
- `public/assets/textures/Developer_FG_colored.webp` (697,298 bytes)
- `public/assets/textures/Developer_bg_diffuse-optimized.ktx2` (165,861 bytes)
- `public/assets/textures/Hero-bg-hires-optimized.ktx2` (265,821 bytes)
- `public/assets/textures/mud_normal.jpg` (100,453 bytes)
- `public/assets/textures/studio_small_09_1k.pmrem.ktx2` (465,458 bytes)
- `public/assets/theatre/DeveloperScene.theatre-project-state_5.json` (50,001 bytes)
- `public/assets/theatre/HeroScene.theatre-project-state_15.json` (50,279 bytes)
- `public/basis/basis_transcoder.js` (57,529 bytes)
- `public/basis/basis_transcoder.wasm` (527,333 bytes)
- `public/draco/draco_decoder.wasm` (285,747 bytes)
- `public/draco/draco_wasm_wrapper.js` (58,763 bytes)
