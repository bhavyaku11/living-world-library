import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const id = new URLSearchParams(location.search).get('id');
const manifest = await fetch('./manifest.json').then(r => r.json());
const item = manifest.find(x => x.id === id);
const status = document.querySelector('#status');
if (!item) throw Error('Unknown asset');
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false, preserveDrawingBuffer:true});
renderer.setPixelRatio(1);
renderer.setSize(600, 340);
renderer.setClearColor(0x222638);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.querySelector('#stage').append(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 600/340, 0.01, 10000);
camera.position.set(0, 0, 5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
const ktx = new KTX2Loader().setTranscoderPath('./basis/').detectSupport(renderer);
const draco = new DRACOLoader().setDecoderPath('./draco/');
const loader = new GLTFLoader().setDRACOLoader(draco).setKTX2Loader(ktx);
scene.add(new THREE.HemisphereLight(0xffefd9, 0xa5c5ff, 2.4));
const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(3, 5, 4); scene.add(light);
let mixer, action, playing = false, duration = 0;
const button = document.querySelector('#play');
const slider = document.querySelector('#time');
function loadWith(loader, url) {
  return new Promise((resolve, reject) => loader.load(url, resolve, undefined, reject));
}
try {
  if (item.kind === 'model') {
    const gltf = await loadWith(loader, item.file);
    const root = gltf.scene;
    scene.add(root);
    if (gltf.animations.length) {
      mixer = new THREE.AnimationMixer(root);
      action = mixer.clipAction(gltf.animations[0]);
      action.play(); action.paused = true;
      duration = gltf.animations[0].duration;
      button.hidden = slider.hidden = false;
      slider.max = duration;
      button.onclick = () => { playing = !playing; action.paused = !playing; button.textContent = playing ? 'Pause clip' : 'Play clip'; };
      slider.oninput = () => { action.time = Number(slider.value); mixer.update(0); };
    }
    const box = new THREE.Box3().setFromObject(root);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const r = Math.max(sphere.radius, 0.1);
    controls.target.copy(sphere.center);
    camera.position.copy(sphere.center).add(new THREE.Vector3(0.12*r, 0.12*r, 3.8*r));
    camera.near = r/1000; camera.far = r*100; camera.updateProjectionMatrix();
    controls.minDistance = r*0.15; controls.maxDistance = r*20;
    controls.update();
  } else {
    const texture = await loadWith(item.file.endsWith('.ktx2') ? ktx : new THREE.TextureLoader(), item.file);
    if (!item.file.endsWith('.ktx2')) texture.colorSpace = THREE.SRGBColorSpace;
    const image = texture.image;
    const ratio = (image.width || 1)/(image.height || 1);
    const height = Math.min(2, 3.5/ratio), width = height * ratio;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({map:texture, side:THREE.DoubleSide}));
    scene.add(plane); controls.enableRotate = false;
  }
  renderer.render(scene, camera);
  window.previewReady = true;
  status.textContent = item.kind === 'model' ? 'Drag to orbit · scroll to zoom · clip controls below' : 'Texture inspection · encoded colors may differ from scene rendering';
} catch (error) {
  status.textContent = 'Unable to load asset: ' + error.message;
  window.previewError = status.textContent;
}
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), .05);
  if (playing && mixer) { mixer.update(dt); slider.value = action.time % duration; }
  controls.update(); renderer.render(scene, camera); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
