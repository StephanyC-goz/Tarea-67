import assert from 'node:assert/strict';
import {collectMapPoints,projectMapPoint} from '../src/world-map.js';
const actions=[{id:'door-1',kind:'door',title:'Aula 1',x:10,z:20,floor:0},{id:'lift-1',kind:'lift',title:'Ascensor A',x:5,z:9,floor:0},{id:'stairs-2',kind:'stairs',title:'Escalera',x:8,z:7,floor:1},{id:'bad',kind:'door',title:'Sin coordenadas',floor:0}];
const floor0=collectMapPoints(actions,0);assert.equal(floor0.length,2);assert.deepEqual(floor0.map(p=>p.id),['door-1','lift-1']);
const bounds={minX:0,maxX:10,minZ:0,maxZ:10};assert.deepEqual(projectMapPoint({x:0,z:0},bounds,180,14),{x:14,y:166});assert.deepEqual(projectMapPoint({x:10,z:10},bounds,180,14),{x:166,y:14});assert.equal(collectMapPoints(actions,1)[0].id,'stairs-2');
console.log('Minimapa: coordenadas reales, filtro por planta y proyección OK.');
