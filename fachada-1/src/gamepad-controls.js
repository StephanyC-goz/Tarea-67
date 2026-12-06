import { movementVector } from './movement-core.js';

export function gamepadMovementVector(keys,yaw,speed,analog=null) {
  if (!analog) return movementVector(keys,yaw,speed);
  const keyboard=movementVector(keys,yaw,1);
  const ax=Math.max(-1,Math.min(1,Number(analog.x)||0));
  const az=Math.max(-1,Math.min(1,Number(analog.y)||0));
  const c=Math.cos(yaw),s=Math.sin(yaw);
  const x=keyboard.x+ax*c+az*s;
  const z=keyboard.z-ax*s+az*c;
  const length=Math.max(1,Math.hypot(x,z));
  return {x:x*speed/length,z:z*speed/length};
}

export function normalizeGamepadAxis(value, deadzone = .18) {
  const axis = Number.isFinite(Number(value)) ? Math.max(-1, Math.min(1, Number(value))) : 0;
  const zone = Math.max(0, Math.min(.5, Number(deadzone) || 0));
  const magnitude = Math.abs(axis);
  return magnitude <= zone ? 0 : Math.sign(axis) * ((magnitude - zone) / (1 - zone));
}
export function readGamepadState(pad, deadzone = .18) {
  const axes = pad?.axes || [];
  const pressed = index => {
    const button = pad?.buttons?.[index];
    return typeof button === 'number' ? button > .55 : !!(button?.pressed || Number(button?.value) > .55);
  };
  return {
    connected: !!pad?.connected, id: String(pad?.id || 'Mando'),
    moveX: normalizeGamepadAxis(axes[0], deadzone), moveY: normalizeGamepadAxis(axes[1], deadzone),
    lookX: normalizeGamepadAxis(axes[2], deadzone), lookY: normalizeGamepadAxis(axes[3], deadzone),
    buttons: { jump:pressed(0), crouch:pressed(1), interact:pressed(2), phone:pressed(3), camera:pressed(4), run:pressed(5), pause:pressed(9) }
  };
}
export function createGamepadController({getGamepads,onAction=()=>{},onLook=()=>{},onStatus=()=>{},deadzone=.18}={}) {
  const getPads=getGamepads||(()=>typeof navigator!=='undefined'&&navigator.getGamepads?navigator.getGamepads():[]);
  let connected=false,previous={},smoothLookX=0,smoothLookY=0,lastState=null;
  function update(dt,{enabled=true}={}) {
    let pads=[];try{pads=Array.from(getPads()||[]);}catch{}
    const pad=pads.find(item=>item?.connected);
    if(!pad){if(connected)onStatus(false,'');connected=false;previous={};smoothLookX=smoothLookY=0;lastState=null;return null;}
    const state=readGamepadState(pad,deadzone);
    if(!connected)onStatus(true,state.id);connected=true;
    if(!enabled){previous={...state.buttons};smoothLookX=smoothLookY=0;lastState=null;return null;}
    for(const [action,pressed] of Object.entries(state.buttons))if(action!=='run'&&pressed&&!previous[action])onAction(action,state);
    previous={...state.buttons};
    const blend=1-Math.exp(-16*Math.max(0,Number(dt)||0));
    smoothLookX+=(state.lookX-smoothLookX)*blend;smoothLookY+=(state.lookY-smoothLookY)*blend;
    const result={...state,lookX:smoothLookX,lookY:smoothLookY};
    if(Math.abs(smoothLookX)+Math.abs(smoothLookY)>.002)onLook(smoothLookX,smoothLookY,dt,result);
    lastState=result;return result;
  }
  function reset(){previous={};smoothLookX=smoothLookY=0;lastState=null;if(connected)onStatus(false,'');connected=false;}
  return {update,reset,get connected(){return connected;},get state(){return lastState;}};
}
