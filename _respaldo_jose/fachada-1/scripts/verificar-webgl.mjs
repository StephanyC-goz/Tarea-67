import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
try{
 for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:8765/FACHADA_EXTERIOR.html')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1000,height:800},deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if((m.type()==='error'&&/WebGL|shader|THREE|framebuffer/i.test(m.text()))||/Oclusión desactivada|IBL no disponible/i.test(m.text()))errors.push(m.text());});
 await page.addInitScript(()=>{localStorage.setItem('senati3d.calidad-grafica','rendimiento');localStorage.setItem('senati3d.resolucion-adaptativa','false');localStorage.setItem('senati3d.contacto-visual','false');});
 await page.goto('http://127.0.0.1:8765/FACHADA_EXTERIOR.html',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>window.exteriorPreview?.renderer.info.render.calls>0,{},{timeout:90000});
 await page.waitForFunction(()=>!!window.exteriorPreview?.building?.root.getObjectByName('Posterior V17 · volúmenes y portal abierto'));
 await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual')?.userData.visualRevision==='R6.1-CAMPUS');
 await page.selectOption('#campus-climate','night');await page.waitForFunction(()=>!window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual').visible);
 await page.selectOption('#campus-climate','day');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual').visible);
 await page.selectOption('#senati-graphics-quality','alto');
 await page.waitForFunction(()=>{const p=window.exteriorPreview;let found=false;p.scene.traverseVisible(o=>{if(o.isMesh&&o.material?.normalMap&&o.material?.roughnessMap)found=true;});return found&&!!p.scene.environment;},{},{timeout:90000});
 await page.screenshot({path:'webgl-alto.png',timeout:60000});
 await page.selectOption('#campus-climate','rain');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Lluvia visual de sesión')?.visible===true,{},{timeout:60000});
 await page.selectOption('#campus-climate','auto');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Lluvia visual de sesión')?.visible===false&&window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual')?.visible===true,{},{timeout:60000});
 await page.selectOption('#campus-climate','day');
 await page.locator('#senati-contact-visual').evaluate(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});
 await page.waitForTimeout(3000);
 await page.screenshot({path:'webgl-contacto.png',timeout:60000});
 await page.locator('#senati-contact-visual').evaluate(el=>{el.checked=false;el.dispatchEvent(new Event('change',{bubbles:true}));});
 await page.selectOption('#senati-graphics-quality','rendimiento');
 await page.waitForFunction(()=>window.exteriorPreview.scene.environment===null&&window.exteriorPreview.renderer.info.render.calls>1,{},{timeout:60000});
 assert.deepEqual(errors,[]);
 console.log('WebGL: visor real, PBR, ambiente, contacto, perfiles y capturas OK.');
}finally{await browser?.close();server.kill();}
