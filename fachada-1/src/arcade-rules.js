export const MODES=Object.freeze({obby:'Sky Obby',sim:'Crystal Lab',social:'Neon City',race:'Velocity Circuit',tech:'Tech Quest'});
export function canMoveInCompetitiveObby(competitive,online,hasRoom){return !competitive||(online&&hasRoom);}
export const RACE_POINTS=Object.freeze([[0,-20],[20,-20],[20,20],[-20,20],[-20,-20],[0,-20]]);
export const OBBY_POINTS=Object.freeze(Array.from({length:9},(_,i)=>({x:i*6,z:i%3===2?2:0,y:2+(i%4)*.55,w:3.9,d:4.1})));
export function advanceGate(index,x,z,points=RACE_POINTS,radius=4){if(index<0||index>=points.length)return index;const p=points[index];return Math.hypot(x-p[0],z-p[1])<=radius?index+1:index;}
export function raceProgress(gate){return {lap:Math.min(2,1+Math.floor(Math.max(0,gate-1)/5)),next:gate===0?0:1+(gate-1)%5,finished:gate>=11};}
export function upgradeCost(level){return 8+level*6;}
export function safeProgress(raw){const p=raw||{};return {xp:Math.min(100000,Math.max(0,Math.floor(Number(p.xp)||0))),coins:Math.min(100000,Math.max(0,Math.floor(Number(p.coins)||0))),upgrade:Math.min(5,Math.max(0,Math.floor(Number(p.upgrade)||0))),gathered:Math.min(100000,Math.max(0,Math.floor(Number(p.gathered)||0))),missions:Math.min(10000,Math.max(0,Math.floor(Number(p.missions)||0))),bag:Math.min(5+Math.min(5,Math.max(0,Math.floor(Number(p.upgrade)||0)))*3,Math.max(0,Math.floor(Number(p.bag)||0))),sold:Math.min(100000,Math.max(0,Math.floor(Number(p.sold)||0))),receipts:Array.isArray(p.receipts)?p.receipts.filter(x=>typeof x==='string'&&x.length<=150).slice(-300):[]};}
export function canLand(p,x,z,oldY,newY){return Math.abs(x-p.x)<=p.w/2&&Math.abs(z-p.z)<=p.d/2&&oldY>=p.y&&newY<=p.y;}
