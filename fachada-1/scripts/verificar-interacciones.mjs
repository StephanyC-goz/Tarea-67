import assert from 'node:assert/strict';
import {nearestInteraction,floorChoices,doorCanToggle,campusInteractions,doorCandidates,liftCandidates} from '../src/interaction-core.js';
import * as THREE from 'three';
const a={x:1,z:0,floor:0,range:2},b={x:.3,z:0,floor:1,range:2};
assert.equal(nearestInteraction([a,b],0,0,0),a);assert.equal(nearestInteraction([a,b],0,0,2),null);assert.equal(nearestInteraction([a],4,0,0),null);
assert.equal(nearestInteraction([a,{...a,x:.1,disabled:true}],0,0,0),a);
assert.equal(floorChoices(6,3).length,6);assert(floorChoices(6,3)[3].disabled);assert.equal(floorChoices(6,3)[5].value,5);
const door={x:0,z:0,open:true,halfWidth:.6,floor:1};assert(!doorCanToggle(door,.1,.1));assert(doorCanToggle(door,0,1));assert(doorCanToggle({...door,open:false},0,0));
const root=new THREE.Group();root.position.x=5;const bench=new THREE.Group();bench.name='Banca de granito oscuro';bench.position.set(2,1,3);root.add(bench);
const actions=campusInteractions(root);assert.equal(actions.length,3);assert.equal(actions[1].x,7);assert.equal(actions[0].y,1);assert.equal(actions[0].kind,'bench');assert.equal(bench.parent,root);
assert.equal(doorCandidates({classroomDoors:[door]},0).length,0);assert.equal(liftCandidates({elevatorsByFloor:()=>[{x:2,accessZ:3}]},1)[0].z,3);
console.log('Fase 3: proximidad, pisos, límites de puerta y mobiliario estático OK.');

import {buildingInteractions,chairInteraction,seatOccupied} from '../src/interaction-core.js';
import {buildPiramideSENATI} from '../src/piramide-senati.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
const model=buildPiramideSENATI(new THREE.Group(),{width:56,depth:38,levelHeight:3.8});const seats=buildingInteractions(model).filter(a=>a.seatTop!==undefined);const hall=seats.filter(a=>a.id.startsWith('hall:'));const blue=seats.filter(a=>a.id.startsWith('hall-blue:'));const outdoor=seats.filter(a=>a.id.startsWith('exterior:'));assert.equal(hall.length,16);assert(blue.length>=10);assert(outdoor.length>=9);for(const seat of seats){assert.equal(nearestInteraction([seat],seat.x+.8,seat.z,0,seat.y),seat);assert.equal(nearestInteraction([seat],seat.x,seat.z,1,seat.y),null);assert(!seatOccupied(seat,[]));assert(seatOccupied(seat,[seat]));}console.log('Asientos reales V20:',outdoor.length,'exteriores,',hall.length,'hall,',blue.length,'banca azul');

import {addSeatLeg,poseSeatLeg} from '../src/interaction-core.js';
const leg=new THREE.Group(),mat=new THREE.MeshStandardMaterial(),original=new THREE.Mesh(new THREE.BoxGeometry(.1,.5,.1),mat);leg.add(original);addSeatLeg(THREE,leg,(p,w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o;},.18,.71,.19,mat,mat);poseSeatLeg(leg,true);assert(!original.visible&&leg.userData.seatLeg.seat.visible);assert.equal(leg.rotation.x,Math.PI/2);poseSeatLeg(leg,false);assert(original.visible&&!leg.userData.seatLeg.seat.visible);

import {findGuideAnchor} from '../src/campus-experiences-r44.js';const standR44=findGuideAnchor(model);assert(standR44,'El asistente R44 requiere el exhibidor real del atrio original');const standBounds=new THREE.Box3().setFromObject(standR44);assert(standBounds.min.x<standBounds.max.x&&standBounds.max.y>1.69);console.log('R44: anclaje del asistente verificado en el modelo arquitectónico real.');
