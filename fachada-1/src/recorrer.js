import {speedBoost} from './campus-education.js';
import {attachShopWear} from './world-shop.js';
import {createWorldLoading,submitExistingLogout} from './world-loading.js';
import {createGameHUD,THEMES} from './game-ui.js';
import * as THREE from 'three';
import {createSessionGuide} from './campus-experiences-r44.js';
import {campusSound,playCampusSound,surfaceFor} from './campus-audio-r48.js';
import {nearestInteraction,buildingInteractions,chairInteraction,createProximityPrompt,addSeatLeg,poseSeatLeg,doorCandidates,liftCandidates,floorChoices,doorCanToggle,createInteractionPanel,interactionSound,createViewTransition,cafeAmbience} from './interaction-core.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {advanceJump,sweepAxes,damp,gameKey,movementKeys,movementVector,stairBase,isTyping} from './movement-core.js';
import {MOVEMENT_REVISION,smoothAngle,cameraZoom,motionLabel,textFocus,inputBlocked,createGamepadInput,dispatchGameAction,readCameraPrefs,saveCameraPrefs} from './movement-camera-r42.js';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { createSceneModel } from './scene-models.js';
import { buildPiramideSENATI } from './piramide-senati.js';
import {mountMobileControls,isTouchDevice} from './mobile-controls.js';
import {mountGraphicsQuality,renderEnhanced,applyVisualClimate,enableWorldWeather,enableInteriorLighting} from './calidad-grafica.js';
import { isDefaultEntrancePerson, isOldFrontExitSign } from './exterior-campus.js';
import { insideFootprint, canCrossBuilding, canOccupyPyramidInterior } from './exterior-navigation.js';
import {roomsForFloor,ev52DeskPositions,DEFAULT_PYRAMID_WIDTH,DEFAULT_PYRAMID_DEPTH,DEFAULT_LEVEL_HEIGHT} from './ev52-layout.js';

const $=id=>document.getElementById(id);const loading=createWorldLoading();
const host=$('render-area');
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
renderer.setPixelRatio(Math.min(1.75,window.devicePixelRatio||1));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
const camera=new THREE.PerspectiveCamera(78,1,.08,320);
camera.rotation.order='YXZ';
const walk=new PointerLockControls(camera,renderer.domElement);let touchActive=false,hudCursor=false;const walkActive=()=>walk.isLocked||touchActive||hudCursor;
walk.pointerSpeed=.85;
const world=new THREE.Scene();const r44Guide=createSessionGuide(THREE,world);world.background=new THREE.Color(0xbadbf2);
world.fog=new THREE.Fog(0xbadbf2,175,325);
const hemi=new THREE.HemisphereLight(0xf6faff,0xbabcb2,2.0);world.add(hemi);
const sun=new THREE.DirectionalLight(0xfff9e8,1.45);sun.position.set(-34,67,42);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-50;sun.shadow.camera.right=50;sun.shadow.camera.top=50;sun.shadow.camera.bottom=-50;world.add(sun);
const skyFill=new THREE.DirectionalLight(0xb3d9ff,.55);skyFill.position.set(-24,18,-18);world.add(skyFill);
const graphicsQuality=mountGraphicsQuality({container:document.querySelector('.walk-sidebar .settings'),renderer,sun,scene:world,shadowRadius:55});
applyVisualClimate({renderer,scene:world,hemi,sun,fill:skyFill},'day');
let frameSamples=0,lastFpsSample=0;
let sceneRoot=new THREE.Group();world.add(sceneRoot);
let furniture=new THREE.Group();sceneRoot.add(furniture);
let building=null,doorOpen=true,kind='piramide',currentFloor=0,totalFloors=6;
let W=DEFAULT_PYRAMID_WIDTH,D=DEFAULT_PYRAMID_DEPTH,H=DEFAULT_LEVEL_HEIGHT,frontZ=16.8,sideLeft=-21.5,sideRight=24,backZ=-16.55;
let items=[],collisionBoxes=[],stairRoute=null,stationPositions=[],seatedAt=null,pcOpen=false;
const keys=movementKeys();const velocity=new THREE.Vector3();let started=false;
let individualPhoto=false,localGesture='',gestureUntil=0;let walkVisual={fps:0};let campusActions=[],furnitureActions=[],restSeat=null;const stoppedFans=new Set();const walkTransition=createViewTransition();const prompt=createProximityPrompt();const interactPanel=createInteractionPanel(active=>{keys.clear();velocity.set(0,0,0);walk.enabled=!active;},'individual');const gameHUD=createGameHUD(interactPanel,{mode:'Individual',shopTHREE:THREE,controlOptions:()=>['sensitivity','fov','walkSmoothR42','walkPadR42'].map((id,i)=>{const el=$(id);return {label:['Sensibilidad','Campo visual','Zoom y aterrizaje suaves','Mando estándar'][i],type:el.type,min:el.min,max:el.max,step:el.step,value:el.type==='checkbox'?el.checked:el.value,apply:v=>{if(el.type==='checkbox')el.checked=v;else el.value=v;el.dispatchEvent(new Event(el.type==='checkbox'?'change':'input',{bubbles:true}));}};}),onWear:equipped=>attachShopWear(THREE,avatarBody,equipped,{shirtMaterial:uniform,shoeMaterials:[shoe],hairMaterials:[hair]}),onExit:()=>{if(walk.isLocked)walk.unlock();stopTouch();gameHUD.hide();},onLogout:()=>{if(walk.isLocked)walk.unlock();stopTouch();submitExistingLogout();},onCapture:()=>{individualPhoto=true;},onShopGesture:g=>{if(restSeat||seatedAt||pcOpen||stairRoute){$('status').textContent='Termina la actividad antes de usar gestos.';return;}if(!thirdPerson)toggleCamera();localGesture=g;gestureUntil=performance.now()+6000;},onGesture:g=>{if(restSeat||seatedAt||pcOpen||stairRoute){$('status').textContent='Levántate o termina la actividad antes de usar gestos.';return;}if(!thirdPerson)toggleCamera();localGesture=g;gestureUntil=performance.now()+3500;},onRespawn:()=>{if(seatedAt||restSeat||pcOpen||stairRoute){$('status').textContent='Levántate y finaliza la actividad antes de reaparecer.';return;}setFloor(0);resetCamera();},getTelemetry:()=>walkVisual,getName:()=>document.querySelector('.welcome')?.textContent?.replace(/^Hola,\s*/,'').replace(/\s*·\s*(Administrador|Alumno|Visitante)\s*$/,'').trim()||'Estudiante SENATI',getLocation:()=>kind==='piramide'&&building&&!insideFootprint(camera.position.x,camera.position.z,building.footprint)?'Exterior SENATI':kind==='piramide'?'Pirámide SENATI':'Aula de cómputo',getMap:n=>building&&kind==='piramide'?{area:n===0?building.campus.bounds:building.footprint,footprint:building.footprint,walls:building.floorWallBoxes?.[n]||[]}:null,getNotice:()=>$('status').textContent,graphicsOptions:()=>Array.from(graphicsQuality.select.options,o=>({value:o.value,label:o.textContent,active:o.value===graphicsQuality.value,apply:()=>graphicsQuality.apply(o.value)})),onClimate:value=>applyVisualClimate({renderer,scene:world,hemi,sun,fill:skyFill},value),getActions:()=>campusActions,onCamera:()=>toggleCamera(),onOutfit:value=>uniform.color.set(value==='original'?'#1760ac':THEMES[value])});
// La cámara lógica conserva las coordenadas originales para puertas y colisiones.
// La cámara de renderizado se separa de ella: no desplaza al jugador.
const viewCamera=new THREE.PerspectiveCamera(78,1,.08,320);
let thirdPerson=false,crouched=false,jumpHeight=0,jumpVelocity=0,eyeOffset=0,walkPhase=0,orbitDistance=3.2,visualOrbitDistance=3.2,visualWalkSpeed=0,landingVisual=0;
function resetMotion(){keys.clear();velocity.set(0,0,0);jumpHeight=jumpVelocity=eyeOffset=0;crouched=false;visualWalkSpeed=landingVisual=0;}
function grounded(){return jumpHeight===0&&jumpVelocity===0;}
function jumpLimit(){return kind!=='piramide'||(building&&insideFootprint(camera.position.x,camera.position.z,building.footprint))?Math.max(0,H-1.90):1.2;}
function tryJump(){if(!restSeat&&!interactPanel.active&&!seatedAt&&!pcOpen&&grounded()&&!stairRoute&&jumpLimit()>.15){crouched=false;jumpVelocity=4.4;}}
enableWorldWeather(renderer,world,()=>started&&kind==='piramide'&&currentFloor===0&&building&&!insideFootprint(camera.position.x,camera.position.z,building.footprint));
enableInteriorLighting(renderer,()=>kind!=='piramide'||currentFloor>0||!!building&&insideFootprint(camera.position.x,camera.position.z,building.footprint));
function toggleCamera(){walkTransition.begin(viewCamera);interactionSound('camera');thirdPerson=!thirdPerson;$('crosshair').classList.toggle('visible',walkActive()&&!thirdPerson);const b=$('camera-mode');if(b){b.textContent=thirdPerson?'Cámara: tercera persona (V)':'Cámara: primera persona (V)';b.setAttribute('aria-pressed',String(thirdPerson));}}
function toggleCrouch(){if(!restSeat&&!seatedAt&&grounded()){crouched=!crouched;}}

let sceneEntries=[{id:'piramide',name:'Pirámide SENATI · 6 pisos'},{id:'aula',name:'Aula de cómputo · 20 estaciones'}];
const material=(color,roughness=.76,metalness=.0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const M={floor:material(0xdccfba),wall:material(0xe3e9ef),blue:material(0x1554a1,.55),blueEdge:material(0x10386d),metal:material(0x687b90,.48,.4),black:material(0x1e2b37),screen:new THREE.MeshStandardMaterial({color:0x114a66,emissive:0x0a526f,emissiveIntensity:.55,roughness:.30}),keys:material(0xd1dbe4),glass:new THREE.MeshPhysicalMaterial({color:0x8dc8e5,transparent:true,opacity:.38,depthWrite:false,roughness:.2,side:THREE.DoubleSide})};
function meshBox(parent,w,h,d,x,y,z,mat,shadow=true){let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m;}
// Avatar de recorrido independiente de los muebles y la arquitectura.
const playerAvatar=new THREE.Group();playerAvatar.name='Avatar local · Fase 2 R41';world.add(playerAvatar);
const avatarBody=new THREE.Group();playerAvatar.add(avatarBody);
const skin=material('#d6a486'),uniform=material('#1760ac'),pants=material('#263b52'),shoe=material('#17212f'),hair=material('#362b28');uniform.userData.senatiSurface=pants.userData.senatiSurface='fabric';
function avatarBox(parent,w,h,d,x,y,z,mat,shadow=true){const mesh=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.16),mat);mesh.position.set(x,y,z);mesh.castShadow=shadow;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
avatarBox(avatarBody,.42,.58,.24,0,1.14,0,uniform);avatarBox(avatarBody,.15,.035,.018,0,1.40,-.123,material('#10417e'));
const individualHead=avatarBox(avatarBody,.30,.32,.29,0,1.61,0,skin);const eyeInk=material('#273344'),eyeWhite=material('#f5f6f2');for(const side of [-1,1]){avatarBox(avatarBody,.055,.038,.008,side*.067,1.64,-.147,eyeWhite,false);avatarBox(avatarBody,.025,.028,.009,side*.067,1.64,-.153,eyeInk,false);avatarBox(avatarBody,.058,.012,.008,side*.067,1.681,-.145,hair,false);}avatarBox(avatarBody,.061,.012,.008,0,1.553,-.146,material('#81514b'),false);
avatarBox(avatarBody,.32,.11,.31,0,1.76,0,hair);avatarBox(avatarBody,.302,.045,.305,0,1.71,0,hair);
avatarBox(avatarBody,.16,.05,.014,-.105,1.32,-.129,material('#eef6ff'),false);
function limb(x,y,w,h,d,m,isLeg){
  const pivot=new THREE.Group();pivot.position.set(x,y,0);avatarBody.add(pivot);
  avatarBox(pivot,w,h,d,0,-h/2,0,m);
  if(isLeg)avatarBox(pivot,w+.035,.11,d+.10,0,-h-.025,-.04,shoe);
  else avatarBox(pivot,w*.86,.12,d*.9,0,-h-.055,0,skin);
  if(isLeg)addSeatLeg(THREE,pivot,avatarBox,w,h,d,m,shoe);
  return pivot;
}
const limbs=[limb(-.29,1.39,.13,.46,.16,uniform,false),limb(.29,1.39,.13,.46,.16,uniform,false),
  limb(-.115,.87,.18,.71,.19,pants,true),limb(.115,.87,.18,.71,.19,pants,true)];
playerAvatar.visible=false;gameHUD.applyOutfit();
function renderPlayer(dt,speed){
  const move=started&&walkActive()&&!seatedAt&&!pcOpen?speed:0;
  visualWalkSpeed=damp(visualWalkSpeed,move,18,dt);if(move===0&&visualWalkSpeed<.015)visualWalkSpeed=0;walkPhase+=dt*visualWalkSpeed*2.5;
  const swing=grounded()?Math.min(.77,visualWalkSpeed*.11)*Math.sin(walkPhase):.36;
  const targets=[swing,-swing,-swing,swing];
  for(let i=0;i<limbs.length;i++)limbs[i].rotation.x=damp(limbs[i].rotation.x,targets[i],14,dt);
  limbs[0].rotation.z=limbs[1].rotation.z=0;if(performance.now()<gestureUntil&&move<.15&&!restSeat&&!seatedAt&&grounded()){const t=performance.now()/180;if(localGesture==='wave'||localGesture==='raise'){limbs[1].rotation.x=-2.5;limbs[1].rotation.z=localGesture==='wave'?.35+Math.sin(t)*.4:.2;}else if(localGesture==='clap'){limbs[0].rotation.x=limbs[1].rotation.x=-1.1;limbs[0].rotation.z=-.7+Math.sin(t)*.3;limbs[1].rotation.z=.7-Math.sin(t)*.3;}else if(localGesture==='dance'){limbs[0].rotation.x=Math.sin(t);limbs[1].rotation.x=-Math.sin(t);limbs[0].rotation.z=-.5;limbs[1].rotation.z=.5;}}else if(move>=.15)gestureUntil=0;
  const airborne=!grounded();if(airborne){const falling=jumpVelocity<0;limbs[0].rotation.x=damp(limbs[0].rotation.x,falling?-.22:-.58,12,dt);limbs[1].rotation.x=damp(limbs[1].rotation.x,falling?-.22:-.58,12,dt);limbs[2].rotation.x=damp(limbs[2].rotation.x,falling?.10:.45,12,dt);limbs[3].rotation.x=damp(limbs[3].rotation.x,falling?.10:-.32,12,dt);}
  const head=seatedAt||restSeat?0:(crouched?-.42:0);
  eyeOffset=damp(eyeOffset,head,16,dt);
  playerAvatar.position.set(camera.position.x,restSeat?restSeat.seat.seatTop-.805:camera.position.y-1.68+jumpHeight,camera.position.z);
  const heading=move>.08?Math.atan2(-velocity.x,-velocity.z):camera.rotation.y;playerAvatar.rotation.y=smoothAngle(playerAvatar.rotation.y,heading,16,dt);
  avatarBody.scale.y=damp(avatarBody.scale.y,crouched?.76:1,14,dt);for(const leg of limbs.slice(2))poseSeatLeg(leg,!!restSeat);if(restSeat){playerAvatar.rotation.y=restSeat.seat.yaw;limbs[0].rotation.x=limbs[1].rotation.x=.28;}
  // Sentarse conserva la cámara original para que la pantalla del PC siga accesible.
  viewCamera.copy(camera,false);landingVisual*=Math.exp(-dt*16);viewCamera.position.y+=seatedAt||restSeat?0:jumpHeight+eyeOffset-(individualPrefs.smooth?landingVisual:0);
  playerAvatar.visible=thirdPerson&&!seatedAt;
  if(thirdPerson&&!seatedAt&&!restSeat){
    const aim=viewCamera.position.clone();aim.y-=.30;
    const back=new THREE.Vector3(0,0,1).applyQuaternion(camera.quaternion);
    visualOrbitDistance=individualPrefs.smooth?cameraZoom(visualOrbitDistance,orbitDistance,dt,1.6,5.5):orbitDistance;const target=aim.clone().addScaledVector(back,visualOrbitDistance);
    const inside=kind==='piramide'&&building&&insideFootprint(aim.x,aim.z,building.footprint);
    if(inside)target.y=THREE.MathUtils.clamp(target.y,currentFloor*H+.18,(currentFloor+1)*H-.17);
    let safe=aim.clone();const n=Math.max(1,Math.ceil(aim.distanceTo(target)/.08));
    for(let i=1;i<=n;i++){const p=aim.clone().lerp(target,i/n);if(!canMove(p.x,p.z)||p.y<(kind==='piramide'&&currentFloor===0&&!insideFootprint(p.x,p.z,building.footprint)?building.campus.heightAt(p.x,p.z):currentFloor*H)+.15)break;safe.copy(p);}
    viewCamera.position.copy(safe);// Conservar la orientación del ratón incluso cuando la cámara se acerca por una pared.
    playerAvatar.visible=safe.distanceTo(aim)>.55;
  }
  if(thirdPerson&&restSeat){viewCamera.position.copy(restSeat.position);viewCamera.position.y+=.4;viewCamera.lookAt(camera.position);playerAvatar.visible=viewCamera.position.distanceTo(camera.position)>.65;}
  const badge=$('movement-state');if(badge)badge.textContent=motionLabel({seat:!!(seatedAt||restSeat),air:!grounded(),fall:jumpVelocity<0,landing:landingVisual>.01,crouch:crouched,speed:move,run:keys.has('shift')});
}
function resetGroup(g){for(const obj of [...g.children])g.remove(obj);furnitureActions=[];stoppedFans.clear();}
function station(parent,x,y,z,idx,floor){
  const group=new THREE.Group();group.position.set(x,y,z);group.name=`PC-${String(idx+1).padStart(2,'0')} · Piso ${floor+1}`;parent.add(group);
  meshBox(group,1.65,.09,.72,0,.77,0,M.blue);
  meshBox(group,1.65,.03,.74,0,.718,0,M.blueEdge);
  for(const dx of [-.73,.73])for(const dz of [-.25,.25]) meshBox(group,.055,.72,.055,dx,.36,dz,M.metal);
  meshBox(group,.62,.39,.055,0,1.15,-.22,M.black);
  meshBox(group,.58,.35,.012,0,1.15,-.252,M.screen,false);
  meshBox(group,.045,.14,.045,0,.91,-.17,M.metal);
  meshBox(group,.27,.025,.17,0,.84,-.17,M.metal);
  meshBox(group,.60,.022,.17,-.05,.835,.12,M.black,false);
  for(let r=0;r<3;r++)for(let c=0;c<10;c++)meshBox(group,.040,.006,.037,-.29+c*.056,.852,.064+r*.045,M.keys,false);
  const mouse=new THREE.Mesh(new THREE.SphereGeometry(.052,10,8),M.black);mouse.scale.set(.7,.33,1.0);mouse.position.set(.46,.84,.12);group.add(mouse);
  const chair=meshBox(group,.51,.11,.52,0,.55,.90,M.black);
  meshBox(group,.50,.58,.10,0,.94,1.16,M.black);
  meshBox(group,.05,.35,.05,0,.28,.90,M.metal);
  for(let a=0;a<5;a++){
    const t=a*Math.PI*2/5;
    const leg=meshBox(group,.40,.035,.050,Math.sin(t)*.16,.12,.90+Math.cos(t)*.16,M.metal);
    leg.rotation.y=t;
  }
  collisionBoxes.push({x0:x-.92,x1:x+.92,z0:z-.55,z1:z+1.34,floor});
  stationPositions.push({x,y,z,floor,id:idx+1});
}
function registerFurnitureAction(obj,key){const kind=key==='fan'?'fan':key==='chair'?'chair':key?.startsWith('safety-')||key==='fire-extinguisher'?'info':null;if(!kind)return;if(kind==='chair'){furnitureActions.push(chairInteraction(obj,currentFloor));return;}furnitureActions.push({kind,title:kind==='fan'?'Ventilador':kind==='chair'?'Sentarte en silla':'Información de seguridad',body:'Reconoce los elementos de seguridad y sigue las indicaciones del personal. Simulación educativa.',object:obj,x:obj.position.x,y:obj.position.y,z:obj.position.z,yaw:obj.rotation.y,floor:currentFloor,range:kind==='fan'?2.5:1.8});}
function placeDecorModel(key,x,y,z,rotY=0,opts={}){
  const obj=createSceneModel(key,opts);obj.position.set(x,y,z);obj.rotation.y=rotY;furniture.add(obj);registerFurnitureAction(obj,key);return obj;
}
function renderDemoFurniture(){
  resetGroup(furniture);collisionBoxes=[];stationPositions=[];
  if(kind==='piramide'){
    const floorY=currentFloor*H;
    // Puestos colocados dentro de aulas separadas. No se apilan sobre el pasadizo.
    const sx=building?.scaleX||1,sz=building?.scaleZ||1;
    const stations=ev52DeskPositions(sx,sz,currentFloor);
    stations.forEach((desk,idx)=>{
      station(furniture,desk.x,floorY,desk.z,idx,currentFloor);
      stationPositions.at(-1).decorativeStudent=placeDecorModel(idx%2===0?'man-senati':'woman-senati',desk.x,floorY,desk.z+.90,Math.PI,{seated:true});
    });
    for(const room of roomsForFloor(currentFloor).filter(r=>r.pcs)){
      const x=((room.x0+room.x1)/2+(room.side==='lower'?-1.7:0))*sx,z=room.z0*sz+1.4;
      placeDecorModel('teacher',x+.15,floorY,z,0,{seated:false});
      placeDecorModel('fan',x,floorY,(room.z0+room.z1)/2*sz,0,{});
    }
    for(const st of building.stairsByFloor(currentFloor))placeDecorModel('safety-exit',st.x,floorY,st.zBottom+1.1,Math.PI,{});
    placeDecorModel('fire-extinguisher',7.9*sx,floorY,1.50*sz,-Math.PI/2,{});
    placeDecorModel('safety-rules',-8.0*sx,floorY,1.5*sz,Math.PI/2,{});
  }else{
    const xs=[-6.0,-2.0,2.0,6.0],zs=[-4.1,-2.1,-.1,1.9,3.9];
    zs.forEach((z,row)=>xs.forEach((x,col)=>{
      station(furniture,x,0,z,row*4+col,0);
      const avatar=((row+col)%2===0)?'man-senati':'woman-senati';
      stationPositions.at(-1).decorativeStudent=placeDecorModel(avatar,x,0,z+.90,Math.PI,{seated:true});
    }));
    placeDecorModel('teacher',0,0,-5.0,0,{});
    for(const x of [-7,-2,2,7]) placeDecorModel('fan',x,0,-.1,0,{});
    placeDecorModel('safety-exit',9.7,0,4.28,-Math.PI/2,{});
    placeDecorModel('safety-rules',9.7,0,3.0,-Math.PI/2,{});
  }
}
function renderSavedFurniture(){
  resetGroup(furniture);collisionBoxes=[];stationPositions=[];
  const fBase=currentFloor*H;
  // Cargar solo el nivel actual: el mobiliario de otros pisos no afecta FPS ni colisiones.
  let ordered=items.filter(o=>Math.abs(Number(o.pos_y||0)-fBase)<H*.42);
  if(ordered.length>250) ordered=ordered.slice(0,250);
  const isPyramid=kind==='piramide';
  for(const o of ordered){
    const type=o.catalog_key;
    // Teclado y mouse están guardados como objetos independientes y se reconstruyen también.
    const model=createSceneModel(type,{seated:typeof o.config_json==='string'&&o.config_json.includes('"seated":true')});
    model.position.set(Number(o.pos_x),Number(o.pos_y),Number(o.pos_z));
    model.rotation.set(Number(o.rot_x)||0,Number(o.rot_y)||0,Number(o.rot_z)||0);
    model.scale.set(Number(o.scale_x)||1,Number(o.scale_y)||1,Number(o.scale_z)||1);
    furniture.add(model);registerFurnitureAction(model,type);
    if(type==='desk')stationPositions.push({x:model.position.x,y:model.position.y,z:model.position.z,floor:currentFloor,id:stationPositions.length+1});
    if(['desk','chair','wall'].includes(type)){
      const w=type==='desk'?1.6:type==='chair'?.52:1.0;
      const d=type==='desk'?.74:type==='chair'?.55:1.0;
      collisionBoxes.push({x0:model.position.x-w/2-.14,x1:model.position.x+w/2+.14,z0:model.position.z-d/2-.14,z1:model.position.z+d/2+.14,floor:currentFloor});
    }
  }
  if(!ordered.length) renderDemoFurniture();
}
function makeTiledFloor(parent,width,depth){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
  const c=canvas.getContext('2d');c.fillStyle='#e7ddca';c.fillRect(0,0,512,512);
  c.strokeStyle='#28292b';c.lineWidth=1.5;for(let i=0;i<=512;i+=128){c.beginPath();c.moveTo(i,0);c.lineTo(i,512);c.moveTo(0,i);c.lineTo(512,i);c.stroke();}
  const tx=new THREE.CanvasTexture(canvas);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(width/5,depth/5);tx.colorSpace=THREE.SRGBColorSpace;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),new THREE.MeshStandardMaterial({map:tx,roughness:.92}));pl.rotation.x=-Math.PI/2;parent.add(pl);
}
function makeGenericRoom(){
  frontZ=6;backZ=-6;sideLeft=-10;sideRight=10;
  makeTiledFloor(sceneRoot,20,12);
  meshBox(sceneRoot,20,3.25,.14,0,1.62,-6,M.wall);
  meshBox(sceneRoot,.14,3.25,12,-10,1.62,0,M.wall);
  meshBox(sceneRoot,.14,3.25,12,10,1.62,0,M.wall);
  // Entrada abierta en pared frontal, con marco y hoja interactiva.
  meshBox(sceneRoot,8.8,3.25,.15,-5.6,1.62,6,M.wall);
  meshBox(sceneRoot,8.8,3.25,.15,5.6,1.62,6,M.wall);
  meshBox(sceneRoot,2.4,.60,.15,0,2.95,6,M.wall);
  const pivot=new THREE.Group();pivot.position.set(-1.18,0,6.05);sceneRoot.add(pivot);
  meshBox(pivot,2.35,2.25,.06,1.175,1.15,0,M.glass,false);
  building={entry:{x:0,frontZ:6,z:6.05},setDoorOpen(v){pivot.rotation.y=v?-Math.PI*.49:0;},stairs:null};
}
function setVisibility(){
  if(kind==='piramide'&&building?.setMode){
    building.setMode('recorrido',true);
  }
}
function makeFloorOptions(){
  $('floor-select').innerHTML='';
  for(let i=0;i<totalFloors;i++){let o=document.createElement('option');o.value=String(i);o.textContent=i===0&&kind==='piramide'?'Piso 1 · plano de referencia':`Piso ${i+1}`;$('floor-select').append(o);}
  $('floor-select').value=String(currentFloor);
}
function releasePCVisual(){if(seatedAt?.decorativeStudent)seatedAt.decorativeStudent.visible=true;$('sit-button').textContent='Sentarse (E)';$('pc-button').disabled=true;}
function resetCamera(){walkTransition.clear();
  releasePCVisual();restSeat=null;interactPanel.close();resetMotion();stairRoute=null;seatedAt=null;closePC();
  if(kind==='piramide'){
    const {x,z,yaw}=building.entry.approach;
    camera.position.set(x,building.campus.heightAt(x,z)+1.68,z);
    camera.rotation.set(0,yaw,0,'YXZ');
  }else{
    camera.position.set(0,1.68,frontZ+5.4);
    camera.rotation.set(0,0,0,'YXZ');
  }
  $('status').textContent='La entrada está abierta: avanza hacia las puertas para ingresar.';
}
function setFloor(index){walkTransition.clear();
  releasePCVisual();restSeat=null;interactPanel.close();seatedAt=null;closePC();jumpHeight=jumpVelocity=0;crouched=false;
  currentFloor=THREE.MathUtils.clamp(index,0,totalFloors-1);
  if(items.length && !(kind==='piramide'&&currentFloor===0)) renderSavedFurniture(); else renderDemoFurniture();
  $('floor-select').value=String(currentFloor);
  $('floor-indicator').textContent=`Piso ${currentFloor+1} / ${totalFloors}`;
}
function buildScene(scenario){
  world.remove(sceneRoot);sceneRoot=new THREE.Group();world.add(sceneRoot);
  furniture=new THREE.Group();sceneRoot.add(furniture);
  items=[];doorOpen=true;stairRoute=null;seatedAt=null;closePC();
  kind=scenario.kind||'piramide';W=kind==='piramide'?DEFAULT_PYRAMID_WIDTH:20;D=kind==='piramide'?DEFAULT_PYRAMID_DEPTH:12;H=kind==='piramide'?DEFAULT_LEVEL_HEIGHT:3.35;
  totalFloors=kind==='piramide'?6:1;
  const app=scenario.appearance||{};
  if(scenario.data){
    const data=scenario.data;
    W=Number(data.width_m)||W;D=Number(data.depth_m)||D;H=Number(data.height_m)||H;
    items=data.objects||[];
    kind=app.buildingPlan==='senati-pyramid'?'piramide':'aula';
    totalFloors=kind==='piramide'?Math.min(6,Math.max(1,Number(app.floorCount)||6)):1;
  }
  if(kind==='piramide'){
    items=items.filter(object=>!isDefaultEntrancePerson(object,D)&&!isOldFrontExitSign(object,D));
    building=buildPiramideSENATI(sceneRoot,{width:W,depth:D,levelHeight:H,levels:totalFloors,mode:'recorrido',roofVisible:true,
      facadeColor:app.facadeColor||'#988e83',signColor:app.signColor||'#1251cb'});
    frontZ=building.entry.frontZ;backZ=building.walkBounds.back;sideLeft=building.walkBounds.left;sideRight=building.walkBounds.right;
  }else makeGenericRoom();
  campusActions=kind==='piramide'?buildingInteractions(building):[];setVisibility();currentFloor=0;makeFloorOptions();setFloor(0);resetCamera();
  $('scene-title').textContent=scenario.name;
  $('status').textContent=kind==='piramide'?'Pirámide V10 proporcionada: salones y pasadizos proporcionados. E cerca del ascensor cambia de piso.':'Escenario preparado · Pulsa Empezar recorrido.';
}
async function loadScene(value){r44Guide.clear();
  loading.begin('Cargando escenario',2,'Consultando escenario');await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  const selected=sceneEntries.find(s=>s.id===value)||sceneEntries[0];
  if(selected.id.startsWith('db:')){
    try{
      const res=await fetch(`api/scenarios.php?action=load&id=${encodeURIComponent(selected.id.slice(3))}`,{credentials:'same-origin'});
      const data=await res.json();if(!data.success)throw new Error(data.message||'No se pudo abrir el escenario');
      const app=typeof data.scenario.appearance_json==='string'?JSON.parse(data.scenario.appearance_json||'{}'):(data.scenario.appearance_json||{});
      loading.advance('Construyendo geometría');buildScene({kind:app.buildingPlan==='senati-pyramid'?'piramide':'aula',name:selected.name,data:data.scenario,appearance:app});
    }catch(err){$('status').textContent='No se pudo cargar: '+err.message;loading.fail(err.message);return;}
  }else{loading.advance('Construyendo geometría');try{buildScene({kind:selected.id,name:selected.name});}catch(err){loading.fail(err.message);return;}}loading.advance('Escenario preparado');loading.hide();
}
async function initList(){
  try{
    const res=await fetch('api/scenarios.php?action=list',{credentials:'same-origin'});
    if(res.status===401||res.status===403){
      $('status').textContent='Modo visitante: disponibles las escenas de demostración, sin acceso a escenarios privados.';
    }else{
      const data=await res.json();
      if(data.success){for(const item of data.scenarios){sceneEntries.push({id:`db:${item.id}`,name:`Guardado: ${item.name}`});}}
    }
  }catch(_e){$('status').textContent='No se pudo conectar a MySQL: puedes recorrer las escenas de demostración.';}
  const select=$('scenario-select');select.replaceChildren();
  for(const s of sceneEntries){const opt=document.createElement('option');opt.value=s.id;opt.textContent=s.name;select.add(opt);}
  select.value='piramide';await loadScene('piramide');
}
function nearbyStation(maxDistance=1.75){
  let best=null,dist=maxDistance;
  for(const s of stationPositions){
    if(s.floor!==currentFloor)continue;
    const d=Math.hypot(camera.position.x-s.x,camera.position.z-(s.z+.90));
    if(d<dist){dist=d;best=s;}
  }
  return best;
}
function nearbyClassroomDoor(maxDistance=2.0){
  if(kind!=='piramide'||!building?.classroomDoors)return null;
  let found=null,distance=maxDistance;
  for(const d of building.classroomDoors){
    if(d.floor!==currentFloor)continue;
    const dist=Math.hypot(camera.position.x-d.x,camera.position.z-d.z);
    if(dist<distance){distance=dist;found=d;}
  }
  return found;
}
function sitAtPC(){
  if(restSeat||pcOpen||!grounded())return;
  if(seatedAt){standFromPC();return;}
  const station=nearbyStation(1.75);
  if(!station){$('status').textContent='Acércate a un asiento y vuelve a pulsar Sentarse o la tecla E.';return;}
  seatedAt={...station,returnPosition:camera.position.clone(),returnRotation:camera.quaternion.clone()};if(seatedAt.decorativeStudent)seatedAt.decorativeStudent.visible=false;keys.clear();velocity.set(0,0,0);
  camera.position.set(station.x,station.y+1.28,station.z+.90);
  camera.rotation.set(-.035,0,0,'YXZ');
  $('status').textContent=`Sentado en PC-${String(station.id).padStart(2,'0')} · Piso ${station.floor+1}. Pulsa F para usar la computadora, E para levantarte.`;
  $('sit-button').textContent='Levantarse (E)';
  $('pc-button').disabled=false;
}
function standFromPC(){
  if(!seatedAt)return;
  const s=seatedAt;releasePCVisual();seatedAt=null;closePC();
  if(s.returnPosition){camera.position.copy(s.returnPosition);camera.quaternion.copy(s.returnRotation);}
  else camera.position.set(s.x+1.38,s.y+1.68,s.z+.84);
  velocity.set(0,0,0);
  $('sit-button').textContent='Sentarse (E)';$('pc-button').disabled=true;
  $('status').textContent='Te levantaste. Puedes seguir recorriendo el salón.';
}
function openPC(){
  if(!seatedAt){$('status').textContent='Primero siéntate en un escritorio.';return;}
  pcOpen=true;playCampusSound('pc');
  $('pc-number').textContent=`PC-${String(seatedAt.id).padStart(2,'0')} · PISO ${seatedAt.floor+1}`;
  $('pc-panel').hidden=false;
  if(walk.isLocked)walk.unlock();
}
function closePC(){pcOpen=false;const panel=$('pc-panel');if(panel)panel.hidden=true;}
function nearElevator(maxDistance=2.50){
  if(kind!=='piramide'||!building?.elevator)return false;
  return building.elevatorsByFloor(currentFloor).map(el=>({el,d:Math.hypot(camera.position.x-el.x,camera.position.z-el.accessZ)})).filter(o=>o.d<maxDistance).sort((a,b)=>a.d-b.d)[0]?.el||false;
}
function nearbyAction(){
 const pcs=stationPositions.map(s=>({kind:'pc',title:'Sentarte en PC-'+String(s.id).padStart(2,'0'),x:s.x,z:s.z+.90,floor:s.floor,range:1.75,station:s}));
 const extras=kind==='piramide'?[...doorCandidates(building,currentFloor),...liftCandidates(building,currentFloor),...campusActions]:[];
 return nearestInteraction([...extras,...pcs,...furnitureActions.map(a=>a.kind==='fan'?{...a,title:stoppedFans.has(a.object)?'Encender ventilador':'Apagar ventilador'}:a)],camera.position.x,camera.position.z,currentFloor,camera.position.y-1.68);
}
function takeElevator(lift){
 interactPanel.open('Ascensor · piso '+(currentFloor+1),'Selecciona el piso de destino.',floorChoices(totalFloors,currentFloor),next=>{
  const arrival=building.elevatorsByFloor(next).find(el=>el.id===lift.id)||building.elevatorsByFloor(next)[0];if(!arrival)return;
  setFloor(next);camera.position.set(arrival.x,next*H+1.68,arrival.accessZ);resetMotion();stairRoute=null;
  playCampusSound('arrival');$('status').textContent='Ascensor · llegada al piso '+(next+1);
 });return true;
}
function standRest(){if(!restSeat)return;walkTransition.begin(viewCamera);interactionSound('stand');camera.position.copy(restSeat.position);camera.quaternion.copy(restSeat.rotation);restSeat=null;resetMotion();$('status').textContent='Te levantaste de la banca.';}
import {installFootballInput} from './football-r22.js';
installFootballInput(()=>building?.campus?.root.userData.football,()=>started&&walkActive()&&!interactPanel.active&&!pcOpen,renderer.domElement);
function interaction(){
 if(interactPanel.active||!grounded()||stairRoute)return;
 if(pcOpen){closePC();return;}if(restSeat){standRest();return;}if(seatedAt){standFromPC();return;}
 const a=nearbyAction();
 if(!a){if(nearDoor())toggleDoor();else $('status').textContent='Acércate a una puerta, ascensor, PC, banca o señal.';return;}
 if(a.football){const f=building.campus.root.userData.football;if(f?.inside({x:camera.position.x,z:camera.position.z,floor:currentFloor}))interactPanel.open('Fútbol · partido local','Tres minutos contra NPC. Elige equipo.',[{key:'1',label:'Equipo azul',value:0},{key:'2',label:'Equipo blanco',value:1}],team=>f.start(team,credits=>{const s=interactPanel.session;if(!s.completed.has('football-r22')){s.completed.add('football-r22');s.credits=Math.min(999,s.credits+credits);interactPanel.save();}}));return;}
 if(a.kind==='lift'){interactionSound('lift');takeElevator(a.lift);return;}
 if(a.kind==='door'){const d=a.door;if(!doorCanToggle(d,camera.position.x,camera.position.z)){interactionSound('error');$('status').textContent='Aléjate un poco de la puerta para cerrarla.';return;}building.setClassroomDoorOpen(d.floor,d.id,!d.open);playCampusSound('door',{source:{x:d.x??camera.position.x,z:d.z??camera.position.z,y:camera.position.y-1.68,floor:currentFloor}});$('status').textContent=d.open?'Puerta abierta.':'Puerta cerrada.';return;}
 if(a.kind==='pc'){sitAtPC();return;}
 if(a.kind==='bench'||a.kind==='chair'){walkTransition.begin(viewCamera);interactionSound('sit');restSeat={position:camera.position.clone(),rotation:camera.quaternion.clone(),seat:a};resetMotion();camera.position.set(a.x,a.seatTop+.83,a.z);camera.rotation.set(0,a.yaw,0,'YXZ');$('status').textContent='Descansando en el asiento · E para levantarte.';return;}
 if(a.kind==='fan'){playCampusSound('fan',{source:a});if(stoppedFans.has(a.object))stoppedFans.delete(a.object);else stoppedFans.add(a.object);$('status').textContent=stoppedFans.has(a.object)?'Ventilador apagado.':'Ventilador encendido.';return;}
 if(!interactPanel.campus(a)){interactionSound('tap');interactPanel.open(a.title,a.body);}
}

function canMove(x,z){
  // Huecos estrechos del croquis: radio didáctico para circulación en planta 1.
  // No representa una anchura mínima normativa o una ruta de evacuación certificada.
  const r=kind==='piramide'&&currentFloor===0?.18:.26;
  if(seatedAt||restSeat)return false;
  // Colisiones calculadas para la MISMA escala usada por la geometría 3D;
  // todas las plantas usan el mismo sistema, sin reglas rígidas de la V7.
  if(kind==='piramide'&&building?.floorWallBoxes){
    const walls=building.floorWallBoxes[currentFloor]||[];
    for(const wall of walls){
      if(x>wall.x0-r&&x<wall.x1+r&&z>wall.z0-r&&z<wall.z1+r)return false;
    }
    for(const door of building.classroomDoors){
      if(door.floor!==currentFloor)continue;
      if(door.open){const dx=x-door.pivot.position.x,dz=z-door.pivot.position.z,c=Math.cos(door.pivot.rotation.y),s=Math.sin(door.pivot.rotation.y),along=dx*c-dz*s,across=dx*s+dz*c;if(along>-r&&along<2*door.halfWidth+r&&Math.abs(across)<r+.04)return false;continue;}
      if(Math.abs(z-door.z)<r+.075&&Math.abs(x-door.x)<(door.halfWidth||.84)+r)return false;
    }
  }
  if(kind==='piramide'&&building?.stairs){
    // El tramo puede abordarse por los extremos. No se puede atravesar por
    // un lateral el hueco que comunica pisos diferentes.
    for(const st of building.stairsByFloor(currentFloor)){
      const wasIn=camera.position.x>st.xMin+.16&&camera.position.x<st.xMax-.16&&camera.position.z<st.zBottom&&camera.position.z>st.zTop;
      const nowIn=x>st.xMin+.16&&x<st.xMax-.16&&z<st.zBottom&&z>st.zTop;
      if(nowIn&&!wasIn&&z<st.zBottom-.30&&z>st.zTop+.30)return false;
      if(wasIn&&!nowIn&&z<st.zBottom-.30&&z>st.zTop+.30)return false;
    }
  }
  if(kind==='piramide'){
    const footprint=building.footprint;
    const outside=!insideFootprint(x,z,footprint);
    if(!canCrossBuilding({x:camera.position.x,z:camera.position.z},{x,z},
      {footprint,entry:building.entry,doorOpen,floor:currentFloor,radius:r}))return false;
    if(!outside&&!canOccupyPyramidInterior(x,z,{walkBounds:building.walkBounds,entry:building.entry,
      doorOpen,floor:currentFloor,radius:r}))return false;
    if(outside){
      if(!building.campus.canWalk(insideFootprint(camera.position.x,camera.position.z,building.footprint)?{x,z}:{x:camera.position.x,z:camera.position.z},{x,z},r))return false;
    }
  }else{
    const inside=camera.position.z<frontZ;
    const willInside=z<frontZ;
    if(inside!==willInside&&(!doorOpen||Math.abs(x)>1.0))return false;
    if(willInside&&(x<sideLeft+r||x>sideRight-r||z<backZ+r))return false;
    if(!willInside&&z>frontZ+12)return false;
  }
  // Un objeto sólido no puede traspasarse; se deja un pasillo junto al núcleo de escaleras.
  for(const o of collisionBoxes){
    if(o.floor!==currentFloor)continue;
    if(x>o.x0-r&&x<o.x1+r&&z>o.z0-r&&z<o.z1+r)return false;
  }
  return true;
}
function updateStairs(prevZ){
  if(kind!=='piramide'||!building?.stairs){camera.position.y=1.68;return;}
  const z=camera.position.z,x=camera.position.x;
  if(currentFloor===0&&building.campus&&!insideFootprint(x,z,building.footprint)){
    stairRoute=null;camera.position.y=building.campus.heightAt(x,z)+1.68;return;
  }
  const all=building.stairsByFloor(currentFloor);
  const inside=st=>x>st.xMin+.20&&x<st.xMax-.20&&z<st.zBottom&&z>st.zTop;
  const candidate=all.find(inside);
  if(candidate&&!stairRoute){
    const base=stairBase(candidate,building.ground.stairs,currentFloor,prevZ,totalFloors);
    if(base===null){camera.position.z=prevZ;camera.position.y=currentFloor*H+1.68;return;}
    stairRoute={base,st: candidate};
  }
  if(stairRoute){
    const st=stairRoute.st;
    const percent=THREE.MathUtils.clamp((st.zBottom-z)/(st.zBottom-st.zTop),0,1);
    camera.position.y=(stairRoute.base+percent)*H+1.68;
    if(!inside(st)){
      const endedAtTop=z<=st.zTop;
      currentFloor=THREE.MathUtils.clamp(stairRoute.base+(endedAtTop?1:0),0,totalFloors-1);
      stairRoute=null;
      setFloor(currentFloor);
      camera.position.y=currentFloor*H+1.68;
    }
  }else camera.position.y=currentFloor*H+1.68;
}
function nearDoor(){return building?.entry && Math.hypot(camera.position.x-building.entry.x,camera.position.z-building.entry.z)<2.7 && currentFloor===0;}
function toggleDoor(){$('status').textContent='La puerta principal se mantiene abierta.';}
const clock=new THREE.Clock();
let currentAction='';
function tick(){
  const dt=Math.min(clock.getDelta(),.045);let moved=0;const blocked=individualInputBlocked();walk.enabled=!(pcOpen||interactPanel.active||textFocus(document.activeElement)||document.hidden);individualPad.update(dt,individualPrefs.pad&&!blocked);if(blocked){keys.clear();velocity.set(0,0,0);mobile.clear();}
  if(started&&walkActive()&&!blocked){
    const speed=seatedAt||restSeat?0:Math.min(6,Number($('speed').value))*(crouched?.45:keys.has('shift')?1.55:1)*speedBoost(interactPanel.session);
    const target=movementVector(keys,camera.rotation.y,speed);
    velocity.x=damp(velocity.x,target.x,target.x===0?30:18,dt);
    velocity.z=damp(velocity.z,target.z,target.z===0?30:18,dt);
    if(Math.abs(velocity.x)<.015)velocity.x=0;if(Math.abs(velocity.z)<.015)velocity.z=0;
    const dx=velocity.x*dt,dz=velocity.z*dt;
    const oldX=camera.position.x,oldZ=camera.position.z;
    // Subpasos pequeños impiden atravesar paredes delgadas al correr.
    const hit=sweepAxes(dx,dz,
      step=>{if(!canMove(camera.position.x+step,camera.position.z))return false;camera.position.x+=step;return true;},
      step=>{if(!canMove(camera.position.x,camera.position.z+step))return false;const prev=camera.position.z;camera.position.z+=step;if(!seatedAt)updateStairs(prev);return camera.position.z!==prev;});
    if(hit.blockedX)velocity.x=0;if(hit.blockedZ)velocity.z=0;
    if(!seatedAt&&!restSeat)updateStairs(camera.position.z);
    moved=Math.hypot(camera.position.x-oldX,camera.position.z-oldZ)/Math.max(dt,.0001);
    const door=nearbyClassroomDoor();
    const pc=nearbyStation();
    const targetAction=nearbyAction();const doorText=restSeat?'E · Levantarte del asiento':seatedAt?'F · Usar PC · E · Levantarte':targetAction?'E · '+targetAction.title:nearDoor()?'Entrada principal abierta':'';
    if(doorText!==currentAction){currentAction=doorText;$('walk-tooltip').textContent=doorText;$('walk-tooltip').classList.toggle('visible',!!doorText);}
    $('floor-indicator').textContent=`Piso ${currentFloor+1} / ${totalFloors}`;
  }
  if(!grounded()){const j=advanceJump(jumpHeight,jumpVelocity,dt,jumpLimit());jumpHeight=j.height;jumpVelocity=j.velocity;if(j.landed)landingVisual=.065;}
  for(const a of furnitureActions){if(a.kind==='fan'&&!stoppedFans.has(a.object)&&a.object.userData.fanRotor)a.object.userData.fanRotor.rotation.y+=dt*1.15;}
  building?.campus?.root.userData.tickCafeR16?.(performance.now(),{x:camera.position.x,z:camera.position.z,yaw:camera.rotation.y,floor:currentFloor});
  {const mixer=campusSound(),x=camera.position.x,z=camera.position.z,active=started&&(walkActive()||pcOpen),inside=kind!=='piramide'||currentFloor>0||!!building&&insideFootprint(x,z,building.footprint),c=kind==='piramide'&&building?.campus?.root.getObjectByName('Cafetería y caseta técnica'),cafeDistance=c&&currentFloor===0?Math.hypot(x-c.position.x,z-c.position.z):Infinity,cafe=cafeDistance<5.2;
   let fan=null,best=9;for(const a of furnitureActions)if(a.kind==='fan'&&a.floor===currentFloor&&!stoppedFans.has(a.object)){const d=Math.hypot(x-a.x,z-a.z);if(d<best){best=d;fan={x:a.x,y:camera.position.y,z:a.z,floor:currentFloor,active:true};}}
   mixer.environment(dt,{active,x,y:camera.position.y-1.68,z,yaw:camera.rotation.y,floor:currentFloor,inside,cafe,cafeDistance,rain:interactPanel.session.climate==='rain',fan});
   mixer.actor('local',dt,{active:active&&!document.hidden,speed:moved,run:keys.has('shift')&&!crouched,air:!grounded(),seated:!!(restSeat||seatedAt),typing:pcOpen,gesture:!blocked&&performance.now()<gestureUntil&&moved<.15?localGesture:'',surface:surfaceFor({inside,cafe}),position:{x,z,floor:currentFloor}});}

  renderPlayer(dt,moved);
  if(started&&walkActive()&&!pcOpen&&!interactPanel.active&&!hudCursor){const a=restSeat?.seat||(seatedAt?{x:seatedAt.x,y:seatedAt.y,z:seatedAt.z,title:'Levantarse',kind:'pc'}:nearbyAction()),doorBlocked=a?.kind==='door'&&!doorCanToggle(a.door,camera.position.x,camera.position.z);prompt.show(a,viewCamera,renderer.domElement,{seated:!!(restSeat||seatedAt),available:!doorBlocked,reason:doorBlocked?'Aléjate para cerrar la puerta':'',...(seatedAt?{key:'F / E',objectName:'Computadora',action:'Usar PC / levantarse'}:a?.kind==='pc'?{action:'Sentarse en la PC',objectName:a.title.replace(/^Sentarte en /,'')}: {})});}else prompt.hide();
  r44Guide.tick(kind==='piramide'?building:null,started&&walkActive(),currentFloor,performance.now());mobile.show(started&&touchActive&&!individualInputBlocked());gameHUD.update(started&&walkActive(),currentFloor,{hidden:pcOpen||interactPanel.active,x:camera.position.x,z:camera.position.z,yaw:camera.rotation.y});
  walkVisual=renderEnhanced(renderer,world,walkTransition.sample(viewCamera,dt));if(individualPhoto){individualPhoto=false;try{gameHUD.addPhoto(renderer.domElement.toDataURL('image/png'));$('status').textContent='Foto guardada · abre Foto > Galería';}catch{$('status').textContent='No se pudo capturar la imagen';}}
  frameSamples++;
  const now=performance.now();
  if(!lastFpsSample)lastFpsSample=now;
  else if(now-lastFpsSample>=1200){
    const fps=Math.round(frameSamples*1000/(now-lastFpsSample));
    const label=graphicsQuality.select.selectedOptions[0]?.textContent||'3D';
    if($('fps'))$('fps').textContent=`${fps} FPS · ${label}`;
    frameSamples=0;lastFpsSample=now;
  }
}
walk.addEventListener('lock',()=>{hudCursor=false;started=true;applyVisualClimate({renderer,scene:world,hemi,sun,fill:skyFill},interactPanel.session.climate);document.body.classList.add('walk-active');$('crosshair').classList.toggle('visible',!thirdPerson);$('status').textContent='WASD: caminar · Shift: correr · Espacio: saltar · C/Ctrl: agacharse · V: cámara · E/F: interactuar · H: teléfono';});
walk.addEventListener('unlock',()=>{if(hudCursor){keys.clear();velocity.set(0,0,0);prompt.hide();$('crosshair').classList.remove('visible');$('status').textContent='Cursor libre · F3 o clic en el escenario para volver';return;}prompt.hide();interactPanel.close();document.body.classList.remove('walk-active');$('crosshair').classList.remove('visible');$('walk-tooltip').classList.remove('visible');keys.clear();velocity.set(0,0,0);jumpHeight=jumpVelocity=0;currentAction='';});
const individualPrefsKey='senati-camera-r42:individual',individualPrefs=readCameraPrefs(localStorage,individualPrefsKey);
const cameraSettings=document.createElement('div');cameraSettings.innerHTML='<label><input type="checkbox" id="walkSmoothR42" checked> Zoom y aterrizaje suaves</label><label><input type="checkbox" id="walkPadR42"> Mando estándar (opcional)</label><small>LB correr · A saltar · B agacharse · X usar · Y cámara · Start teléfono</small>';document.querySelector('.walk-sidebar .settings').append(cameraSettings);
$('walkSmoothR42').checked=individualPrefs.smooth;$('walkPadR42').checked=individualPrefs.pad;
for(const id of ['walkSmoothR42','walkPadR42'])$(id).addEventListener('change',()=>{individualPrefs.smooth=$('walkSmoothR42').checked;individualPrefs.pad=$('walkPadR42').checked;saveCameraPrefs(localStorage,individualPrefsKey,individualPrefs);});
function individualInputBlocked(){return inputBlocked({active:started&&walkActive(),menu:pcOpen||interactPanel.active||hudCursor,typing:textFocus(document.activeElement),hidden:document.hidden});}
function walkLook(dx,dy){if(individualInputBlocked())return;camera.rotation.order='YXZ';camera.rotation.y-=dx*.004*walk.pointerSpeed;camera.rotation.x=THREE.MathUtils.clamp(camera.rotation.x-dy*.004*walk.pointerSpeed,-1.45,1.45);}
const individualPad=createGamepadInput({keys,look:walkLook,action:dispatchGameAction});
const mobile=mountMobileControls({canvas:renderer.domElement,keys,canInput:()=>!individualInputBlocked(),canLook:()=>!individualInputBlocked(),onLook:walkLook,onZoom:direction=>{if(!thirdPerson)toggleCamera();orbitDistance=THREE.MathUtils.clamp(orbitDistance+direction*.45,1.6,5.5);}});
function stopTouch(){campusSound().stopScene();r44Guide.clear();hudCursor=false;touchActive=false;mobile.show(false);resetMotion();document.body.classList.remove('walk-active');}
$('start-walk').addEventListener('click',()=>{if(!isTouchDevice())return walk.lock();touchActive=true;started=true;document.body.classList.add('walk-active');$('crosshair').classList.toggle('visible',!thirdPerson);$('status').textContent='Joystick · arrastra el escenario para mirar · botones de acción';applyVisualClimate({renderer,scene:world,hemi,sun,fill:skyFill},interactPanel.session.climate);});
$('camera-mode')?.addEventListener('click',toggleCamera);
renderer.domElement.addEventListener('wheel',e=>{if(thirdPerson&&walkActive()&&!individualInputBlocked()){e.preventDefault();orbitDistance=THREE.MathUtils.clamp(orbitDistance+e.deltaY*.003,1.6,5.5);}},{passive:false});
$('reset-walk').addEventListener('click',()=>{setFloor(0);resetCamera();});
$('door-button').addEventListener('click',interaction);
$('sit-button').addEventListener('click',()=>seatedAt?standFromPC():sitAtPC());
$('pc-button').addEventListener('click',openPC);
$('pc-close').addEventListener('click',closePC);
$('pc-learn')?.addEventListener('click',()=>{closePC();interactPanel.computer('PC · Retos de aprendizaje');});
$('scenario-select').addEventListener('change',e=>{stopTouch();if(walk.isLocked)walk.unlock();loadScene(e.target.value);});
$('floor-select').addEventListener('change',e=>{stopTouch();if(walk.isLocked)walk.unlock();setFloor(Number(e.target.value));stairRoute=null;camera.position.set(0,currentFloor*H+1.68,currentFloor?5.5*building.scaleZ||5.5:0);camera.rotation.set(0,0,0,'YXZ');velocity.set(0,0,0);});
$('speed').addEventListener('input',e=>$('speed-value').textContent=e.target.value);
$('sensitivity').addEventListener('input',e=>{walk.pointerSpeed=Number(e.target.value);$('sensitivity-value').textContent=e.target.value;});
$('fov').addEventListener('input',e=>{camera.fov=Number(e.target.value);camera.updateProjectionMatrix();$('fov-value').textContent=e.target.value;});
renderer.domElement.addEventListener('click',()=>{if(hudCursor&&!interactPanel.active&&!pcOpen)walk.lock();});
window.addEventListener('keydown',async e=>{
  if(e.key==='F3'&&!e.repeat&&!isTyping(e)&&started&&!touchActive&&!pcOpen&&!interactPanel.active){if(walk.isLocked){hudCursor=true;walk.unlock();}else if(hudCursor)walk.lock();else return;e.preventDefault();keys.clear();velocity.set(0,0,0);return;}
  if(hudCursor&&e.key==='Escape'&&!interactPanel.active){stopTouch();return;}
  if(interactPanel.handle(e))return;
  if(started&&!pcOpen&&gameHUD.handle(e))return;
  const k=gameKey(e);
  if(walkActive()&&!isTyping(e)&&!individualInputBlocked()){
    if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','tab','e','f',' ','v','c','control'].includes(k))e.preventDefault();
    if(!e.repeat){if(k===' '){if(restSeat){standRest();return;}if(seatedAt){standFromPC();return;}tryJump();}if(k==='v')toggleCamera();if(k==='c'||k==='control')toggleCrouch();}
    if(k==='e'&&!e.repeat)interaction();
    if(k==='f'&&!e.repeat)openPC();
    if(k==='tab'&&!e.repeat){
      const idx=sceneEntries.findIndex(s=>s.id===$('scenario-select').value);
      const next=sceneEntries[(idx+1)%sceneEntries.length];
      $('scenario-select').value=next.id;
      // Se conserva la sesión del usuario; se libera el mouse para poder reiniciar con clic.
      stopTouch();walk.unlock();await loadScene(next.id);
      $('status').textContent='Escenario cambiado. Pulsa Empezar recorrido para continuar.';
    }
    if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)&&!e.repeat)keys.add(e);
  }
});
window.addEventListener('keyup',e=>keys.delete(e));document.addEventListener('focusin',e=>{if(textFocus(e.target)){keys.clear();velocity.set(0,0,0);mobile.clear();individualPad.clear();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();velocity.set(0,0,0);jumpHeight=jumpVelocity=0;}});
window.addEventListener('blur',()=>{keys.clear();velocity.set(0,0,0);});
function fit(){const w=host.clientWidth,h=host.clientHeight;if(w<2||h<2)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
new ResizeObserver(fit).observe(host);window.addEventListener('resize',fit);
initList().finally(()=>{fit();renderer.setAnimationLoop(tick);if(import.meta.env.VITE_SEAT_TEST==='1')window.__seatTest={hallView(end='column'){const a=building.ground.atrium;const x=end==='column'?a.x1-1.6:a.x0+1.6;camera.position.set(x,1.68,0);camera.rotation.set(0,0,0,'YXZ');camera.lookAt(end==='column'?a.x0:a.x1,8.7,0);resetMotion();return building.interior.getObjectByName('Hall central SENATI · primer piso según fotos').userData.visualRevision;},get seats(){return campusActions.filter(a=>a.seatTop!==undefined).map(a=>({id:a.id,x:a.x,y:a.y,z:a.z,yaw:a.yaw}));},approach(id){const a=campusActions.find(s=>s.id===id);if(!a)throw Error('Asiento no encontrado');camera.position.set(a.x-Math.sin(a.yaw)*1.05,a.y+1.68,a.z-Math.cos(a.yaw)*1.05);camera.rotation.set(0,a.yaw+Math.PI,0,'YXZ');resetMotion();return camera.position.toArray();},get seated(){return restSeat?.seat.id??null;},get position(){return camera.position.toArray();},get target(){return nearbyAction()?.id??null;},get locked(){return walk.isLocked;},get rotation(){return [camera.rotation.x,camera.rotation.y,camera.rotation.z];},get cameraMode(){return thirdPerson?'third':'first';},get inputBlocked(){return individualInputBlocked();},get revision(){return MOVEMENT_REVISION;},get hudCursor(){return hudCursor;}};});
