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
 const u=(t-a.t)/Math.max(.001,b.t-a.t),mix=k=>a.p[k]+(b.p[k]-a.p[k])*u,delta=Math.atan2(Math.sin(b.p.yaw-a.p.yaw),Math.cos(b.p.yaw-a.p.yaw));return {...b.p,x:mix('x'),y:mix('y'),z:mix('z'),yaw:a.p.yaw+delta*u};
}
export function liftPosition(building,H,t,now){
 const a=building?.elevatorsByFloor(t.from).find(l=>l.id===t.id),b=building?.elevatorsByFloor(t.to).find(l=>l.id===t.id);if(!a||!b)return null;
 const q=Math.max(0,Math.min(1,(now-t.depart)/Math.max(.001,t.arrive-t.depart))),u=q*q*(3-2*q);
 return {x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,y:(t.from+(t.to-t.from)*u)*H,w:Math.max(.5,Math.min(2.1,a.xMax-a.xMin-.10,b.xMax-b.xMin-.10)),d:Math.max(.5,Math.min(2.1,a.zBottom-a.zTop-.10,b.zBottom-b.zTop-.10))};
}
export function liftDoorOpen(t,now){return now<t.depart?Math.max(0,Math.min(1,t.depart-now)):Math.max(0,Math.min(1,(now-t.arrive+.7)/.7));}
