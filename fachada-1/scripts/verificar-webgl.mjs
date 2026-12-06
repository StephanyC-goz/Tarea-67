import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});
let browser,baselineServer,baselineDir;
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
 await page.selectOption('#campus-climate','night');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual').material.uniforms.night.value>.95);
 await page.selectOption('#campus-climate','day');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual').material.uniforms.night.value<.05);
 await page.selectOption('#senati-graphics-quality','alto');
 await page.locator('#senati-contact-visual').evaluate(el=>{el.checked=false;el.dispatchEvent(new Event('change',{bubbles:true}));});
 await page.waitForFunction(()=>{const p=window.exteriorPreview;let found=false;p.scene.traverseVisible(o=>{if(o.isMesh&&o.material?.normalMap&&o.material?.roughnessMap)found=true;});return found&&!!p.scene.environment;},{},{timeout:90000});
 await page.screenshot({path:'webgl-alto.png',timeout:60000});
 await page.evaluate(()=>{const p=window.exteriorPreview;const c=p.building.campus.root.getObjectByName('Cafetería y caseta técnica');if(c){const q=c.position;p.view([q.x+15,3.3,q.z-1,q.x+2.6,1.8,q.z-2]);}});await page.waitForTimeout(1500);await page.screenshot({path:'webgl-cafeteria-r13.png',timeout:60000});
 await page.locator('#administracion').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Escuela de Administración Industrial')?.userData.visualRevision==='ADMIN-R14');await page.waitForTimeout(1500);await page.screenshot({path:'webgl-administracion-r14.png',timeout:60000});
 await page.locator('#patio').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Patio interior junto a cafetería')?.userData.visualRevision==='PATIO-R15');await page.waitForTimeout(1500);await page.screenshot({path:'webgl-patio-r15.png',timeout:60000});
 await page.locator('#plaza').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Plaza cafetería · reconstrucción R16')?.userData.visualRevision==='PLAZA-R16');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-plaza-r17.png',timeout:60000});
 await page.locator('#cafeteria').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Cafetería y caseta técnica')?.userData.visualRevision==='CAFE-R18');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-cafeteria-r18.png',timeout:60000});
 await page.locator('#interior-cafe').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Cafetería y caseta técnica')?.userData.interiorRevision==='CAFE-INTERIOR-R33');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-interior-cafeteria-r33.png',timeout:60000});
 await page.locator('#planta-cafe').click();await page.waitForTimeout(1000);await page.screenshot({path:'webgl-planta-cafeteria-r33.png',timeout:60000});
 await page.locator('#eti').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('ETI y patio de circulación R19')?.userData.visualRevision==='ETI-R19');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-eti-r19.3.png',timeout:60000});
 await page.evaluate(()=>{const p=window.exteriorPreview,b=p.building,sx=b.width/56,sz=b.depth/38;p.view([-39*sx,2.0,-19*sz,-39*sx,-.4,-26*sz]);});await page.waitForTimeout(1000);await page.screenshot({path:'webgl-rampa-eti-r19.3.png',timeout:60000});
 await page.locator('#escalinata').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Patio de circulación y corredores R20')?.userData.stairRevision==='ESCALINATA-R35');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-escalinata-r35.png',timeout:60000});
 await page.locator('#corredores').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Patio de circulación y corredores R20')?.userData.visualRevision==='CIRCULATION-R20');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-corredores-r20.png',timeout:60000});
 await page.locator('#via-lateral').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Vía lateral y jardines R21')?.userData.visualRevision==='SIDE-ROAD-R21');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-via-lateral-r21.png',timeout:60000});
 await page.locator('#jardin-arido').click();await page.waitForTimeout(1000);await page.screenshot({path:'webgl-jardin-arido-r21.png',timeout:60000});
 await page.locator('#via-deportiva').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Vía principal y campo deportivo R22')?.userData.visualRevision==='SPORTS-R22');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-via-deportiva-r22.png',timeout:60000});
 await page.locator('#planta-deportiva').click();await page.waitForTimeout(1000);await page.screenshot({path:'webgl-planta-deportiva-r22.png',timeout:60000});
 await page.locator('#medico').click();await page.waitForFunction(()=>window.exteriorPreview.building.campus.root.getObjectByName('Edificio académico blanco R21')?.userData.visualRevision==='MEDICAL-R23');await page.waitForTimeout(1200);await page.screenshot({path:'webgl-servicio-medico-r23.png',timeout:60000});
 await page.selectOption('#campus-climate','rain');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Lluvia visual de sesión')?.visible===true,{},{timeout:60000});
 await page.selectOption('#campus-climate','auto');await page.waitForFunction(()=>window.exteriorPreview.scene.getObjectByName('Lluvia visual de sesión')?.visible===false&&window.exteriorPreview.scene.getObjectByName('Cielo atmosférico · solo visual')?.visible===true,{},{timeout:60000});
 await page.selectOption('#campus-climate','day');
 await page.locator('#senati-contact-visual').evaluate(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});
 await page.waitForTimeout(3000);
 await page.screenshot({path:'webgl-contacto.png',timeout:60000});
 await page.locator('#senati-contact-visual').evaluate(el=>{el.checked=false;el.dispatchEvent(new Event('change',{bubbles:true}));});
 await page.selectOption('#senati-graphics-quality','rendimiento');
 await page.waitForFunction(()=>window.exteriorPreview.scene.environment===null&&window.exteriorPreview.renderer.info.render.calls>1,{},{timeout:60000});
 await page.selectOption('#senati-graphics-quality','alto');
 await page.selectOption('#campus-climate','day');
 const report=await compareBaseline(browser,page);
 console.log('FASE1_METRICAS_REALES '+JSON.stringify(report));writeFileSync('webgl-metricas-fase1.json',JSON.stringify(report,null,2));
 assert.deepEqual(errors,[]);
 console.log('WebGL: visor real, PBR, ambiente, contacto, perfiles y capturas OK.');
}finally{await browser?.close();server.kill();baselineServer?.kill();if(baselineDir)rmSync(baselineDir,{recursive:true,force:true});}

async function compareBaseline(browser,after){
 const baseline='64b88609885433e365f66b0614dceccfe3ab1428';
 const root=execFileSync('git',['rev-parse','--show-toplevel'],{encoding:'utf8'}).trim();
 try{execFileSync('git',['cat-file','-e',baseline+'^{commit}'],{cwd:root,stdio:'ignore'});}catch{execFileSync('git',['fetch','--depth=1','origin',baseline],{cwd:root,stdio:'inherit'});}
 baselineDir=mkdtempSync(join(tmpdir(),'senati-before-'));
 const archive=execFileSync('git',['archive',baseline,'fachada-1/FACHADA_EXTERIOR.html','fachada-1/public/assets'],{cwd:root,maxBuffer:180*1024*1024});execFileSync('tar',['-xf','-','-C',baselineDir],{input:archive});
 baselineServer=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1','--directory',join(baselineDir,'fachada-1')],{stdio:'ignore'});
 for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:8766/FACHADA_EXTERIOR.html')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 const before=await browser.newPage({viewport:{width:1000,height:800},deviceScaleFactor:1});
 await before.addInitScript(()=>{localStorage.setItem('senati3d.calidad-grafica','alto');localStorage.setItem('senati3d.resolucion-adaptativa','false');localStorage.setItem('senati3d.contacto-visual','false');});
 await before.goto('http://127.0.0.1:8766/FACHADA_EXTERIOR.html',{waitUntil:'domcontentloaded',timeout:60000});await before.waitForFunction(()=>window.exteriorPreview?.renderer.info.render.calls>0,{},{timeout:90000});
 async function measure(page,name){
  await page.bringToFront();await page.evaluate(()=>{const p=window.exteriorPreview;p.view([-91,49,86,-3,7,0]);document.querySelector('.panel').style.visibility='hidden';document.querySelector('.footer').style.visibility='hidden';});
  await page.waitForTimeout(2200);
  const result=await page.evaluate(async()=>{const p=window.exteriorPreview,dt=[];let last=performance.now(),start=last;await new Promise(resolve=>{function frame(t){if(t>last)dt.push(t-last);last=t;if(t-start>=5000)resolve();else requestAnimationFrame(frame);}requestAnimationFrame(frame);});dt.sort((a,b)=>a-b);const mean=dt.reduce((s,v)=>s+v,0)/dt.length;let meshes=0,vertices=0,instances=0;const objects=[];p.building.root.traverse(o=>{if(o.isMesh){meshes++;vertices+=o.geometry.attributes.position?.count||0;instances+=o.isInstancedMesh?o.count:0;objects.push([o.name,o.geometry.attributes.position?.count||0,o.position.toArray(),o.rotation.toArray(),o.scale.toArray()]);}});let hash=2166136261;for(const c of JSON.stringify(objects))hash=Math.imul(hash^c.charCodeAt(0),16777619);const gl=p.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');return {frames:dt.length,meanMs:mean,p95Ms:dt[Math.ceil(dt.length*.95)-1],fps:1000/mean,resolution:[gl.drawingBufferWidth,gl.drawingBufferHeight],renderer:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),meshes,vertices,instances,geometryTransformSignature:(hash>>>0).toString(16),calls:p.renderer.info.render.calls,triangles:p.renderer.info.render.triangles};});
  await page.screenshot({path:'webgl-fase1-'+name+'.png',timeout:60000});return result;
 }
 const a=await measure(before,'antes');await before.close();const z=await measure(after,'despues');const cafeRevision=await after.evaluate(()=>window.exteriorPreview?.building?.root.getObjectByName('Cafetería y caseta técnica')?.userData.photoReference||window.exteriorPreview?.building?.campus?.root.getObjectByName('Cafetería y caseta técnica')?.userData.photoReference||null);if(cafeRevision!=='CAFETERIA-R13'){assert.equal(z.meshes,a.meshes);assert.equal(z.vertices,a.vertices);assert.equal(z.instances,a.instances);assert.equal(z.geometryTransformSignature,a.geometryTransformSignature);}else{console.log('Comparación exterior incluye modificación autorizada R13; no atribuir cambios de geometría a Fase 1.');}
 await after.locator('#senati-contact-visual').evaluate(el=>{el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));});
 const ao=await measure(after,'despues-gtao');
 return {baseline,head:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),method:'Chromium headless SwiftShader, exterior, mismo encuadre, alto, DPR 1, AO desactivado para comparación, 5 s de rAF tras calentamiento; tercera muestra con GTAO; no es GPU del usuario',before:a,after:z,afterGTAO:ao};
}
