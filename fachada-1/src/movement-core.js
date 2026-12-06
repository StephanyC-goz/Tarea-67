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
export function movementVector(keys,yaw,speed){
 const x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
 const z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
 const n=Math.max(1,Math.hypot(x,z)),c=Math.cos(yaw),s=Math.sin(yaw);
 return {x:(x*c+z*s)*speed/n,z:(-x*s+z*c)*speed/n};
}
export function stairBase(st,ground,floor,prevZ,count){
 const base=prevZ<=st.zTop+.25?floor-1:floor;
 return base>=0&&base<count-1&&ground.includes(st)===(base===0)?base:null;
}
export function isTyping(e){return Boolean(e.target?.closest?.('input,textarea,select,[contenteditable="true"]'));}

 // Fase 3: extensiones visuales y de entrada; la física original permanece intacta.
export function angleDelta(from,to){return Math.atan2(Math.sin(to-from),Math.cos(to-from));}
export function dampAngle(from,to,rate,dt){return from+angleDelta(from,to)*(1-Math.exp(-rate*Math.max(0,dt)));}
export function clampZoom(value,delta,min,max){return Math.max(min,Math.min(max,value+delta));}
export function motionState({seated=false,crouched=false,airborne=false,falling=false,landing=false,speed=0,running=false}={}){return seated?'seated':airborne?(falling?'falling':'jumping'):landing?'landing':crouched?'crouched':speed>.15?(running?'running':'walking'):'idle';}
export function inputFocused(doc=globalThis.document){return !!doc?.activeElement?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]');}
export function dispatchGameAction(k,target=globalThis.window){const code={' ':'Space',c:'KeyC',e:'KeyE',v:'KeyV'}[k];if(code&&target)for(const type of ['keydown','keyup'])target.dispatchEvent(new KeyboardEvent(type,{key:k,code,bubbles:true,cancelable:true}));}
export function createGamepadInput(keys,{onLook=()=>{},onAction=()=>{},getPads=()=>globalThis.navigator?.getGamepads?.()||[]}={}){
 const held=new Set(),buttons=new Set();let armed=false,index=null;
 const ev=k=>({key:k,code:'Pad:'+k});
 function clear(){for(const k of held)keys.delete(ev(k));held.clear();buttons.clear();armed=false;index=null;}
 function update(dt,enabled,allowed){
  if(!enabled||!allowed){clear();return;}let p;try{p=Array.from(getPads()).find(p=>p?.connected&&p.mapping==='standard');}catch{clear();return;}if(!p){clear();return;}
  if(index!==p.index){clear();index=p.index;}
  const axis=n=>Number.isFinite(p.axes[n])?p.axes[n]:0,press=n=>!!p.buttons[n]?.pressed;
  const x=axis(0),z=axis(1),rx=axis(2),ry=axis(3);
  if(!armed){armed=Math.hypot(x,z)<.22&&Math.hypot(rx,ry)<.22&&![0,1,2,3,4,12,13,14,15].some(press);return;}
  const next=new Set();if(x<-.25||press(14))next.add('a');if(x>.25||press(15))next.add('d');if(z<-.25||press(12))next.add('w');if(z>.25||press(13))next.add('s');if(press(4))next.add('shift');
  for(const k of held)if(!next.has(k))keys.delete(ev(k));for(const k of next)keys.add(ev(k));held.clear();for(const k of next)held.add(k);
  const dead=v=>Math.abs(v)<.22?0:Math.sign(v)*(Math.abs(v)-.22)/.78;onLook(dead(rx)*Math.min(.05,dt)*420,dead(ry)*Math.min(.05,dt)*420);
  for(const [n,k] of [[0,' '],[1,'c'],[2,'e'],[3,'v']]){if(press(n)){if(!buttons.has(n))onAction(k);buttons.add(n);}else buttons.delete(n);}
 }
 return {update,clear};
}
