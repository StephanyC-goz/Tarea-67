import assert from 'node:assert/strict';
import {advanceJump,sweepAxes,damp,gameKey,movementKeys,movementVector,stairBase} from '../src/movement-core.js';
for(const dt of [1/30,1/60,1/120]){
 let h=0,v=4.4,peak=0,landed=false;
 for(let i=0;i<300;i++){const r=advanceJump(h,v,dt);h=r.height;v=r.velocity;peak=Math.max(peak,h);if(r.landed){landed=true;break;}}
 assert(landed);assert(h===0&&v===0);assert(Math.abs(peak-4.4**2/25)<.02);
}
let h=0,v=4.4;for(let i=0;i<20;i++){const r=advanceJump(h,v,.016,.23);h=r.height;v=r.velocity;assert(h<=.23);}
let x=0,z=0;const hit=sweepAxes(2,1,s=>{if(x+s>=.41)return false;x+=s;return true;},s=>{z+=s;return true;});assert(x<.41&&x>.30);assert(Math.abs(z-1)<1e-8);assert(hit.blockedX&&!hit.blockedZ);
assert(damp(0,1,12,.1)>0&&damp(0,1,12,.1)<1);
console.log('Fase 1: salto, gravedad, techo, subpasos, deslizamiento y suavizado OK.');

const keys=movementKeys();const ev=(code,key)=>({code,key});
keys.add(ev('KeyW','W'));assert(keys.has('w'));
for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){const v=movementVector(keys,yaw,5);assert(Math.abs(v.x+Math.sin(yaw)*5)<1e-8);assert(Math.abs(v.z+Math.cos(yaw)*5)<1e-8);}
keys.add(ev('ArrowUp','ArrowUp'));keys.delete(ev('KeyW','w'));assert(keys.has('arrowup'));keys.add(ev('ShiftLeft','Shift'));keys.add(ev('ShiftRight','Shift'));keys.delete(ev('ShiftLeft','Shift'));assert(keys.has('shift'));keys.clear();assert(!keys.has('shift')&&!keys.has('arrowup'));
keys.add(ev('KeyW','w'));keys.add(ev('KeyD','d'));const diag=movementVector(keys,Math.PI/4,5);assert(Math.abs(Math.hypot(diag.x,diag.z)-5)<1e-8);
const g={zTop:-4},u={zTop:-3};assert.equal(stairBase(g,[g],0,2,6),0);assert.equal(stairBase(g,[g],1,-4.1,6),0);assert.equal(stairBase(u,[g],0,2,6),null);assert.equal(stairBase(u,[g],1,2,6),1);assert.equal(stairBase(u,[g],5,2,6),null);
assert.equal(advanceJump(.7,-1,.016,.3).height,.3);
console.log('Regresiones: teclas físicas, doble Shift, movimiento relativo a cámara, diagonales, escaleras y techo OK.');
