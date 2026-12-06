// R46 · reglas de experiencias independientes
export const EXPERIENCE_REVISION='ARCADE-F8-R46';
export const INFO={
obby:['Sky Obby','Salta por nueve plataformas en orden, evita obstáculos y reaparece en el último checkpoint. WASD y Espacio.'],
sim:['Crystal Lab','Recoge con E, llena tu mochila, vende en la estación y mejora la herramienta. Vende 12 cristales y consigue nivel de herramienta 1.'],
social:['Neon City','Visita cuatro edificios, conoce al guía, resuelve biblioteca y taller. E para interactuar o conducir; T para chat LAN.'],
race:['Velocity Circuit','Dos vueltas, puertas en orden. W/S acelera/frena, A/D gira. No se permite salir de la pista ni teletransportarse.'],
tech:['Tech Quest','Seis problemas prácticos en una terminal simulada; no se ejecuta código ni se conecta a sistemas reales.']
};
export const DIFFICULTY={easy:[4.8,4.7,.8],normal:[3.9,4.1,1.35],hard:[3.35,3.6,1.58]};
export function obbyPoints(d='normal'){const [w,depth]=DIFFICULTY[d]||DIFFICULTY.normal;return Array.from({length:9},(_,i)=>({x:i*6,z:i%3===2?2:0,y:2+(i%4)*.55,w,d:depth}));}
export function capacity(n){return 5+Math.max(0,Math.min(5,n))*3;}
export function gather(p){if(p.bag>=capacity(p.upgrade))return false;p.bag++;p.gathered++;return true;}
export function exchange(p){const count=p.bag,coins=count*(2+p.upgrade);p.bag=0;p.sold+=count;p.coins=Math.min(100000,p.coins+coins);p.xp=Math.min(100000,p.xp+count*5);return {count,coins};}
export function onTrack(x,z){const a=Math.abs(x),b=Math.abs(z);return a<=24.5&&b<=24.5&&(a>=15.5||b>=15.5);}
export function grantOnce(p,id,xp,coins){if(!id||p.receipts.includes(id))return false;p.receipts.push(id);p.receipts=p.receipts.slice(-300);p.xp=Math.min(100000,p.xp+xp);p.coins=Math.min(100000,p.coins+coins);return true;}
export const TECH=[
['Algoritmos','Ordena los pasos: 1 calcular promedio; 2 leer notas; 3 mostrar resultado; 4 validar rango. Escribe los números separados por espacios.','Primero lee y valida.',v=>v.trim().replace(/[,\s]+/g,' ')==='2 4 1 3'],
['Oracle / SQL','ALUMNOS(id,nombre,nota): escribe SELECT para mostrar nombre y nota cuando nota >= 14.','SELECT nombre, nota FROM alumnos WHERE nota >= 14;',v=>/^select\s+nombre\s*,\s*nota\s+from\s+alumnos\s+where\s+nota\s*>=\s*14\s*;?$/i.test(v.trim())],
['Frontend','Escribe un elemento input HTML tipo email, name="correo", obligatorio. No se ejecutará HTML.','<input type="email" name="correo" required>',v=>/^<input\s+[^<>]*\/?>$/i.test(v.trim())&&/\btype\s*=\s*["']?email(?:["']|\s|\/?>)/i.test(v)&&/\bname\s*=\s*["']?correo(?:["']|\s|\/?>)/i.test(v)&&/\brequired(?:\s|\/?>)/i.test(v)&&!/\bon\w+\s*=|javascript:/i.test(v)],
['Sistemas operativos','FCFS: P1 llega t=0 dura 4s; P2 llega t=1 dura 2s; P3 llega t=2 dura 1s. Introduce sus tiempos de finalización.','FCFS atiende por orden de llegada sin expulsión.',v=>v.trim().replace(/[,\s]+/g,' ')==='4 6 7'],
['Redes','PC 192.168.10.20/24; router 192.168.10.1. Introduce máscara y puerta de enlace, separadas por espacio.','La máscara /24 tiene 24 bits de red.',v=>v.trim().replace(/[,\s]+/g,' ')==='255.255.255.0 192.168.10.1'],
['Depuración','total = 12+15+18; promedio = total/2. Escribe la expresión corregida usando total.','Son tres notas.',v=>/^total\s*\/\s*3$/i.test(v.trim())]];
export function evaluateTask(i,v){return typeof v==='string'&&v.length<=240&&!!TECH[i]?.[3](v);}
