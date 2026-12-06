// Fase 1: físicas independientes del render y del modelo arquitectónico.
export const GRAVITY=12.5;
export function advanceJump(height,velocity,dt,limit=Infinity){
  const t=Math.max(0,Math.min(.05,dt)),cap=Math.max(0,limit);
  let next=height+velocity*t-GRAVITY*t*t/2, v=velocity-GRAVITY*t;
  if(next>=cap){next=cap;if(v>0)v=0;}
  if(next<=0&&v<=0)return {height:0,velocity:0,landed:height>0||velocity>0};
  return {height:Math.max(0,Math.min(cap,next)),velocity:v,landed:false};
}
export function sweepAxes(dx,dz,stepX,stepZ,maxStep=.08){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/maxStep));
  let blockedX=false,blockedZ=false;
  for(let i=0;i<n;i++){
    if(!blockedX&&dx!==0&&!stepX(dx/n))blockedX=true;
    if(!blockedZ&&dz!==0&&!stepZ(dz/n))blockedZ=true;
  }
  return {blockedX,blockedZ};
}
export function damp(current,target,rate,dt){return current+(target-current)*(1-Math.exp(-rate*Math.max(0,dt)));}

// Código físico de la tecla: independiente de Shift, idioma y teclas duplicadas.
const codes={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'arrowup',ArrowDown:'arrowdown',ArrowLeft:'arrowleft',ArrowRight:'arrowright',ShiftLeft:'shift',ShiftRight:'shift',ControlLeft:'control',ControlRight:'control',Space:' ',KeyC:'c',KeyV:'v',KeyE:'e',KeyF:'f',Tab:'tab',Digit1:'1',Digit3:'3',PageUp:'pageup',PageDown:'pagedown'};
export function gameKey(e){return codes[e.code]??String(e.key||'').toLowerCase();}
export function movementKeys(){
 const down=new Map();
 return {add(e){down.set(e.code||gameKey(e),gameKey(e));},delete(e){down.delete(e.code||gameKey(e));},clear(){down.clear();},has(k){return [...down.values()].includes(k);}};
}
export function movementVector(keys,yaw,speed,analog=null){
 const ax=Math.max(-1,Math.min(1,Number(analog?.x)||0));
 const az=Math.max(-1,Math.min(1,Number(analog?.y)||0));
 const x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'))+ax;
 const z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'))+az;
 const n=Math.max(1,Math.hypot(x,z)),c=Math.cos(yaw),s=Math.sin(yaw);
 return {x:(x*c+z*s)*speed/n,z:(-x*s+z*c)*speed/n};
}
export function stairBase(st,ground,floor,prevZ,count){
 const base=prevZ<=st.zTop+.25?floor-1:floor;
 return base>=0&&base<count-1&&ground.includes(st)===(base===0)?base:null;
}
export function isTyping(e){return Boolean(e.target?.closest?.('input,textarea,select,[contenteditable="true"]'));}
