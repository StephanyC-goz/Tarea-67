import assert from 'node:assert/strict';
import {pushSnapshot,samplePeer,liftPosition,liftDoorOpen} from '../src/valery-sync.js';
import {samplePeerMotion,peerVisibleOnFloor} from '../src/valery-motion-sync.js';
import {stairBase} from '../src/movement-core.js';
import fs from 'node:fs';
const p=(seen,x,yaw=0)=>({seen,x,y:0,z:0,yaw});const list=[];
pushSnapshot(list,p(10,0,3.1),10);pushSnapshot(list,p(11,4,-3.1),11);pushSnapshot(list,p(10.5,2),11);assert.equal(list.length,2);
const sample=samplePeer(list,p(11,4),10.86);assert(Math.abs(sample.x-2)<1e-6);assert(Math.abs(Math.abs(sample.yaw)-Math.PI)<.05);
pushSnapshot(list,p(12,20),12);assert.equal(list.length,1);

// Las magnitudes de animación se suavizan sin modificar el módulo base protegido.
const motion=[];
const motionPeer=(seen,values)=>({ ...p(seen,values.x,values.yaw||0), ...values });
pushSnapshot(motion,motionPeer(20,{x:0,speed:0,jumpProgress:0,jumpHeight:0,voiceLevel:0,anim:'idle'}),20);
pushSnapshot(motion,motionPeer(22,{x:4,speed:4,jumpProgress:1,jumpHeight:1.6,voiceLevel:.8,anim:'run'}),22);
const smoothMotion=samplePeerMotion(motion,motionPeer(22,{x:4}),21.36);
assert.equal(smoothMotion.x,2);
assert.equal(smoothMotion.speed,2,'La velocidad debe interpolarse suavemente.');
assert.equal(smoothMotion.jumpProgress,.5,'El progreso del salto debe interpolarse suavemente.');
assert.equal(smoothMotion.jumpHeight,.8,'La altura del salto debe interpolarse suavemente.');
assert.equal(smoothMotion.voiceLevel,.4,'El nivel de voz debe interpolarse suavemente.');
assert.equal(smoothMotion.anim,'run','Los estados discretos deben conservar el snapshot más reciente.');

const b={elevatorsByFloor:f=>[{id:'ascensor-A',x:2,z:3,xMin:1,xMax:3,zTop:2,zBottom:4}]},t={id:'ascensor-A',from:0,to:5,depart:10,arrive:20};
assert.equal(liftPosition(b,3.8,t,5).y,0);assert.equal(liftPosition(b,3.8,t,15).y,9.5);assert.equal(liftPosition(b,3.8,t,21).y,19);assert.equal(liftDoorOpen(t,9),1);assert.equal(liftDoorOpen(t,15),0);assert.equal(liftDoorOpen(t,20),1);assert.equal(liftPosition(b,3.8,{...t,id:'none'},15),null);
assert.equal(peerVisibleOnFloor({floor:2,y:7.6},2,7.6,3.8),true,'Debe mostrar compañeros de la misma planta.');
assert.equal(peerVisibleOnFloor({floor:2,y:9.2},2,7.6,3.8),true,'Debe tolerar diferencias moderadas durante una escalera.');
assert.equal(peerVisibleOnFloor({floor:3,y:11.4},2,7.6,3.8),false,'No debe mostrar nombres de otra planta.');
assert.equal(peerVisibleOnFloor({floor:2,y:10.1},2,7.6,3.8),false,'No debe mostrar etiquetas muy alejadas verticalmente.');
assert.equal(peerVisibleOnFloor({floor:'x',y:7.6},2,7.6,3.8),false,'Debe rechazar datos de planta inválidos.');
const groundStair={zTop:-4},upperStair={zTop:-3};
assert.equal(stairBase(upperStair,[groundStair],6,2,8),6,'Debe permitir subir del piso 7 al 8.');
assert.equal(stairBase(upperStair,[groundStair],7,-4.1,8),6,'Debe permitir bajar del piso 8 al 7.');
assert.equal(stairBase(upperStair,[groundStair],7,2,8),null,'No debe intentar subir por encima del piso 8.');
const php=fs.readFileSync(new URL('../multiplayer-valery.php',import.meta.url),'utf8');
assert(php.includes('WORLD_PYRAMID_FLOORS = 8'),'El multijugador debe declarar ocho plantas.');
assert(php.includes('stairBase(c,building.ground.stairs,currentFloor,prevZ,WORLD_PYRAMID_FLOORS)'),'La navegación por escaleras debe usar el máximo compartido, no un límite histórico.');for(const s of ['solvePlantedFoot','renderLiftCabins','classDoorQueue','samplePeerMotion(r.snapshots','peerVisibleOnFloor','currentPresence()','mpGameHUD','speedBoost(mpInteractPanel.session)','ATRIO anterior'])assert(php.includes(s),s);
console.log('Valery: snapshots, interpolación visual, visibilidad por planta, cabina, controles y HUD conservados OK.');
