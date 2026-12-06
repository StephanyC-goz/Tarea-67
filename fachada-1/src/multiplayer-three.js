// Punto de entrada estable para multiplayer-valery.php.
// El nombre del archivo compilado no cambia al volver a compilar.
// Los alias cortos son los que usa el código del multijugador.
export {
  Scene as S, Color as C, Fog as a3, WebGLRenderer as W, PerspectiveCamera as P,
  HemisphereLight as H, DirectionalLight as D, Mesh as Q, MeshStandardMaterial as l,
  MeshBasicMaterial as K, Group as G, SphereGeometry as y, BoxGeometry as w,
  CapsuleGeometry as a2, CylinderGeometry as _, PlaneGeometry as s, CanvasTexture as J,
  Clock as k, DoubleSide as c, PCFSoftShadowMap as a, SRGBColorSpace as b,
  BufferGeometry as o, BufferAttribute as p,
} from 'three';
export {buildPiramideSENATI as u} from './piramide-senati.js';
export {
  DEFAULT_LEVEL_HEIGHT as e, DEFAULT_PYRAMID_WIDTH as g, DEFAULT_PYRAMID_DEPTH as f,
} from './ev52-layout.js';
export {insideFootprint, canCrossBuilding, canOccupyPyramidInterior} from './exterior-navigation.js';
import {EV52_GROUND, EV52_ROOMS} from './ev52-layout.js';
export const ag = (floor = 1) => floor === 0 ? EV52_GROUND.rooms : EV52_ROOMS;

export {enableWorldWeather,applyGraphicsQuality,applyVisualClimate,renderEnhanced,getQuality,getAdaptive,setAdaptiveResolution,getContact,setContact,mountVisualControls,getVisualSettings,setPhotoVisual,enableInteriorLighting} from './calidad-grafica.js';

export {installFootballInput} from './football-r22.js';

export {SOCIAL_REVISION} from './network-social-r45.js';
