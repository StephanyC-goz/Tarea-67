import assert from 'node:assert/strict';
import * as THREE from 'three';
import {joystickDirections} from '../src/mobile-controls.js';
import {cycleFrame,createRain,CYCLE_SECONDS,animateCycle} from '../src/game-ambience.js';
assert.deepEqual(joystickDirections(.02,.01),[]);assert.deepEqual(joystickDirections(0,-1),['w']);assert.deepEqual(joystickDirections(1,1),['d','s']);assert.deepEqual(joystickDirections(-1,-1),['a','w']);assert.equal(cycleFrame(0).from,'day');assert.equal(cycleFrame(180).from,'night');assert.deepEqual(cycleFrame(0),cycleFrame(CYCLE_SECONDS));assert.equal(cycleFrame(45).mix,.5);
const rain=createRain(24);rain.update(.03,new THREE.Vector3(3,5,7),12);assert.equal(rain.mesh.geometry.drawRange.count,24);assert(rain.mesh.geometry.attributes.position.array.every(Number.isFinite));assert.equal(rain.mesh.material.depthWrite,false);rain.dispose();
const scene=new THREE.Scene();scene.background=new THREE.Color();scene.fog=new THREE.FogExp2(0);const hemi=new THREE.HemisphereLight(),sun=new THREE.DirectionalLight();animateCycle({scene,hemi,sun},{environmentBase:.62},0);const day=sun.intensity;animateCycle({scene,hemi,sun},{environmentBase:.62},180);assert(sun.intensity<day);console.log('R7: joystick de ocho direcciones, ciclo, lluvia y luces verificados.');
