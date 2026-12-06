// Aplicaciones de HUD. Solo datos de la simulación; sin credenciales oficiales.
export const CATALOG=Object.freeze([
 {name:'Agua',icon:'drink',description:'Hidratación virtual',category:'Bebidas'},
 {name:'Jugo',icon:'drink',description:'Bebida de fruta virtual',category:'Bebidas'},
 {name:'Bebida fría',icon:'drink',description:'Refresco virtual',category:'Bebidas'},
 {name:'Galletas',icon:'snack',description:'Snack virtual',category:'Alimentos'},
 {name:'Barra de cereal',icon:'snack',description:'Snack virtual',category:'Alimentos'},
 {name:'Snack salado',icon:'snack',description:'Snack virtual',category:'Alimentos'},
 {name:'Desayuno virtual',icon:'snack',description:'Alimento de la cafetería virtual',category:'Alimentos'},
 {name:'Sándwich de queso',icon:'snack',description:'Alimento de la cafetería virtual',category:'Alimentos'},
 {name:'Postre virtual',icon:'snack',description:'Alimento de la cafetería virtual',category:'Alimentos'},
 {name:'Almuerzo virtual',icon:'snack',description:'Alimento de la cafetería virtual',category:'Alimentos'},
 {name:'Sándwich',icon:'snack',description:'Alimento virtual de cafetería',category:'Alimentos'},
 {name:'Café',icon:'drink',description:'Bebida virtual de cafetería',category:'Bebidas'}
]);
export function inventorySlots(items){return CATALOG.map(item=>({...item,count:items.filter(x=>x===item.name).length}));}
export function practiceResult(questions,answers){const total=questions.length,score=questions.reduce((n,q,i)=>n+Number(q.correct===answers[i]),0);return {score,total,percent:total?Math.round(score/total*100):0};}
export function makeNode(tag,cls='',text=''){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
export function downloadImage(url,filename){const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();}
export function cardImage({name,level,xp,credits,active,visited,role}){
 const c=document.createElement('canvas');c.width=900;c.height=520;const g=c.getContext('2d');if(!g)throw Error('Canvas no disponible');
 g.fillStyle='#111c2e';g.fillRect(0,0,900,520);g.fillStyle='#2463c5';g.fillRect(0,0,900,110);g.fillStyle='#fff';g.font='bold 36px system-ui';g.fillText('SENATI WORLD',40,55);g.font='20px system-ui';g.fillText('CARNET VIRTUAL DE SIMULACIÓN',40,88);
 g.fillStyle='#30496b';g.fillRect(40,150,160,160);g.fillStyle='#f4f7fd';g.font='bold 78px system-ui';g.textAlign='center';g.fillText(String(name||'?').trim().charAt(0).toUpperCase()||'?',120,255);g.textAlign='left';
 g.font='bold 32px system-ui';g.fillText(String(name).slice(0,40),230,185,620);g.font='24px system-ui';g.fillText(String(role||'Explorador del campus').slice(0,50),230,225,620);g.fillText('Nivel '+level+'  ·  '+xp+' XP',230,265);g.fillText(credits+' SenaPoints  ·  '+visited+'/6 plantas',230,305);
 g.fillStyle=active?'#6ee7b7':'#ffd064';g.fillText(active?'ACTIVO EN LA SIMULACIÓN':'SIN ACTIVAR',40,375);g.fillStyle='#aabbd0';g.font='22px system-ui';g.fillText('No es una credencial oficial ni acredita matrícula.',40,465);return c.toDataURL('image/png');
}
export function createPhotoGallery(limit=6){let photos=[];return {add(url){if(typeof url!=='string'||!url.startsWith('data:image/png'))return false;photos.unshift({url,at:Date.now()});photos=photos.slice(0,limit);return true;},list(){return photos.slice();},remove(photo){photos=photos.filter(p=>p!==photo);},clear(){photos=[];}};}
