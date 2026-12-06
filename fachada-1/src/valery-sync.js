// Funciones independientes, adaptadas de multiplayer-valery V32.
export function pushSnapshot(list,p,serverTime){
 const t=Number(p.seen)||Number(serverTime);if(!Number.isFinite(t))return;
 const previous=list.at(-1);if(previous&&t<=previous.t)return;
 if(previous&&Math.hypot(p.x-previous.p.x,p.y-previous.p.y,p.z-previous.p.z)>5)list.length=0;
 list.push({t,p});while(list.length>12)list.shift();
}
export function samplePeer(list,fallback,now){
 const t=now-.36;if(!list?.length)return fallback;
 while(list.length>2&&list[1].t<t)list.shift();
 const a=list[0],b=list[1];if(!b||t<=a.t)return a.p;if(t>=b.t)return b.p;
 const u=(t-a.t)/Math.max(.001,b.t-a.t),mix=k=>a.p[k]+(b.p[k]-a.p[k])*u,delta=Math.atan2(Math.sin(b.p.yaw-a.p.yaw),Math.cos(b.p.yaw-a.p.yaw));
 // Interpola también magnitudes continuas para evitar saltos visuales en marcha,
 // salto y habla. Los estados discretos (animación, planta, postura) siguen
 // tomando el valor del snapshot más reciente.
 const smooth=k=>Number.isFinite(a.p[k])&&Number.isFinite(b.p[k])?mix(k):b.p[k];
 return {
  ...b.p,
  x:mix('x'),y:mix('y'),z:mix('z'),yaw:a.p.yaw+delta*u,
  speed:smooth('speed'),
  jumpProgress:smooth('jumpProgress'),
  jumpHeight:smooth('jumpHeight'),
  voiceLevel:smooth('voiceLevel')
 };
}
export function liftPosition(building,H,t,now){
 const a=building?.elevatorsByFloor(t.from).find(l=>l.id===t.id),b=building?.elevatorsByFloor(t.to).find(l=>l.id===t.id);if(!a||!b)return null;
 const q=Math.max(0,Math.min(1,(now-t.depart)/Math.max(.001,t.arrive-t.depart))),u=q*q*(3-2*q);
 return {x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,y:(t.from+(t.to-t.from)*u)*H,w:Math.max(.5,Math.min(2.1,a.xMax-a.xMin-.10,b.xMax-b.xMin-.10)),d:Math.max(.5,Math.min(2.1,a.zBottom-a.zTop-.10,b.zBottom-b.zTop-.10))};
}
export function liftDoorOpen(t,now){return now<t.depart?Math.max(0,Math.min(1,t.depart-now)):Math.max(0,Math.min(1,(now-t.arrive+.7)/.7));}

// Evita mostrar nombres flotantes a través de losas o entre plantas.
// La tolerancia permite que dos jugadores se vean mientras recorren la misma escalera.
export function peerVisibleOnFloor(peer,floor,floorY,levelHeight=3.8){
 const peerFloor=Number(peer?.floor),activeFloor=Number(floor);
 const peerY=Number(peer?.y),baseY=Number(floorY),height=Number(levelHeight);
 if(![peerFloor,activeFloor,peerY,baseY,height].every(Number.isFinite))return false;
 if(!Number.isInteger(peerFloor)||!Number.isInteger(activeFloor)||height<=0)return false;
 return peerFloor===activeFloor&&Math.abs(peerY-baseY)<=Math.max(1.45,height*.55);
}
