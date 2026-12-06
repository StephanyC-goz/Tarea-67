import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
import {campusInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
const mp=fs.readFileSync(new URL('../multiplayer-valery.php',import.meta.url),'utf8');assert(!mp.includes('[-34.4*sx,24.8*sz,5.8*sx,3.6*sz,0]'));
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const sx=width/56,sz=depth/38,site=buildCampusExterior(new THREE.Group(),{width,depth}),root=site.root;
 const zone=root.getObjectByName('Patio de circulación y corredores R20');assert.equal(zone.userData.visualRevision,'CIRCULATION-R20');assert.equal(zone.userData.stairRevision,'ESCALINATA-R35');const cfg=zone.userData.stairConfig;assert.equal(cfg.steps,9);assert(cfg.width>=8&&cfg.width<=11);root.updateMatrixWorld(true);
 const pos=(x,z)=>({x:x*sx,z:z*sz}),ray=new THREE.Raycaster();
 assert(!root.getObjectByName('Árbol denso junto a Administración R20'));assert(root.getObjectByName('Árbol florido de circulación R20'));assert.equal(zone.children.filter(o=>o.name==='Jardinera inferior de concreto').length,1);assert(site.canWalk(pos(-48.15,28.75),pos(-48.15,29.15),.18),'Sin colisión residual de árbol ni jardinera');
 for(const [n,x] of [['Escalinata amarilla del inicio',-34.4],['Escalinata principal R34',-40.9],['Escalinata principal R34',-46.3],['Escalinata principal R34',-43.35]]){
   const g=root.getObjectByName(n);assert(g,n);const treads=g.children.filter(o=>o.name.startsWith('Peldaño R34 '));assert.equal(treads.length,9);assert.equal(g.children.filter(o=>o.name.startsWith('Contrahuella ocre R34 ')).length,9);
   const risers=g.children.filter(o=>o.name.startsWith('Contrahuella ocre R34 '));
   for(let i=0;i<9;i++){const tread=treads[i],riser=risers[i];const tb=new THREE.Box3().setFromObject(tread),rb=new THREE.Box3().setFromObject(riser);assert(rb.min.z>=tb.max.z-1e-6,'Ocre fuera de la geometría gris');assert.equal(riser.material.color.getHexString(),'bb8a43');ray.set(new THREE.Vector3(x*sx,riser.position.y,rb.max.z+.025),new THREE.Vector3(0,0,-1));assert.equal(ray.intersectObjects([tread,riser],false)[0]?.object,riser,'Contrahuella visible desde nivel inferior');}
   if(n==='Escalinata principal R34')assert.equal(treads[0].material.color.getHexString(),'c5a06b');
   for(let i=0;i<9;i++){const z=23+(i+.5)*3.6/9,p=pos(x,z);ray.set(new THREE.Vector3(p.x,3,p.z),new THREE.Vector3(0,-1,0));const h=ray.intersectObjects(treads,false)[0];assert(h);assert(Math.abs(h.point.y-site.heightAt(p.x,p.z))<.015,n+' altura visible');}
   for(let z=22.7;z<27.2;z+=.05){assert(site.canWalk(pos(x,z),pos(x,z+.05),.18),n+' descenso '+z);assert(site.canWalk(pos(x,z+.05),pos(x,z),.18),n+' ascenso '+z);}
   assert(Math.abs(site.heightAt(x*sx,27.15*sz)+1.15)<.001);
 }
 assert(!root.getObjectByName('Escalera central del patio R20'));assert(!root.getObjectByName('Escalera junto a Administración R20'));assert(root.getObjectByName('Muro azul de contención R34'));const cap=root.getObjectByName('Coronación continua muro azul R35');assert(cap);assert(cap.scale.z>=3.6*sz);assert(root.getObjectByName('Cubierta inclinada caseta R34'));
 for(const x of cfg.railXs.slice(1,-1))assert(!site.canWalk(pos(x-.35,24.8),pos(x,24.8),.18),'Pasamanos intermedio sólido');
 assert(root.getObjectByName('NPC estudiante escalinata R34'));
 for(let z=27.3;z<37.0;z+=.08)assert(site.canWalk(pos(-46.3,z),pos(-46.3,z+.08),.18),'Pasadizo derecho '+z);
 assert(Math.abs(site.heightAt(-46.3*sx,34*sz)+1.15)<.001,'Corredor inferior no se confunde con cubierta');
 for(const n of ['Losa superior terraza R20','Viga azul longitudinal continua','Columna azul corredor inferior','Panel informativo corredor R20','Bolardo amarillo R20'])assert(zone.getObjectByName(n),n);
 assert.equal(root.children.filter(o=>o.name==='Zona de seguridad circular').length,2);
 assert(campusInteractions(root).some(a=>a.title==='Panel de circulación académica'));root.userData.tickCafeR16(1500);
}
console.log('R35: contrahuellas visibles, muro macizo, escalinata unificada, nueve peldaños, pasamanos, ascenso y descenso, corredor inferior verificados en tres escalas.');