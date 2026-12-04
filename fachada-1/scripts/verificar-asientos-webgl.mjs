import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn('php',['-S','127.0.0.1:8766','-t','.'],{stdio:'ignore'});let browser;
try{
 for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:8766/recorrer.php?guest=1')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1000,height:700}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.setItem('senati3d.calidad-grafica','rendimiento');localStorage.setItem('senati3d.resolucion-adaptativa','false');localStorage.setItem('senati3d.contacto-visual','false');localStorage.setItem('senati-world-v4:individual',JSON.stringify({credits:12,unlocks:['shirt:violet'],avatar:{shirt:'blue',pants:'navy',skin:'warm',hair:'brown',shoes:'black',face:'brown',accessory:'none',backpack:'none'}}));});
 await page.goto('http://127.0.0.1:8766/recorrer.php?guest=1',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>window.__seatTest?.seats.length>=51,{},{timeout:90000});
 const seats=await page.evaluate(()=>window.__seatTest.seats);
 await page.locator('#start-walk').click();await page.waitForFunction(()=>window.__seatTest.locked,{},{timeout:10000});
 await page.locator('.senati-game-ui').waitFor({state:'visible'});
 await page.keyboard.press('h');await page.locator('.senati-game-panel h2').filter({hasText:'SENATI Phone'}).waitFor();
 await page.screenshot({path:'webgl-phone.png',timeout:60000});
 await page.keyboard.press('1');await page.locator('.senati-game-panel h2').filter({hasText:'Mi mochila'}).waitFor();
 await page.keyboard.press('0');await page.keyboard.press('q');await page.keyboard.press('v');
 await page.keyboard.press('h');await page.locator('.senati-game-panel h2').filter({hasText:'SENATI Phone'}).waitFor();
 await page.keyboard.press('3');await page.locator('.senati-game-panel h2').filter({hasText:'Personalización 3D'}).waitFor();
 await page.keyboard.press('2');await page.keyboard.press('5');await page.locator('.senati-game-panel h2').filter({hasText:'Camiseta'}).waitFor();
 await page.keyboard.press('2');await page.keyboard.press('g');await page.keyboard.press('q');
 let stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('senati-world-v4:individual')));assert.equal(stored.theme,'violet');assert.equal(stored.avatar.shirt,'violet');assert(stored.visited.includes(0));
 await page.keyboard.press('h');await page.locator('.senati-game-panel h2').filter({hasText:'SENATI Phone'}).waitFor();await page.keyboard.press('3');await page.locator('.senati-game-panel h2').filter({hasText:'Personalización 3D'}).waitFor();await page.keyboard.press('5');await page.keyboard.press('1');await page.keyboard.press('0');await page.keyboard.press('q');
 stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('senati-world-v4:individual')));assert.equal(stored.avatar.shirt,'violet','Cancelar debe restaurar el aspecto guardado');
 await page.keyboard.press('v');await page.locator('.senati-game-ui .sw-dock button').filter({hasText:'Pausa'}).waitFor({state:'visible',timeout:15000});await page.locator('.senati-game-ui .sw-dock button').filter({hasText:'Pausa'}).click({force:true});await page.locator('.senati-game-panel h2').filter({hasText:'Recorrido pausado'}).waitFor({state:'visible',timeout:15000});await page.keyboard.press('1');await page.waitForFunction(()=>window.__seatTest.locked,{},{timeout:10000});
 await page.keyboard.press('5');await page.locator('.senati-game-panel h2').filter({hasText:'Gestos del avatar'}).waitFor();await page.keyboard.press('1');
 await page.keyboard.press('j');await page.locator('.senati-game-panel h2').filter({hasText:'Mi progreso'}).waitFor();await page.keyboard.press('q');
 for(const prefix of ['exterior:','hall:','hall-blue:']){
  const candidates=seats.filter(s=>s.id.startsWith(prefix));
  let chosen=null,before=null;
  for(const seat of candidates){before=await page.evaluate(id=>window.__seatTest.approach(id),seat.id);const target=await page.evaluate(()=>window.__seatTest.target);if(target?.startsWith(prefix)){chosen=target;break;}}
  assert(chosen,'No se pudo detectar '+prefix);
  await page.waitForFunction(()=>{const el=document.querySelector('.senati-proximity-prompt');return el&&getComputedStyle(el).display!=='none'&&el.textContent.includes('Sentarse');});
  await page.keyboard.press('e');await page.waitForFunction(id=>window.__seatTest.seated===id,chosen,{timeout:10000});
  await page.keyboard.press('v');await page.screenshot({path:'webgl-seat-'+prefix.replace(':','')+'.png',timeout:60000});await page.keyboard.press('v');
  await page.keyboard.press('Space');await page.waitForFunction(()=>window.__seatTest.seated===null,{},{timeout:10000});
  const after=await page.evaluate(()=>window.__seatTest.position);assert(after.every((v,i)=>Math.abs(v-before[i])<.12),'Debe volver al punto anterior');
 }
 for(const end of ['column','banners']){assert.equal(await page.evaluate(end=>window.__seatTest.hallView(end),end),'ATRIO-R3');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-hall-'+end+'.png',timeout:60000});}
 assert.deepEqual(errors,[]);console.log('Recorrido individual real: E, aviso flotante, asiento exterior, hall, banca azul, cámara V y Espacio OK.');
}finally{await browser?.close();server.kill();}
