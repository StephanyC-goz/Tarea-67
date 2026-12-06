// Controles táctiles sobre los mismos handlers y físicas que el teclado.
export function joystickDirections(x,z,dead=.18){
 if(Math.hypot(x,z)<dead)return [];
 const a=Math.atan2(z,x),oct=((Math.round(a/(Math.PI/4))%8)+8)%8;
 return [['d'],['d','s'],['s'],['s','a'],['a'],['a','w'],['w'],['w','d']][oct];
}
export function isTouchDevice(){return typeof window!=='undefined'&&!!window.matchMedia?.('(pointer: coarse)').matches;}
const CODES={w:'KeyW',a:'KeyA',s:'KeyS',d:'KeyD',shift:'ShiftLeft',' ':'Space',e:'KeyE',v:'KeyV',h:'KeyH',p:'KeyP',o:'KeyO',c:'KeyC',F2:'F2'};
export function mountMobileControls({canvas,keys,onLook,canLook=()=>true,onZoom=()=>{},onAction=null,canMove=()=>true,canAction=()=>true}){
 if(!isTouchDevice())return {show(){},clear(){}};
 const style=document.createElement('style');style.textContent=`
 .sw-touch{position:fixed;inset:0;z-index:9001;pointer-events:none;color:white;font:700 13px system-ui}.sw-touch[hidden]{display:none!important}
 .sw-touch-pad{position:absolute;bottom:84px;left:18px;width:116px;height:116px;border-radius:50%;border:2px solid #9dc2efaa;background:#14243a88;touch-action:none;pointer-events:auto;display:grid;place-items:center;box-shadow:0 4px 16px #0004}
 .sw-touch-stick{width:44px;height:44px;background:#deebffbd;border:2px solid white;border-radius:50%;pointer-events:none;transform:translate(0,0)}
 .sw-touch-actions{position:absolute;right:12px;bottom:84px;display:grid;grid-template-columns:repeat(2,58px);gap:8px;pointer-events:auto}
 .sw-touch-actions button{touch-action:none;min-height:46px;border:1px solid #a7c5edaa;background:#1b355bd9;color:white;font:700 12px system-ui;border-radius:12px;padding:6px;cursor:pointer}
 .sw-touch-actions button:active{background:#1767cf}
 @media(max-height:450px){.sw-touch-pad{bottom:60px;width:96px;height:96px}.sw-touch-actions{bottom:60px;grid-template-columns:repeat(3,52px);gap:4px}.sw-touch-actions button{min-height:35px}}
 `;document.head.append(style);
 const root=document.createElement('div');root.className='sw-touch';root.hidden=true;
 const pad=document.createElement('div');pad.className='sw-touch-pad';pad.setAttribute('aria-label','Joystick de movimiento');
 const stick=document.createElement('div');stick.className='sw-touch-stick';pad.append(stick);root.append(pad);
 const actions=document.createElement('div');actions.className='sw-touch-actions';root.append(actions);document.body.append(root);
 let active=false,padId=null,lookId=null,lookX=0,lookY=0,runId=null,dirs=new Set();const event=k=>({key:k,code:'Touch:'+CODES[k]});
 function sync(next){for(const k of dirs)if(!next.has(k))keys.delete(event(k));for(const k of next)if(!dirs.has(k))keys.add(event(k));dirs=next;}
 function clear(){sync(new Set());keys.delete(event('shift'));padId=null;lookId=null;runId=null;stick.style.transform='';}
 function point(e){const r=pad.getBoundingClientRect(),radius=r.width*.38,dx=(e.clientX-r.left-r.width/2)/radius,dy=(e.clientY-r.top-r.height/2)/radius,n=Math.max(1,Math.hypot(dx,dy));stick.style.transform='translate('+(dx/n*radius)+'px,'+(dy/n*radius)+'px)';sync(new Set(joystickDirections(dx,dy)));}
 pad.addEventListener('pointerdown',e=>{if(!active||!canMove()||padId!==null)return;e.preventDefault();padId=e.pointerId;pad.setPointerCapture(e.pointerId);point(e);});
 pad.addEventListener('pointermove',e=>{if(e.pointerId===padId&&active&&canMove()){e.preventDefault();point(e);}});
 function padEnd(e){if(e.pointerId!==padId)return;padId=null;sync(new Set());stick.style.transform='';}
 for(const type of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(type,padEnd);
 for(const [label,key] of [['Correr','shift'],['Saltar',' '],['Usar','e'],['Cámara','v'],['Acercar','+'],['Alejar','-'],['Teléfono','h'],['Menú','F2'],['Agachar','c'],['Órbita','o'],['Foto','p']]){
  const b=document.createElement('button');b.type='button';b.textContent=label;actions.append(b);
  if(key==='shift'){b.addEventListener('pointerdown',e=>{if(!active||!canMove())return;e.preventDefault();runId=e.pointerId;b.setPointerCapture(e.pointerId);keys.add(event('shift'));});for(const t of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,e=>{if(e.pointerId===runId){keys.delete(event('shift'));runId=null;}});}
  else b.addEventListener('click',()=>{if(!active||!canAction(key))return;if(key==='+'||key==='-'){onZoom(key==='+'?-1:1);return;}if(onAction)onAction(key);else {window.dispatchEvent(new KeyboardEvent('keydown',{key,code:CODES[key],bubbles:true,cancelable:true}));window.dispatchEvent(new KeyboardEvent('keyup',{key,code:CODES[key],bubbles:true}));}});
 }
 canvas.addEventListener('pointerdown',e=>{if(!active||!canLook()||e.pointerType==='mouse'||lookId!==null)return;e.preventDefault();lookId=e.pointerId;lookX=e.clientX;lookY=e.clientY;canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(e.pointerId!==lookId||!active||!canLook())return;e.preventDefault();onLook(e.clientX-lookX,e.clientY-lookY);lookX=e.clientX;lookY=e.clientY;});
 for(const t of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(t,e=>{if(e.pointerId===lookId)lookId=null;});
 window.addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});
 return {show(value){const next=!!value;if(next&&!canMove()&&(dirs.size||runId!==null))clear();if(active===next)return;active=next;root.hidden=!active;canvas.style.touchAction=active?'none':'';if(!active)clear();},clear};
}
