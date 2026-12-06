import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {EV52_GROUND} from '../src/ev52-layout.js';
import {buildPiramideSENATI} from '../src/piramide-senati.js';
import {canOccupyPyramidInterior} from '../src/exterior-navigation.js';
import {buildingInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
assert.deepEqual(EV52_GROUND.rooms.map(r=>r.label),['Laboratorio 110','Salón 210']);
assert.equal(EV52_GROUND.zigzag.w,1.9);
const get=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
assert.equal(get('src/ev52-layout.js'),get('assets/ev52-layout-public.js'));
for(const [width,depth] of [[56,38],[70.7,48],[48,32]]){
 const b=buildPiramideSENATI(new THREE.Group(),{width,depth,levelHeight:3.8}),sx=b.scaleX,sz=b.scaleZ,r=.18;
 const free=(x,z)=>canOccupyPyramidInterior(x,z,{walkBounds:b.walkBounds,entry:b.entry,doorOpen:true,floor:0,radius:r})&&!b.floorWallBoxes[0].some(w=>x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r);
 for(const route of [[[-9.25,-.75],[-9.25,-5.45],[-12.35,-5.45],[-12.35,-9.25],[-12.35,-11.2]],[[-9.25,-.75],[-9.25,-5.45],[-12.35,-5.45],[-12.35,-9.25],[-18,-9.25],[-18,-11.2]]]){
  for(let i=1;i<route.length;i++){const [x,z]=route[i-1],[u,v]=route[i];for(let j=0;j<=100;j++){const t=j/100,px=(x+(u-x)*t)*sx,pz=(z+(v-z)*t)*sz;assert(free(px,pz),'Ruta V22 bloqueada '+px.toFixed(2)+','+pz.toFixed(2));}}
 }
 const actions=buildingInteractions(b);for(const id of ['p1-S110','p1-S210'])assert(b.classroomDoors.some(d=>d.floor===0&&d.id===id));
 assert.equal(actions.filter(a=>a.id?.startsWith('hall:')).length,16);assert.equal(actions.filter(a=>a.id?.startsWith('hall-blue:')).length,Math.max(1,Math.floor(13.84*sx/.8)));assert(actions.filter(a=>a.id?.startsWith('exterior:')).length>=9);if(width===56&&depth===38)assert.equal(actions.filter(a=>a.seatTop!==undefined&&!a.id?.startsWith('cafe-r16:')).length,51);assert.equal(actions.filter(a=>a.seatTop!==undefined&&a.id?.startsWith('cafe-r16:')&&a.title!=='Sentarse · Servicio Médico').length,26);assert.equal(actions.filter(a=>a.title==='Sentarse · Servicio Médico'&&a.seatTop!==undefined).length,3);assert.equal(actions.filter(a=>a.kind==='vending'&&!a.id?.startsWith('cafe-r16:')).length,2);assert.equal(actions.filter(a=>a.kind==='vending'&&a.id?.startsWith('cafe-r16:')).length,4);
 const hall=b.interior.getObjectByName('Hall central SENATI · primer piso según fotos');assert.equal(hall.userData.visualRevision,'ATRIO-R3');
}
for(const f of ['src/recorrer.js','src/editor.js','multiplayer-valery.php'])assert(/campus\.canWalk\(insideFootprint\(/.test(get(f)),'Salida V22 aplicada '+f);
console.log('V22: zigzag, accesos, hall, asientos, máquinas y corrección de salida OK.');