import assert from 'node:assert/strict';
import {angleDelta,dampAngle,clampZoom,motionState,inputFocused,createGamepadInput,movementKeys,movementVector,GRAVITY} from '../src/movement-core.js';
assert.equal(GRAVITY,12.5);assert(Math.abs(angleDelta(Math.PI-.1,-Math.PI+.1)-.2)<1e-9);
assert(dampAngle(Math.PI-.1,-Math.PI+.1,12,.1)>Math.PI-.1);assert.equal(clampZoom(3,9,1.6,5.5),5.5);assert.equal(clampZoom(3,-9,1.6,5.5),1.6);
assert.equal(motionState({airborne:true,falling:true}),'falling');assert.equal(motionState({landing:true}),'landing');assert.equal(motionState({seated:true,airborne:true}),'seated');assert.equal(motionState({speed:2,running:true}),'running');assert(inputFocused({activeElement:{closest:()=>({})}}));
const keys=movementKeys(),pad={connected:true,index:0,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false}))};let actions=0;
const input=createGamepadInput(keys,{getPads:()=>[pad],onAction:()=>actions++});keys.add({key:'w',code:'KeyW'});
input.update(.016,true,true);pad.axes[0]=1;pad.axes[1]=-1;pad.buttons[0].pressed=true;input.update(.016,true,true);input.update(.016,true,true);assert.equal(actions,1);assert(keys.has('d'));assert(Math.abs(Math.hypot(...Object.values(movementVector(keys,0,3)))-3)<1e-8);
input.update(.016,true,false);assert(!keys.has('d'));assert(keys.has('w'));input.update(.016,true,true);assert(!keys.has('d'));pad.axes=[0,0,0,0];pad.buttons[0].pressed=false;input.update(.016,true,true);pad.axes[0]=1;input.update(.016,true,true);assert(keys.has('d'));pad.connected=false;input.update(.016,true,true);assert(!keys.has('d'));assert(keys.has('w'));console.log('Fase 3: ángulos, zoom, estados y mando OK');
