import {INTERACTION_REVISION,promptTone,promptIdentity,shouldPromptSound,openLabPractice,openServiceGuide,sessionGuideEnabled,setSessionGuideEnabled} from './campus-experiences-r44.js';
export {INTERACTION_REVISION};
import {campusSound,playCampusSound} from './campus-audio-r48.js';
import {getInteractionVolume} from './world-extras.js';
import {boost} from './campus-education.js';
import {newProgress,loadProgress,saveProgress,installGameStyles,THEMES,hudIcon,choiceIcon} from './game-ui.js';
// Fase 3: interacción de proximidad, independiente de Three.js y del guardado del escenario.
export function nearestInteraction(items,x,z,floor,feetY=null){
 let best=null,bestScore=Infinity;
 for(const item of items){
  if(!item||item.floor!==floor||item.disabled)continue;
  if(feetY!==null&&Number.isFinite(item.y)&&Math.abs(feetY-item.y)>1.05)continue;
  const d=Math.hypot(x-item.x,z-item.z),range=item.range??1.8;
  if(!Number.isFinite(d)||d>range)continue;
  const score=d/range+(item.priority??0)*.08-(item.seatTop!==undefined?.20:0);
  if(score<bestScore){best=item;bestScore=score;}
 }
 return best;
}
export function campusInteractions(root){
 const result=[];if(!root)return result;
 root.updateWorldMatrix(true,true);
 root.traverse(o=>{
  if(!o.isGroup)return;
  const name=o.name||'';let kind,title,body;
  if(o.userData.campusAction){const p=o.getWorldPosition(o.position.clone());const a=o.userData.campusAction;result.push({floor:0,range:1.5,priority:0,...a,x:p.x,y:p.y,z:p.z,id:'cafe-r16:'+name+':'+p.x.toFixed(3)+':'+p.z.toFixed(3),object:o});return;}
  if(name==='Banca de granito oscuro'){const p=o.getWorldPosition(o.position.clone()),yaw=o.rotation.y||0;for(const [i,offset] of [-1.1,0,1.1].entries())result.push({kind:'bench',title:'Sentarse · banca',x:p.x+Math.cos(yaw)*offset,y:p.y,z:p.z-Math.sin(yaw)*offset,yaw,floor:0,range:2.55,seatTop:p.y+.55,id:'exterior:'+p.x.toFixed(3)+':'+p.z.toFixed(3)+':'+i,object:o});return;}
  else if(/Zona de seguridad|Señal de salida|Punto de reunión/i.test(name)){kind='info';title='Señalización del campus';body='Identifica los puntos de reunión y sigue las indicaciones del personal en una emergencia. Este recorrido es una simulación educativa, no un plano de evacuación certificado.';}
  else if(/Gabinete rojo e hidrante|Papelera exterior|Caseta con puertas/i.test(name)){kind='info';title=name;body=/Gabinete/.test(name)?'Equipo de protección contra incendios. No lo manipules sin capacitación y autorización.':'Elemento de servicio del campus. Consulta al personal responsable antes de utilizarlo.';}
  if(!kind)return;
  const p=o.getWorldPosition(o.position.clone());
  result.push({kind,title,body,x:p.x,y:p.y,z:p.z,yaw:o.rotation.y||0,floor:0,range:kind==='bench'?2.3:2.6,priority:kind==='bench'?1:2,object:o});
 });
 return result;
}
// Las bancas del hall V20 son bloques sin nombre. Leer las superficies reales, no añadir geometría.
export function buildingInteractions(building){
 if(!building)return [];const result=campusInteractions(building.campus?.root),hall=building.interior?.getObjectByName('Hall central SENATI · primer piso según fotos');if(!hall)return result;
 hall.updateWorldMatrix(true,true);
 const add=(kind,title,x,z)=>result.push({kind,title,x:x*(building.scaleX||1),z:z*(building.scaleZ||1),y:0,floor:0,range:2.1,id:'service:'+kind,priority:-1});add('reception','Orientación y carnet virtual',-5.1,7.1);add('safety','Reconocer señal de salida',-6.2,-.75);
 for(const o of hall.userData.hallActions||[]){const p=o.getWorldPosition(o.position.clone()),action=o.userData.hallAction;result.push({...action,id:'hall-action:'+o.name,x:p.x,y:0,z:p.z,floor:0,range:2.0,priority:-1,object:o});}
 const sx=building.scaleX||1,sz=building.scaleZ||1;
 for(const o of hall.children){if(!o.isMesh)continue;const g=o.geometry?.parameters;if(!g)continue;const p=o.getWorldPosition(o.position.clone()),near=(a,b)=>Math.abs(a-b)<.035;
  if(near(g.width,.49*sx)&&near(g.height,.07)&&near(g.depth,.48*sz)&&near(p.y,.465)){
   const side=Math.sign(p.z);if(!near(Math.abs(p.z),9.62*sz))continue;
   result.push({kind:'bench',title:'Sentarse · banca del hall',x:p.x,y:0,z:p.z,yaw:side>0?0:Math.PI,floor:0,range:2.35,seatTop:.50,id:'hall:'+p.x.toFixed(3)+':'+p.z.toFixed(3),object:o});
  }else if(near(g.width,13.84*sx)&&near(g.height,.07)&&near(g.depth,.64*sz)&&near(p.y,.465)){
   const count=Math.max(1,Math.floor(g.width/.8));for(let i=0;i<count;i++){const x=p.x-g.width/2+(i+.5)*g.width/count;result.push({kind:'bench',title:'Sentarse · banca azul',x,y:0,z:p.z,yaw:0,floor:0,range:2.3,seatTop:.50,id:'hall-blue:'+i,object:o});}
  }
 }return result;
}
export function chairInteraction(o,floor){const p=o.getWorldPosition(o.position.clone());return {kind:'chair',title:'Sentarse · silla',x:p.x,y:p.y,z:p.z,yaw:o.rotation.y-Math.PI/2,floor,range:2.25,seatTop:p.y+.62*Math.abs(o.scale.y),object:o};}
export function seatOccupied(a,players){return players.some(p=>Math.abs(p.y-a.y)<1.2&&Math.hypot(p.x-a.x,p.z-a.z)<.52);}
// ProximityPrompt: una única tarjeta flotante reutilizada. No añade mallas ni rayos por fotograma.
export function describePrompt(a,{seated=false,available=true,reason='',key=null,action=null,objectName=null}={}){
 const kind=a?.kind||'info',title=a?.title||'Interactuar';
 const objects={recycle:'Contenedor de reciclaje',bench:'Banca',chair:'Silla',door:'Puerta del aula',lift:'Ascensor',pc:'Computadora',vending:'Máquina expendedora',brochure:'Folleto ETI',activity:'Reto educativo',reception:'Recepción',safety:'Señal de seguridad',fan:'Ventilador',info:'Información del campus'};
 const actions={recycle:'Clasificar residuos',bench:'Sentarse',chair:'Sentarse',door:a?.door?.open?'Cerrar puerta':'Abrir puerta',lift:'Elegir piso',pc:'Usar computadora',vending:'Comprar producto virtual',brochure:'Recoger o devolver folleto',activity:'Resolver reto',reception:'Consultar orientación',safety:'Revisar información',fan:title,info:'Revisar información'};
 const icon=kind==='recycle'?'info':kind==='bench'||kind==='chair'?'seat':kind==='reception'||kind==='safety'?'info':kind;
 const name=objectName||(kind==='info'&&a?.title?a.title:kind==='activity'&&a?.title?a.title:null)||(kind==='bench'&&/hall/i.test(title)?'Banca del hall':kind==='bench'&&/azul/i.test(title)?'Banca azul':objects[kind]||'Objeto');
 const ready=!!available&&!a?.disabled,status=reason||(seated?'En uso por ti':!ready?'No disponible':'Disponible');return {key:key||(seated?'E / Esp.':'E'),name,action:action||(seated?'Levantarse':actions[kind]||title),icon,available:ready,status,tone:promptTone({available:ready,status,seated})};
}
export function createProximityPrompt(){
 let el=null,last='',target='',lastSound=-Infinity;
 function hide(){if(el)el.hidden=true;last='';target='';}
 function show(a,camera,canvas,options={}){
  if(!a||!canvas||options.blocked){hide();return;}
  if(!el){installGameStyles();el=document.createElement('div');el.className='senati-proximity-prompt';el.dataset.revision=INTERACTION_REVISION;el.hidden=true;el.setAttribute('role','status');el.innerHTML='<kbd class="sw-prompt-key"></kbd><span class="sw-prompt-icon"></span><div class="sw-prompt-copy"><strong></strong><span></span><small></small></div>';document.body.append(el);}
  const info=describePrompt(a,options),identity=promptIdentity(a),signature=JSON.stringify([identity,info]),now=performance.now();if(shouldPromptSound(target,identity,now,lastSound)){lastSound=now;proximitySound(info.available);}target=identity;
  if(signature!==last){el.querySelector('kbd').textContent=info.key;el.querySelector('.sw-prompt-icon').innerHTML=hudIcon(info.icon);el.querySelector('strong').textContent=info.name;el.querySelector('.sw-prompt-copy span').textContent=info.action;el.querySelector('small').textContent=info.status;el.dataset.available=String(info.available);el.dataset.tone=info.tone;last=signature;if(!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)el.animate?.([{opacity:.2,scale:'.96'},{opacity:1,scale:'1'}],{duration:160});}
  camera.updateMatrixWorld();const point=camera.position.clone().set(a.x,(a.seatTop??a.y??camera.position.y-1.1)+.95,a.z);const local=point.clone().applyMatrix4(camera.matrixWorldInverse),p=point.project(camera),r=canvas.getBoundingClientRect();
  const visible=!options.seated&&local.z<0&&Math.abs(p.x)<.92&&Math.abs(p.y)<.90&&p.z<1;
  el.hidden=false;const half=el.offsetWidth/2+8,h=el.offsetHeight+8;
  el.style.left=Math.max(r.left+half,Math.min(r.right-half,visible?r.left+(p.x+1)*r.width/2:r.left+r.width/2))+'px';
  el.style.top=Math.max(r.top+h,Math.min(r.bottom-86,visible?r.top+(1-p.y)*r.height/2:r.top+r.height*.76))+'px';
 }
 return {show,hide};
}
export function doorCandidates(building,floor){
 if(!building)return [];
 return (building.classroomDoors||[]).filter(d=>d.floor===floor).map(d=>({kind:'door',title:d.open?'Cerrar puerta del aula':'Abrir puerta del aula',x:d.x,z:d.z,floor,range:1.8,door:d}));
}
export function liftCandidates(building,floor){
 return (building?.elevatorsByFloor?.(floor)||[]).map(lift=>({kind:'lift',title:'Elegir piso del ascensor',x:lift.x,z:lift.accessZ,floor,range:2.2,lift}));
}
export function floorChoices(count,current){
 return Array.from({length:count},(_,i)=>({key:String(i+1),label:'Piso '+(i+1)+(i===current?' (actual)':''),value:i,disabled:i===current}));
}
export function doorCanToggle(door,x,z){
 return !door.open||Math.abs(x-door.x)>door.halfWidth+.30||Math.abs(z-door.z)>.55;
}
export const COMPUTER_TASKS=Object.freeze([
 {key:'1',label:'Fundamentos de redes',question:'¿Qué dispositivo conecta redes diferentes?',answers:['Router','Teclado','Monitor'],correct:0,detail:'Un router dirige paquetes entre redes.'},
 {key:'2',label:'Programación',question:'¿Qué estructura permite repetir instrucciones?',answers:['Variable','Bucle','Comentario'],correct:1,detail:'Un bucle repite instrucciones mientras se cumpla una condición.'},
 {key:'3',label:'Seguridad digital',question:'¿Cuál es la mejor práctica para una cuenta?',answers:['Compartir la clave','Reutilizar una contraseña','Usar contraseña única y segundo factor'],correct:2,detail:'Una contraseña única y el segundo factor reducen el riesgo de acceso no autorizado.'}
]);
// Panel de teclado: no necesita salir de pointer lock ni interrumpe la cámara del editor.
export function createInteractionPanel(onChange=()=>{},storageKey=null){
 let active=null,element=null,key=storageKey,disposeRender=null,session=key?loadProgress(key):createCampusSession();
 function save(){saveProgress(key,session);}
 function setProfile(next){close();key=next;session=loadProgress(key);}
 function choose(choice){if(!active||choice.disabled)return;playCampusSound('select');const cb=active.callback;close();cb(choice.value??choice.key);save();}
 function ensure(){
  if(element)return element;
  installGameStyles();element=document.createElement('section');element.className='senati-game-panel';element.hidden=true;element.setAttribute('role','dialog');element.setAttribute('aria-label','Interacción del campus');element.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,90vw);max-height:80vh;overflow:auto;background:#10243b;color:#f2f7ff;border:1px solid #547fa8;border-radius:16px;padding:20px;box-shadow:0 18px 70px #0008;z-index:99999;font:15px/1.5 system-ui,sans-serif;';
  document.body.append(element);return element;
 }
 function close(){if(!active)return false;disposeRender?.();disposeRender=null;active=null;if(element)element.hidden=true;save();onChange(false);return true;}
 function open(title,body,choices=[],callback=()=>{},options={}){
  disposeRender?.();disposeRender=null;active={choices,callback};playCampusSound('menu');const el=ensure();el.replaceChildren();el.style.setProperty('--accent',options.accent||THEMES[session.theme]||THEMES.blue);save();
  const top=document.createElement('div');top.className='sw-panel-top';top.textContent='SENATI WORLD • '+(options.phone?'PHONE':'CAMPUS');const closeButton=document.createElement('button');closeButton.type='button';closeButton.className='sw-close';closeButton.textContent='Q ×';closeButton.setAttribute('aria-label','Cerrar menú (Q)');closeButton.onclick=close;top.append(closeButton);el.append(top);
  const h=document.createElement('h2');h.textContent=title;h.style.cssText='margin:0 0 10px;font-size:21px';el.append(h);
  const p=document.createElement('p');p.textContent=body;el.append(p);
  if(typeof options.render==='function'){const host=document.createElement('div');host.className='sw-app-content';const cleanup=options.render(host);if(typeof cleanup==='function')disposeRender=cleanup;el.append(host);}
  const choicesEl=document.createElement('div');if(options.phone)choicesEl.className='sw-phone-grid';else if(options.grid)choicesEl.className='sw-inventory-grid';for(const choice of choices){if(choice.visualOnly)continue;const row=document.createElement('button');row.type='button';row.className='sw-choice';row.disabled=!!choice.disabled;const k=document.createElement('span');k.className='sw-key';k.textContent=choice.key;const label=document.createElement('span');label.textContent=choice.label;if(options.phone||options.grid){const icon=document.createElement('span');icon.className='sw-choice-icon';icon.innerHTML=hudIcon(choiceIcon(choice));row.append(k,icon,label);}else row.append(k,label);row.onclick=()=>choose(choice);choicesEl.append(row);}el.append(choicesEl);
  const hint=document.createElement('small');hint.textContent='Pulsa la tecla indicada · Q para cerrar';el.append(hint);el.hidden=false;onChange(true);
 }
 function handle(e){
  if(!active)return false;
  if(/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||'')&&e.key!=='Escape')return false;
  const key=String(e.key||'').toLowerCase();if(['h','i','j','k'].includes(key)){close();return false;}if(key==='escape'){close();return false;}
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return true;
  if(key==='q'){close();return true;}
  const choice=active.choices.find(c=>c.key===key&&!c.disabled);
  if(choice)choose(choice);
  return true;
 }
 function campus(action){return openCampusAction({open},session,action);}
 function computer(title='Computadora del aula'){
  open(title,'Selecciona una actividad de aprendizaje.',[...COMPUTER_TASKS,{key:'4',label:'Prácticas guiadas de diagnóstico',value:'lab'}], key=>{
   if(key==='lab'){openLabPractice({open},()=>computer(title));return;}
   const task=COMPUTER_TASKS.find(t=>t.key===key);if(!task)return;
   open(task.label,task.question,task.answers.map((label,i)=>({key:String(i+1),label,value:i})),i=>{
    const id='pc:'+task.key,first=i===task.correct&&!session.completed.has(id);if(first){session.completed.add(id);session.credits=Math.min(999,session.credits+3);interactionSound('reward');}save();open(i===task.correct?'Respuesta correcta':'Revisa tu respuesta',task.detail+(first?' · +3 créditos y 40 XP':''),[{key:'1',label:'Otra actividad'}],()=>computer(title));
   });
  });
 }
 return {open,close,handle,computer,campus,save,setProfile,get session(){return session;},get active(){return !!active;}};
}

// Rig articulado de asiento independiente de la animación de caminar.
export function addSeatLeg(THREE,pivot,box,w,h,d,pants,shoe){
 const normal=[...pivot.children],seat=new THREE.Group();pivot.add(seat);seat.visible=false;
 box(seat,w,.37,d,0,-.185,0,pants);
 const knee=new THREE.Group();knee.position.y=-.37;knee.rotation.x=-Math.PI/2;seat.add(knee);
 box(knee,w*.94,.34,d*.94,0,-.17,0,pants);
 box(knee,w+.035,.105,d+.10,0,-.36,-.045,shoe);
 pivot.userData.seatLeg={normal,seat,knee};
}
export function poseSeatLeg(pivot,seated){
 const rig=pivot.userData.seatLeg;if(!rig)return;
 for(const o of rig.normal)o.visible=!seated;rig.seat.visible=seated;
 if(seated){pivot.rotation.x=Math.PI/2;rig.knee.rotation.x=-Math.PI/2;}
}

export const VIRTUAL_PRODUCTS=Object.freeze({cafe:[{name:'Sándwich',price:4},{name:'Café',price:3},{name:'Agua',price:2},{name:'Jugo',price:3},{name:'Galletas',price:2}],drink:[{name:'Agua',price:2},{name:'Jugo',price:3},{name:'Bebida fría',price:3}],snack:[{name:'Galletas',price:2},{name:'Barra de cereal',price:3},{name:'Snack salado',price:3}]});
export function createCampusSession(){return newProgress();}
export const CAFE_MENU=Object.freeze([
 {name:'Bebidas',products:[{name:'Café',price:3},{name:'Agua',price:2},{name:'Jugo',price:3}]},
 {name:'Desayunos',products:[{name:'Desayuno virtual',price:5}]},
 {name:'Sándwiches',products:[{name:'Sándwich',price:4},{name:'Sándwich de queso',price:5}]},
 {name:'Bocadillos',products:[{name:'Galletas',price:2},{name:'Snack salado',price:3}]},
 {name:'Postres',products:[{name:'Postre virtual',price:4}]},
 {name:'Almuerzos',products:[{name:'Almuerzo virtual',price:8}]}
]);
export function openCafeMenu(panel,session,a){
 const status=()=> 'Saldo: '+session.credits+' SenaPoints · Menú y precios ficticios de la simulación.';
 function main(){panel.open('Cafetería SENATI',status(),[...CAFE_MENU.map((c,i)=>({key:String(i+1),label:c.name,value:i})),{key:'7',label:'Historial de pedidos',value:'history'}],i=>{
 if(i==='history'){const rows=(session.vendingLedger||[]).slice(-8).reverse();panel.open('Historial de pedidos',rows.length?rows.map(p=>p.name+' · '+p.price+' SP').join(' | '):'Todavía no hay compras.',[{key:'1',label:'Volver al menú'}],main);return;}
 const c=CAFE_MENU[i];if(!c)return;panel.open(c.name,status(),[...c.products.map((p,k)=>({key:String(k+1),label:p.name+' · '+p.price+' SP',value:k,disabled:session.credits<p.price})),{key:'0',label:'Volver',value:'back'}],k=>{
 if(k==='back'){main();return;}const p=c.products[k];if(!p)return;panel.open('Confirmar pedido',p.name+' · '+p.price+' SP. '+status(),[{key:'1',label:'Confirmar',value:true},{key:'0',label:'Cancelar',value:false}],yes=>{
 if(!yes){main();return;}if(!purchaseVirtual(session,p)){panel.open('Pedido no realizado','Saldo insuficiente o mochila llena.',[{key:'1',label:'Volver'}],main);return;}
 interactionSound('buy');playCampusSound('vending');a.use?.();panel.open('Pedido entregado',p.name+' añadido a la mochila. '+status(),[{key:'1',label:'Consumir ahora',value:true},{key:'0',label:'Guardar en mochila',value:false}],consume=>{if(consume){const n=session.items.indexOf(p.name);if(n>=0){session.items.splice(n,1);boost(session);session.consumeVisualUntil=Date.now()+1800;}interactionSound('tap');}main();});
 });});});}
 main();return true;
}
export function purchaseVirtual(session,product){if(session.items.length>=200||!product||!Number.isInteger(product.price)||product.price<=0||!Number.isInteger(session.credits)||session.credits<product.price)return false;session.credits-=product.price;session.items.push(product.name);if(Array.isArray(session.vendingLedger)){session.vendingLedger.push({name:product.name,price:product.price,at:Date.now()});if(session.vendingLedger.length>60)session.vendingLedger.shift();}return true;}
export function toggleBrochure(session){session.brochure=!session.brochure;return session.brochure;}
// Legacy public contracts delegate to the single R48 mixer.
export function cafeAmbience(active,distance=0){if(!active&&distance===0)campusSound().stopScene();}
function proximitySound(available){playCampusSound(available?'near':'nearBlocked');}
export function interactionSound(type='tap'){playCampusSound(type);}
export function createViewTransition(){let from=null,t=0;return {begin(camera){from=camera.clone();t=0;},clear(){from=null;},sample(camera,dt){if(!from)return camera;t+=Math.min(.05,Math.max(0,dt));const f=Math.min(1,t/.28);if(f===1){from=null;return camera;}const k=f*f*(3-2*f);const result=camera.clone();result.position.lerpVectors(from.position,camera.position,k);result.quaternion.copy(from.quaternion).slerp(camera.quaternion,k);result.updateMatrixWorld();return result;}};}
const TASKS={network:{q:'¿Qué dispositivo conecta redes diferentes?',answers:['Router','Monitor','Teclado'],correct:0},code:{q:'¿Qué estructura repite instrucciones?',answers:['Comentario','Bucle','Variable'],correct:1},orientation:{q:'¿Qué debes seguir al evacuar?',answers:['Las señales y al personal','Los rumores','El ascensor'],correct:0}};
export function openCampusAction(panel,session,a){
 const stock=()=> 'Créditos virtuales: '+session.credits+' · Mochila: '+(session.items.join(', ')||'vacía')+(session.brochure?' · Folleto ETI':'');
 if(a.kind==='recycle'){const items=[['Botella de plástico','Plástico'],['Hoja de papel','Papel'],['Cáscara de fruta','Orgánico']],item=items[Math.floor(Date.now()/1000)%items.length];panel.open('Reciclaje del campus','¿En qué categoría depositarías: '+item[0]+'?',['Papel','Plástico','Orgánico'].map((label,n)=>({key:String(n+1),label,value:label})),v=>{const ok=v===item[1];interactionSound(ok?'reward':'error');panel.open(ok?'Residuo clasificado':'Revisa la clasificación',item[0]+' corresponde a '+item[1]+'. Actividad educativa sin recompensa monetaria.');});return true;}
 if(a.kind==='reception'){panel.open('Orientación SENATI','Solicita un carnet virtual de la simulación o abre el teléfono (H) para consultar el tour y las especialidades.',[{key:'1',label:'Activar carnet virtual'},{key:'2',label:'Atención estudiantil y consultas',value:'service'},{key:'3',label:sessionGuideEnabled()?'Ocultar asistente virtual':'Mostrar asistente virtual',value:'npc'}],v=>{if(v==='npc'){const on=setSessionGuideEnabled(!sessionGuideEnabled());interactionSound('tap');panel.open(on?'Asistente virtual activado':'Asistente virtual desactivado',on?'Personaje holográfico local sobre el exhibidor existente del atrio, si está disponible. No es otro jugador.':'El asistente se ha retirado de la sesión.',[{key:'1',label:'Volver a orientación'}],()=>openCampusAction(panel,session,a));return;}if(v==='service'){openServiceGuide(panel,()=>openCampusAction(panel,session,a));return;}session.card=true;interactionSound('reward');panel.open('Carnet activado','Consulta tu carnet con la tecla 1. No es una credencial oficial.');});return true;}
 if(a.kind==='safety'){panel.open('Seguridad del campus','Reconoce la señalización y sigue al personal. Abre Tablet ETI (3) y selecciona Simulacro de seguridad para practicar el protocolo.',[{key:'1',label:'Consultar servicios y seguridad',value:'service'}],()=>openServiceGuide(panel,()=>openCampusAction(panel,session,a)));return true;}
 if(a.kind==='info'&&a.body){panel.open(a.title||'Información del campus',a.body,[{key:'1',label:'Consultar orientación',value:'service'}],()=>openServiceGuide(panel,()=>openCampusAction(panel,session,a)));return true;}
 if(a.kind==='vending'&&a.machine==='cafe')return openCafeMenu(panel,session,a);
 if(a.kind==='vending'){const products=VIRTUAL_PRODUCTS[a.machine];if(!products)return false;interactionSound('tap');panel.open(a.title,stock()+' · No se usa dinero real.',products.map((p,i)=>({key:String(i+1),label:p.name+' · '+p.price+' créditos',value:i,disabled:session.credits<p.price})),i=>{
  const p=products[i];if(purchaseVirtual(session,p)){interactionSound('buy');playCampusSound('vending');a.use?.();panel.open('¡Producto entregado!',p.name+' se añadió a tu mochila. '+stock(),[{key:'1',label:'Usar producto',value:1}],()=>{const n=session.items.indexOf(p.name);if(n>=0){session.items.splice(n,1);boost(session);session.consumeVisualUntil=Date.now()+1800;}interactionSound('tap');panel.open('Producto utilizado',stock());});}else{interactionSound('error');panel.open('Créditos insuficientes',stock());}
 });return true;}
 if(a.kind==='brochure'){const held=toggleBrochure(session);a.use?.(held);interactionSound('paper');panel.open(held?'Folleto recogido':'Folleto devuelto',stock());return true;}
 if(a.kind==='activity'){const task=TASKS[a.activity];if(!task)return false;panel.open(a.title,task.q,task.answers.map((label,i)=>({key:String(i+1),label,value:i})),i=>{
  const correct=i===task.correct,first=correct&&!session.completed.has(a.activity);if(first){session.completed.add(a.activity);session.credits=Math.min(999,session.credits+3);}interactionSound(correct?'reward':'error');panel.open(correct?'¡Reto superado!':'Intenta otra vez',(first?'+3 créditos. ':correct?'Reto ya completado. ':'Revisa tu respuesta. ')+stock(),[{key:'1',label:'Volver'}],()=>openCampusAction(panel,session,a));});return true;}
 return false;
}
