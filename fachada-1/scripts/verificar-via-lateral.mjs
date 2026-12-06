import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
import {campusInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const sx=width/56,sz=depth/38,site=buildCampusExterior(new THREE.Group(),{width,depth}),root=site.root,point=(x,z)=>({x:x*sx,z:z*sz});
 const zone=root.getObjectByName('Vía lateral y jardines R21');assert.equal(zone.userData.visualRevision,'SIDE-ROAD-R21');
 const wall=root.getObjectByName('Muro azul longitudinal junto a pirámide');assert(wall);assert(wall.position.z<23*sz);
 for(const n of ['Edificio académico blanco R21','Edificio académico beige R21','Jardín árido junto a la pirámide R21','Vereda adoquinada de la pista','Rampa de acceso · Edificio académico blanco R21','Rampa de acceso · Edificio académico beige R21'])assert(root.getObjectByName(n),n);
 for(let x=-34.4;x<18;x+=.1){assert(site.canWalk(point(x,27.7),point(x+.1,27.7),.18),'Vía central '+x);assert.equal(site.heightAt(x*sx,27.7*sz),-1.15);}
 for(let x=-17.1;x<23.1;x+=.1)assert(site.canWalk(point(x,22.2),point(x+.1,22.2),.18),'Vereda izquierda '+x);
 assert(!site.canWalk(point(-10,22),point(-10,21.2),.18),'Muro azul sólido');
 for(const [x,front] of [[5.3,39.7]]){for(let z=32.7;z<front+.5;z+=.05)assert(site.canWalk(point(x,z),point(x,z+.05),.18),'Acceso académico '+x+','+z);
   const g=root.getObjectByName('Rampa de acceso · '+(x<0?'Edificio académico blanco R21':'Edificio académico beige R21')),deck=g.getObjectByName('Superficie de la rampa');root.updateMatrixWorld(true);const ray=new THREE.Raycaster();
   for(let z=36.85;z<front-.46;z+=.1){const p=point(x,z);ray.set(new THREE.Vector3(p.x,2,p.z),new THREE.Vector3(0,-1,0));const hit=ray.intersectObject(deck,false)[0];assert(hit&&Math.abs(hit.point.y-site.heightAt(p.x,p.z))<.02,'Altura rampa académica '+z);}
 }
 assert.equal(root.children.filter(o=>o.name==='Zona de seguridad circular').length,2);
 assert(campusInteractions(root).some(a=>a.title==='Edificio académico blanco R21'));
 root.userData.tickCafeR16(1500);root.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)assert(o.geometry.attributes.position.array.every(Number.isFinite),o.name);});
}
console.log('R21: vía, vereda, jardín, muro, accesos y alturas de rampas comprobados en tres escalas.');