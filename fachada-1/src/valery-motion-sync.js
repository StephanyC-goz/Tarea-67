// Extensiones visuales independientes: no modificar el módulo base protegido.
import { samplePeer as samplePeerPosition } from './valery-sync.js';

export function samplePeerMotion(list,fallback,now){
 const sampled=samplePeerPosition(list,fallback,now);
 if(!list?.length)return sampled;
 const t=now-.36,a=list[0],b=list[1];
 if(!b||t<=a.t||t>=b.t)return sampled;
 const u=(t-a.t)/Math.max(.001,b.t-a.t);
 const smooth=key=>{
  const from=a.p?.[key],to=b.p?.[key];
  return Number.isFinite(from)&&Number.isFinite(to)?from+(to-from)*u:to;
 };
 return {
  ...sampled,
  speed:smooth('speed'),
  jumpProgress:smooth('jumpProgress'),
  jumpHeight:smooth('jumpHeight'),
  voiceLevel:smooth('voiceLevel')
 };
}

// Evita mostrar nombres flotantes a través de losas o entre plantas.
// La tolerancia permite que dos jugadores se vean durante el tránsito por escaleras.
export function peerVisibleOnFloor(peer,floor,floorY,levelHeight=3.8){
 const peerFloor=Number(peer?.floor),activeFloor=Number(floor);
 const peerY=Number(peer?.y),baseY=Number(floorY),height=Number(levelHeight);
 if(![peerFloor,activeFloor,peerY,baseY,height].every(Number.isFinite))return false;
 if(!Number.isInteger(peerFloor)||!Number.isInteger(activeFloor)||height<=0)return false;
 return peerFloor===activeFloor&&Math.abs(peerY-baseY)<=Math.max(1.45,height*.55);
}
