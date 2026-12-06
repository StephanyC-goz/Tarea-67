import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn('php',['-S','127.0.0.1:8766','-t','.'],{stdio:'ignore'});let browser;
try{
 for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:8766/recorrer.php?guest=1')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1000,height:700}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{localStorage.setItem('senati3d.calidad-grafica','rendimiento');localStorage.setItem('senati3d.resolucion-adaptativa','false');localStorage.setItem('senati3d.contacto-visual','false');});
 await page.goto('http://127.0.0.1:8766/recorrer.php?guest=1',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>window.__seatTest?.seats.length>=51,{},{timeout:90000});
 const seats=await page.evaluate(()=>window.__seatTest.seats);
 await page.locator('#start-walk').click();await page.waitForFunction(()=>window.__seatTest.locked,{},{timeout:10000});
 await page.locator('.senati-game-ui[data-release="R43"]').waitFor({state:'visible'});assert.equal(await page.locator('.sw-command [data-app="chat"]').count(),0);await page.keyboard.press('F3');await page.waitForFunction(()=>window.__seatTest.hudCursor&&!window.__seatTest.locked);await page.locator('.sw-command [data-app="settings"]').click();await page.locator('.senati-game-panel h2').filter({hasText:'Ajustes'}).waitFor();await page.keyboard.press('7');await page.locator('.senati-game-panel h2').filter({hasText:'Configuración de controles'}).waitFor();assert.equal(await page.locator('.sw-r43-controls input').count(),4);await page.keyboard.press('q');await page.keyboard.press('F3');await page.waitForFunction(()=>window.__seatTest.locked&&!window.__seatTest.hudCursor);await page.screenshot({path:'webgl-seat-hud-r43.png',timeout:60000});
 await page.keyboard.press('h');await page.locator('.senati-game-panel h2').filter({hasText:'Tablet ETI'}).waitFor();
 assert.equal(await page.evaluate(()=>window.__seatTest.revision),'MOVEMENT-F3-R42');
 const beforeMenu=await page.evaluate(()=>({position:window.__seatTest.position,rotation:window.__seatTest.rotation,mode:window.__seatTest.cameraMode}));
 assert(await page.evaluate(()=>window.__seatTest.inputBlocked),'Entrada bloqueada por teléfono');
 await page.keyboard.down('w');await page.keyboard.down('d');await page.evaluate(()=>document.dispatchEvent(new MouseEvent('mousemove',{movementX:120,movementY:70,bubbles:true})));await page.waitForTimeout(500);await page.keyboard.up('d');await page.keyboard.up('w');
 const afterMenu=await page.evaluate(()=>({position:window.__seatTest.position,rotation:window.__seatTest.rotation,mode:window.__seatTest.cameraMode}));
 assert.deepEqual(afterMenu,beforeMenu,'Teléfono no desplaza ni gira la cámara');
 await page.screenshot({path:'webgl-phone.png',timeout:60000});
 await page.keyboard.press('1');await page.locator('.senati-game-panel h2').filter({hasText:'Mi mochila'}).waitFor();
 await page.keyboard.press('0');await page.keyboard.press('3');await page.locator('.senati-game-panel h2').filter({hasText:'Personalización'}).waitFor();
 await page.keyboard.press('2');await page.keyboard.press('q');await page.waitForFunction(()=>!window.__seatTest.inputBlocked);const mode=await page.evaluate(()=>window.__seatTest.cameraMode);await page.keyboard.press('v');assert.notEqual(await page.evaluate(()=>window.__seatTest.cameraMode),mode);await page.keyboard.press('v');assert.equal(await page.evaluate(()=>window.__seatTest.cameraMode),mode);
 const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('senati-world-v4:individual')));assert.equal(stored.theme,'violet');assert(stored.visited.includes(0));
 await page.keyboard.press('F2');await page.locator('.senati-game-panel h2').filter({hasText:'Menú de juego'}).waitFor();await page.keyboard.press('5');await page.locator('.senati-game-panel h2').filter({hasText:'Reaparecer'}).waitFor();await page.keyboard.press('1');await page.locator('.senati-game-panel').waitFor({state:'hidden'});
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
