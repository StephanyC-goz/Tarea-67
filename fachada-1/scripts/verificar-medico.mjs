import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
import {campusInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const sx=width/56,sz=depth/38,site=buildCampusExterior(new THREE.Group(),{width,depth}),root=site.root,point=(x,z)=>({x:x*sx,z:z*sz});
 const med=root.getObjectByName('Edificio académico blanco R21');assert.equal(med.userData.visualRevision,'MEDICAL-R23');assert.equal(root.getObjectsByProperty('name','Edificio académico blanco R21').filter(o=>o.userData.visualRevision==='MEDICAL-R23').length,1);
 const stair=root.getObjectByName('Escalera Servicio Médico R23'),treads=stair.children.filter(o=>o.name.startsWith('Peldaño médico'));assert.equal(treads.length,3);root.updateMatrixWorld(true);
 const x=(-29.55-26.33)/2,ray=new THREE.Raycaster();for(let i=0;i<3;i++){const z=30.4+(i+.5)*1.30/3,p=point(x,z);ray.set(new THREE.Vector3(p.x,3,p.z),new THREE.Vector3(0,-1,0));const h=ray.intersectObjects(treads,false)[0];assert(h);assert(Math.abs(h.point.y-site.heightAt(p.x,p.z))<.015,'Peldaño visible coincide con altura');}
 for(let z=29.65;z<42.30;z+=.035){assert(site.canWalk(point(x,z),point(x,z+.035),.15),'Pasadizo '+z);assert(site.canWalk(point(x,z+.035),point(x,z),.15),'Retorno '+z);}
 for(let xx=x;xx<-24.9;xx+=.045)assert(site.canWalk(point(xx,35.2),point(xx+.045,35.2),.15),'Entrada lateral '+xx);
 for(let z=29.0;z<32.5;z+=.04)assert(site.canWalk(point(-9.25,z),point(-9.25,z+.04),.15),'Rampa alternativa '+z);
 assert(!site.canWalk(point(-27,33.8),point(-26.2,33.8),.15),'Muro lateral sólido');
 const actions=campusInteractions(root);for(const title of ['Servicio Médico · orientación','Sentarse · Servicio Médico','Orientación · Servicio Médico'])assert(actions.some(a=>a.title===title),title);
 for(const n of ['Losa de unión terraza existente','Viga azul continua del pasadizo','Gabinete rojo Servicio Médico','Árbol cónico Servicio Médico R23'])assert(root.getObjectByName(n),n);
 assert(!root.getObjectByName('Árbol denso junto a Administración R20'));assert(!root.getObjectByName('Jardín izquierdo R22'));
}
console.log('R23: tres peldaños, pasadizo, acceso lateral, rampa alternativa y conservación R22.5 en tres escalas.');