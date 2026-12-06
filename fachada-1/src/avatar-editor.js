import * as THREE from 'three';
import { createAvatarRig } from './avatar-core.js';
import { DEFAULT_AVATAR_PROFILE, loadAvatarProfile, normalizeAvatarProfile, saveAvatarProfile } from './avatar-profile.js';

const $ = id => document.getElementById(id);
const host = $('avatar-preview');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
host.append(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101c2e');
scene.fog = new THREE.Fog('#101c2e', 12, 24);
const camera = new THREE.PerspectiveCamera(38, 1, .1, 50);
const target = new THREE.Vector3(0, 1.02, 0);
let yaw = .22, pitch = .07, distance = 4.45;
scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x4d6078, 1.55));
const sun = new THREE.DirectionalLight(0xfff2dc, 2.15);
sun.position.set(-3, 6, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);
const fill = new THREE.DirectionalLight(0x8cbcff, .7);
fill.position.set(4, 2, -4);
scene.add(fill);
const floor = new THREE.Mesh(new THREE.CircleGeometry(1.35, 64), new THREE.MeshStandardMaterial({ color: '#23364e', roughness: .88 }));
floor.rotation.x = -Math.PI / 2;
floor.position.y = -.015;
floor.receiveShadow = true;
scene.add(floor);
const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12, .012, 8, 80), new THREE.MeshBasicMaterial({ color: '#3f79bd' }));
ring.rotation.x = Math.PI / 2;
ring.position.y = .005;
scene.add(ring);

let profile = loadAvatarProfile();
const rig = createAvatarRig({ profile });
scene.add(rig.root);
let previewAnimation = 'idle';
let dragging = false, lastX = 0, lastY = 0;

function cameraUpdate() {
  const horizontal = Math.cos(pitch) * distance;
  camera.position.set(target.x + Math.sin(yaw) * horizontal, target.y + Math.sin(pitch) * distance, target.z - Math.cos(yaw) * horizontal);
  camera.lookAt(target);
}
function resize() {
  const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  cameraUpdate();
}
new ResizeObserver(resize).observe(host);
window.addEventListener('resize', resize);

const fields = ['avatar-model','avatar-skin','avatar-hair','avatar-hair-style','avatar-eye','avatar-eye-size','avatar-expression','avatar-outfit','avatar-shirt','avatar-pants','avatar-shoes','avatar-height'];
function readForm() {
  return normalizeAvatarProfile({
    model: $('avatar-model').value, skin: $('avatar-skin').value, hair: $('avatar-hair').value,
    hairStyle: $('avatar-hair-style').value, eye: $('avatar-eye').value, eyeSize: $('avatar-eye-size').value,
    expression: $('avatar-expression').value, outfit: $('avatar-outfit').value, shirtColor: $('avatar-shirt').value,
    pantColor: $('avatar-pants').value, shoeColor: $('avatar-shoes').value,
    heightScale: Number($('avatar-height').value) / 100
  });
}
function syncForm(value) {
  const p = normalizeAvatarProfile(value);
  $('avatar-model').value = p.model; $('avatar-skin').value = p.skin; $('avatar-hair').value = p.hair;
  $('avatar-hair-style').value = p.hairStyle; $('avatar-eye').value = p.eye; $('avatar-eye-size').value = p.eyeSize;
  $('avatar-expression').value = p.expression; $('avatar-outfit').value = p.outfit; $('avatar-shirt').value = p.shirtColor;
  $('avatar-pants').value = p.pantColor; $('avatar-shoes').value = p.shoeColor;
  $('avatar-height').value = String(Math.round(p.heightScale * 100));
  $('avatar-height-value').textContent = $('avatar-height').value + '%';
  profile = p; rig.applyProfile(p);
}
function applyForm() {
  profile = readForm(); rig.applyProfile(profile);
  $('avatar-height-value').textContent = $('avatar-height').value + '%';
}
for (const id of fields) {
  $(id).addEventListener('input', applyForm);
  $(id).addEventListener('change', applyForm);
}
for (const button of document.querySelectorAll('[data-avatar-animation]')) {
  button.addEventListener('click', () => {
    previewAnimation = button.dataset.avatarAnimation;
    document.querySelectorAll('[data-avatar-animation]').forEach(b => b.classList.toggle('active', b === button));
  });
}
$('avatar-save').addEventListener('click', () => {
  profile = saveAvatarProfile(readForm()); rig.applyProfile(profile);
  $('avatar-status').textContent = 'Avatar guardado en este navegador. Vuelve al juego para verlo.';
  $('avatar-status').dataset.state = 'success';
});
$('avatar-reset').addEventListener('click', () => {
  syncForm(DEFAULT_AVATAR_PROFILE);
  $('avatar-status').textContent = 'Vista previa restablecida. Guarda si deseas conservarla.';
  $('avatar-status').dataset.state = '';
});
$('avatar-back').addEventListener('click', () => {
  if (document.referrer && new URL(document.referrer).origin === location.origin) history.back();
  else location.href = 'recorrer.php?guest=1';
});
renderer.domElement.addEventListener('pointerdown', e => {
  dragging = true; lastX = e.clientX; lastY = e.clientY;
  renderer.domElement.setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener('pointermove', e => {
  if (!dragging) return;
  yaw -= (e.clientX - lastX) * .008;
  pitch = Math.max(-.15, Math.min(.65, pitch - (e.clientY - lastY) * .006));
  lastX = e.clientX; lastY = e.clientY; cameraUpdate();
});
renderer.domElement.addEventListener('pointerup', () => dragging = false);
renderer.domElement.addEventListener('pointercancel', () => dragging = false);
renderer.domElement.addEventListener('wheel', e => {
  e.preventDefault(); distance = Math.max(3, Math.min(6.8, distance + e.deltaY * .004)); cameraUpdate();
}, { passive: false });

syncForm(profile);
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(.05, clock.getDelta());
  const speed = previewAnimation === 'run' ? 3.1 : previewAnimation === 'walk' ? 1.55 : 0;
  const airborne = previewAnimation === 'jump';
  const gesture = ['wave','clap','dance'].includes(previewAnimation) ? previewAnimation : '';
  rig.animate(dt, { speed, grounded: !airborne, airborne, jumpVelocity: airborne ? 2 : 0, gesture });
  renderer.render(scene, camera);
});
window.__avatarEditorReady = true;
if (new URLSearchParams(location.search).has('test')) {
  Object.defineProperty(window, '__avatarEditorTest', { get: () => ({ renderCalls: renderer.info.render.calls, profile: rig.profile, cameraSide: camera.position.z }) });
}
window.addEventListener('pagehide', () => { renderer.setAnimationLoop(null); renderer.dispose(); });
