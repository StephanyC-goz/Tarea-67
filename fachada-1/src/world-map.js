// Minimapa esquemático basado exclusivamente en puntos con coordenadas del modelo activo.
// No dibuja paredes, pasillos ni rutas que no estén representados por la geometría real.
const COLORS={lift:'#60a5fa',stairs:'#fbbf24',door:'#a78bfa',pc:'#34d399',bench:'#fb923c',reception:'#f472b6',safety:'#f87171',activity:'#a0e6ae',default:'#cbd5e1'};
export function collectMapPoints(actions=[],floor=0){
 const seen=new Set(),points=[];
 for(const a of Array.isArray(actions)?actions:[]){
  if(!a||!Number.isFinite(a.x)||!Number.isFinite(a.z)||Number(a.floor)!==Number(floor))continue;
  const title=String(a.title||a.name||'Punto de interés').trim().slice(0,90);
  const key=String(a.id||[a.kind,title,a.x.toFixed(3),a.z.toFixed(3)].join(':'));
  if(seen.has(key))continue;seen.add(key);
  points.push({id:key,title,kind:String(a.kind||'default'),x:a.x,z:a.z,floor:Number(floor)});
 }
 return points.slice(0,120);
}
export function projectMapPoint(point,bounds,size=180,padding=14){
 const spanX=Math.max(.01,bounds.maxX-bounds.minX),spanZ=Math.max(.01,bounds.maxZ-bounds.minZ),usable=Math.max(1,size-padding*2);
 return {x:padding+(point.x-bounds.minX)/spanX*usable,y:size-padding-(point.z-bounds.minZ)/spanZ*usable};
}
export function drawWorldMap(canvas,actions,player){
 if(!canvas||typeof canvas.getContext!=='function')return {count:0};
 const ctx=canvas.getContext('2d');if(!ctx)return {count:0};
 const size=canvas.width||180,floor=Number.isFinite(player?.floor)?player.floor:0,points=collectMapPoints(actions,floor);
 const coords=[...points,{x:Number.isFinite(player?.x)?player.x:0,z:Number.isFinite(player?.z)?player.z:0}],xs=coords.map(p=>p.x),zs=coords.map(p=>p.z);
 let minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
 const padX=Math.max(5,(maxX-minX)*.12),padZ=Math.max(5,(maxZ-minZ)*.12);minX-=padX;maxX+=padX;minZ-=padZ;maxZ+=padZ;
 const bounds={minX,maxX,minZ,maxZ};
 ctx.clearRect(0,0,size,size);ctx.fillStyle='#0b1728';ctx.fillRect(0,0,size,size);
 ctx.strokeStyle='rgba(148,163,184,.13)';ctx.lineWidth=1;
 for(let i=1;i<4;i++){const p=size*i/4;ctx.beginPath();ctx.moveTo(p,8);ctx.lineTo(p,size-8);ctx.moveTo(8,p);ctx.lineTo(size-8,p);ctx.stroke();}
 ctx.strokeStyle='rgba(226,232,240,.35)';ctx.strokeRect(8,8,size-16,size-16);
 for(const point of points){const p=projectMapPoint(point,bounds,size,14);ctx.beginPath();ctx.fillStyle=COLORS[point.kind]||COLORS.default;ctx.arc(p.x,p.y,point.kind==='lift'||point.kind==='stairs'?4.8:3.6,0,Math.PI*2);ctx.fill();}
 const current={x:Number.isFinite(player?.x)?player.x:0,z:Number.isFinite(player?.z)?player.z:0},p=projectMapPoint(current,bounds,size,14),angle=Number.isFinite(player?.yaw)?player.yaw:0;
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-angle);ctx.fillStyle='#fff';ctx.strokeStyle='#2563eb';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(6,7);ctx.lineTo(0,4);ctx.lineTo(-6,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 return {count:points.length,points,bounds,player:p};
}
