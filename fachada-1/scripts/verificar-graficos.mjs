import assert from 'node:assert/strict';
import {QUALITY_PRESETS,normalizeQuality,renderScale,nextAdaptive,LIGHTING,visualFeatures,normalizeOverrides,photoOptions,frameSummary} from '../src/graphics-core.js';
assert.equal(normalizeQuality('wrong'),'alto');
assert.equal(normalizeQuality('wrong','wrong'),'alto');
for(const p of Object.values(QUALITY_PRESETS)){
 for(const [w,h,dpr] of [[1920,1080,1],[3840,2160,2],[1280,720,1.5],[800,600,1]]){
  const n=renderScale(p,dpr,w,h);assert(Number.isFinite(n)&&n>=.55&&n<=Math.max(.55,dpr));assert(n<=p.dpr);
  assert(renderScale(p,dpr,w,h,.65)<=n);
 }
}
assert(nextAdaptive(1,25)<1);assert(nextAdaptive(.65,20)===.65);assert(nextAdaptive(.8,60)>.8);assert(nextAdaptive(1,60)===1);
assert(LIGHTING.night.sun<LIGHTING.day.sun);
console.log('Fase 2: perfiles, límite de resolución, adaptación de FPS e iluminación OK.');

import {surfaceMaps,surfaceHeight} from '../src/surface-pbr.js';
for(const kind of ['concrete','tile','fabric']){const maps=surfaceMaps(kind);assert(maps===surfaceMaps(kind));assert.equal(maps.normal.image.width,256);assert.equal(maps.rough.image.data.length,256*256*4);assert(Number.isFinite(surfaceHeight(kind,.22,.37)));assert(maps.normal.image.data.some((v,i)=>i%4===0&&v!==128));}
console.log('Mapas PBR procedurales y caché OK.');

assert(nextAdaptive(1,50)<1);assert.equal(nextAdaptive(.8,56),.8);assert(nextAdaptive(.8,59)>.8);

import * as THREE from 'three';
import {batchStatic,mergeStaticDetails,roundedVehicleBox,vehiclePaint} from '../src/architectural-art.js';
const batchRoot=new THREE.Group(),paint=vehiclePaint('#fff');for(const dim of [1,2])for(let i=0;i<3;i++){const m=new THREE.Mesh(roundedVehicleBox(dim,.5,3),paint);m.position.x=i*.4;batchRoot.add(m);}
assert.equal(batchStatic(batchRoot,{cell:20}),4);assert.equal(batchRoot.children.length,2);assert(batchRoot.children.every(o=>o.isInstancedMesh&&o.count===3));
const mergeRoot=new THREE.Group(),material=new THREE.MeshStandardMaterial();for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.2+i*.1,.3,.4),material);m.position.x=i;mergeRoot.add(m);}const before=new THREE.Box3().setFromObject(mergeRoot);assert.equal(mergeStaticDetails(mergeRoot),3);const after=new THREE.Box3().setFromObject(mergeRoot);assert(before.min.distanceTo(after.min)<1e-5&&before.max.distanceTo(after.max)<1e-5);console.log('Instancias de autos y fusión estática con dimensiones preservadas OK.');

import {createGameSky,shadowBounds} from '../src/game-sky.js';
const sky=createGameSky();assert.equal(sky.userData.visualRevision,'R6.1-CAMPUS');assert.equal(sky.material.depthWrite,false);assert.equal(sky.material.depthTest,false);assert.equal(shadowBounds(false,85).right,85);assert(shadowBounds(false,85).far>200);assert.equal(shadowBounds(true,6).far,35);sky.geometry.dispose();sky.material.dispose();console.log('R6.1: cielo visual independiente y cobertura de sombras según radio OK.');

assert.equal(visualFeatures('rendimiento').shadows,false);assert.equal(visualFeatures('alto').ao,true);assert.equal(visualFeatures('ultra',{reflections:false}).reflections,false);assert.equal(visualFeatures('rendimiento',{particles:true}).particles,100);assert.equal(visualFeatures('alto',{particles:false}).particles,0);assert.equal(visualFeatures('alto',{resolution:.1}).resolution,.65);assert.equal(visualFeatures('alto',{cycle:9999}).cycle,1800);assert.deepEqual(normalizeOverrides({shadows:'false',unknown:true}),{});assert.equal(photoOptions({fov:100}).fov,85);assert.equal(frameSummary([10,20,30]).p95Ms,30);assert.equal(frameSummary([]),null);
for(const kind of ['wood','metal','plastic']){const m=surfaceMaps(kind);assert.equal(m.normal.image.width,256);assert(Number.isFinite(surfaceHeight(kind,.2,.4)));}
console.log('FASE 1: ajustes independientes, límites, materiales y mediciones estadísticas OK.');

import {renderPath,GRAPHICS_REVISION} from '../src/graphics-core.js';
assert.equal(GRAPHICS_REVISION,'VISUAL-F1-R40');assert.equal(renderPath({post:true,ao:true,adaptive:.7}),'contact');assert.equal(renderPath({post:true,ao:false,adaptive:.7}),'direct');assert.equal(renderPath({post:true,ao:false,adaptive:1}),'composer');assert.equal(renderPath({post:false,ao:true}),'direct');assert.equal(renderPath({post:true,ao:true,failed:true}),'contact');assert.equal(renderPath({post:true,ao:true,preview:true}),'direct');
console.log('R40: rutas de render excluyentes y fallback de contacto OK.');
