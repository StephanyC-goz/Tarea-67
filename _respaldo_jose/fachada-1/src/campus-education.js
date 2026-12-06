// Actividades didácticas, independientes del mapa y sin cambios de colisiones.
export const CAREERS=[
 ['Desarrollo de software','Programación, algoritmos, bases de datos y pruebas de software.'],
 ['Ciberseguridad','Protección de sistemas, gestión de riesgos y buenas prácticas digitales.'],
 ['Redes','Conectividad, direccionamiento, protocolos y administración de redes.'],
 ['Inteligencia artificial','Datos, programación, aprendizaje automático y uso responsable de modelos.']
];
export const DAILY=[{q:'¿Qué tipo de dato representa verdadero o falso?',a:['Booleano','Texto','Decimal'],correct:0},{q:'¿Qué dispositivo dirige paquetes entre redes?',a:['Monitor','Router','Teclado'],correct:1},{q:'¿Qué protege una cuenta además de una contraseña única?',a:['Compartirla','Desactivar alertas','Segundo factor'],correct:2}];
export function dailyKey(date=new Date()){return date.toISOString().slice(0,10);}
export function dailyQuestion(day){return DAILY[Number(day.replaceAll('-',''))%DAILY.length];}
export function awardDaily(s,day=dailyKey()){if(s.daily===day)return false;s.daily=day;s.dailyCount=Math.min(365,(s.dailyCount||0)+1);s.credits=Math.min(999,s.credits+3);return true;}
export function guideStops(actions){const pick=(id,title,body,fn)=>{const a=actions.find(fn);return a?{id,title,body,x:a.x,z:a.z,floor:a.floor,y:a.y||0}:null;};return [
 pick('reception','Orientación · hall','Conoce los servicios y solicita tu carnet de simulación.',a=>a.kind==='reception'),
 pick('vending','Expendedoras','Canjea SenaPoints por productos virtuales.',a=>a.kind==='vending'),
 pick('eti','Zona ETI','Explora especialidades y retos tecnológicos.',a=>a.kind==='activity'),
 pick('promo','Zona promocional','Conoce las actividades académicas.',a=>a.object?.name==='Figura promocional del atrio'),
 pick('waiting','Zona de espera','Utiliza los asientos disponibles.',a=>a.id?.startsWith('hall-blue:')),
 pick('exit','Señal de salida','Reconoce la señalización; sigue las instrucciones reales del personal.',a=>a.kind==='safety')
 ].filter(Boolean);}
export function guideReached(stop,x,z,floor){return !!stop&&floor===stop.floor&&Math.hypot(x-stop.x,z-stop.z)<=2.5;}
export function awardTour(s){if(s.completed.has('tour'))return false;s.completed.add('tour');s.credits=Math.min(999,s.credits+5);return true;}
export const SAFETY=[{q:'Ante una alarma, ¿qué debes hacer?',a:['Correr y empujar','Seguir al personal y las señales','Buscar un ascensor'],correct:1},{q:'¿Cómo te desplazas durante una evacuación?',a:['Ordenadamente, sin empujar','Regresas por objetos','Bloqueas el paso'],correct:0},{q:'¿Qué haces al llegar a un punto seguro?',a:['Regresar sin autorización','Separarte del grupo','Esperar instrucciones del personal'],correct:2}];
export function openSafety(panel,s,done=()=>{},index=0,score=0,start=Date.now()){const q=SAFETY[index];if(!q){const first=score===SAFETY.length&&!s.completed.has('safety');if(first){s.completed.add('safety');s.credits=Math.min(999,s.credits+3);}panel.open('Simulacro didáctico',score+'/3 respuestas correctas · '+Math.round((Date.now()-start)/1000)+' s. No certifica rutas de evacuación reales.'+(first?' · +3 SenaPoints y 40 XP':''),[],()=>{});done();return;}panel.open('Seguridad · '+(index+1)+'/3',q.q,q.a.map((label,i)=>({key:String(i+1),label,value:i})),i=>openSafety(panel,s,done,index+1,score+(i===q.correct?1:0),start));}
export function boost(s){s.boostUntil=Date.now()+12000;}
export function speedBoost(s,now=Date.now()){return (s.boostUntil||0)>now?1.12:1;}
