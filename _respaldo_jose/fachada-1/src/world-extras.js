// R6: extensiones locales del progreso existente. Sin dependencias, servidor ni geometría.
export const CLIMATES=Object.freeze({day:'Día',sunset:'Atardecer',rain:'Lluvia exterior',night:'Noche',auto:'Ciclo día/noche · 6 min'});
export const EXTRA_THEMES=Object.freeze({amber:{label:'Ámbar',color:'#c27a17',price:6},cyan:{label:'Turquesa',color:'#087d9b',price:6}});
export const LESSONS=Object.freeze([
 {id:'sql',title:'Bases de datos · SQL',q:'¿Qué consulta obtiene los alumnos activos?',answers:['DELETE FROM alumnos','SELECT * FROM alumnos WHERE activo = 1','UPDATE alumnos SET activo = 1'],correct:1,detail:'SELECT consulta datos; WHERE filtra las filas sin cambiarlas.'},
 {id:'web',title:'Frontend · HTML',q:'¿Qué elemento representa el contenido principal de una página?',answers:['<main>','<style>','<meta>'],correct:0,detail:'main identifica el contenido principal del documento.'},
 {id:'os',title:'Sistemas operativos',q:'¿Qué recurso administra el planificador de procesos?',answers:['La resolución de pantalla','El nombre del equipo','El tiempo de CPU'],correct:2,detail:'El planificador distribuye el tiempo de CPU entre procesos.'},
 {id:'logic',title:'Algoritmos · Python',q:'Si x = 5 y se evalúa x > 3 and x < 8, ¿cuál es el resultado?',answers:['False','True','Error'],correct:1,detail:'Ambas comparaciones son verdaderas, por tanto and devuelve True.'}
]);
export const EXT_TASKS=LESSONS.map(q=>'lesson:'+q.id);
export function normalizeExtras(p={}){
 const owned=Array.isArray(p.ownedThemes)?[...new Set(p.ownedThemes.filter(v=>Object.hasOwn(EXTRA_THEMES,v)))]:[];
 const history=Array.isArray(p.shopHistory)?p.shopHistory.filter(v=>v&&Object.hasOwn(EXTRA_THEMES,v.id)&&v.price===EXTRA_THEMES[v.id].price).slice(-20).map(v=>({id:v.id,price:v.price})):[];return {ownedThemes:owned,shopHistory:history,climate:Object.hasOwn(CLIMATES,p.climate)?p.climate:'day'};
}
export function buyTheme(s,id){const item=EXTRA_THEMES[id];if(!Object.hasOwn(EXTRA_THEMES,id)||s.ownedThemes.includes(id)||!Number.isInteger(s.credits)||s.credits<item.price)return false;s.credits-=item.price;s.ownedThemes.push(id);s.shopHistory.push({id,price:item.price});return true;}
export function awardLesson(s,id,answer){const q=LESSONS.find(x=>x.id===id);if(!q||answer!==q.correct||s.completed.has('lesson:'+id))return false;s.completed.add('lesson:'+id);s.credits=Math.min(999,s.credits+3);return true;}
export function badges(s){return [{name:'Explorador',done:s.visited.size===6,detail:s.visited.size+'/6 plantas'},{name:'Bienvenida',done:s.completed.has('tour'),detail:'Tour de bienvenida'},{name:'Seguridad',done:s.completed.has('safety'),detail:'Simulacro didáctico'},{name:'Tecnología',done:EXT_TASKS.every(k=>s.completed.has(k)),detail:EXT_TASKS.filter(k=>s.completed.has(k)).length+'/4 nuevos retos'},{name:'Constancia',done:s.dailyCount>=3,detail:Math.min(3,s.dailyCount||0)+'/3 retos diarios'}];}
export function getInteractionVolume(){try{const raw=localStorage.getItem('senati-interaction-volume');if(raw!==null){const v=Number(raw);if(Number.isFinite(v))return Math.min(1,Math.max(0,v));}}catch{}return 1;}
export function setInteractionVolume(v){try{localStorage.setItem('senati-interaction-volume',String(Math.min(1,Math.max(0,Number(v)||0))));}catch{}}
