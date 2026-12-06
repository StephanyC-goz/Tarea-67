import assert from 'node:assert/strict';
import fs from 'node:fs';
const mp=fs.readFileSync(new URL('../multiplayer-valery.php',import.meta.url),'utf8');assert(!mp.includes('[-39*sx,-24*sz,5.5,3.8,Math.PI]'),'Sin altura de escalera antigua en multijugador');
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
import {campusInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const sx=width/56,sz=depth/38,site=buildCampusExterior(new THREE.Group(),{width,depth}),root=site.root;
 const eti=root.getObjectByName('Escuela de Tecnologías de la Información');assert.equal(eti.userData.visualRevision,'ETI-R19');
 for(const n of ['Banner institucional ETI R19','Cubierta metálica inclinada ETI','Jardinera longitudinal ETI','Losa entre niveles ETI'])assert(eti.getObjectByName(n),n);
 assert.equal(eti.children.filter(o=>o.name.startsWith('Marco ventana superior ETI ')).length,7);
 assert.equal(root.children.filter(o=>o.name==='Contenedor gris de apoyo').length,1);
 for(const n of ['Contenedor inferior R19','Contenedor superior R19','Camión blanco de carga con rejillas','Vehículo azul detrás del portón','Carretilla de carga R19','NPC mantenimiento ETI R19','Pabellón colindante blanco y rojo'])assert(root.getObjectByName(n),n);
 const pos=(x,z)=>({x:x*sx,z:z*sz});
 const ramp=root.getObjectByName('Rampa continua de acceso industrial R19.3');assert(ramp);
 const deck=ramp.getObjectByName('Pavimento transitable de acceso ETI');assert(deck);
 // Regression: measure the top of actual rendered geometry, not merely the height function.
 // The old solid plaza covered the upper steps, and heightAt returned a lower elevation.
 root.updateMatrixWorld(true);
 const floorMeshes=[deck,...root.children.filter(o=>o.name==='Plaza de las zonas de seguridad 3 y 4'||o.name==='Pasaje entre talleres y pirámide')];
 assert.equal(floorMeshes.length,3);
 const ray=new THREE.Raycaster();for(const x of [-40.5,-39,-37.5])for(let z=-22.8;z>=-27.15;z-=.075){
   const p=pos(x,z);ray.set(new THREE.Vector3(p.x,3,p.z),new THREE.Vector3(0,-1,0));
   const hits=ray.intersectObjects(floorMeshes,false);assert(hits.length,'Suelo visible ausente '+z);
   const y=site.heightAt(p.x,p.z);assert(Math.abs(hits[0].point.y-y)<.045,'Altura visible y física difieren '+x+','+z+': '+hits[0].point.y+' / '+y);
 }
 assert.equal(site.heightAt(-39*sx,-22.9*sz),0);
 assert(Math.abs(site.heightAt(-39*sx,-25*sz)+.575)<.001);
 assert(Math.abs(site.heightAt(-39*sx,-27.1*sz)+1.15)<.001);
 assert(!site.canWalk(pos(-41.2,-24.8),pos(-41.76,-24.8),.18),'Borde lateral protegido');
 assert(!site.canWalk(pos(-41.7,-21.6),pos(-42.05,-21.6),.18),'Reja lateral sólida');
 assert(!root.getObjectByName('Escalones hacia el pasaje de talleres'),'Escalera superpuesta retirada');
 for(let z=-12;z>=-27.2;z-=.075)assert(site.canWalk(pos(-39,z+.075),pos(-39,z),.18),'Ruta central bloqueada '+z);
 for(let x=-42.8;x>=-46.5;x-=.075)assert(site.canWalk(pos(x+.075,-24.75),pos(x,-24.75),.18),'Acceso ETI bloqueado '+x);
 assert(!site.canWalk(pos(-33,-18.1),pos(-34.1,-18.1),.18),'Camión sólido');
 assert(campusInteractions(root).some(a=>a.title==='Información Escuela de Tecnologías de la Información'));
 assert(campusInteractions(root).some(a=>a.title==='Portón de acceso industrial'));
 root.userData.tickCafeR16(1500);root.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)assert(o.geometry.attributes.position.array.every(Number.isFinite),o.name);});
}
console.log('R19.3: ETI, contenedores, acceso peatonal, ruta central, camiones y paneles verificados en tres escalas.');