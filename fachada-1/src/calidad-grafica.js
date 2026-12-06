/** Fase 2: render compartido, sin modificar geometría, colisiones o colores base. */
import * as THREE from 'three';
import {animateCycle,createRain,createAmbientMotes,climateValues,blendClimate,paintClimate} from './game-ambience.js';
import {makeIBL,setCampusSky,configureSun} from './campus-lighting.js';
import {CampusPipeline} from './campus-pipeline.js';
import {ContactPost} from './contact-post.js';

import {materialKind,applySurface} from './surface-pbr.js';
import {enhanceV20Mesh} from './v20-visual-adapter.js';
// El modo cinematográfico sustituye el filtro aproximado por GTAO real.
import {QUALITY_PRESETS,normalizeQuality,renderScale,nextAdaptive,LIGHTING,normalizeOverrides,visualFeatures,photoOptions,renderPath,frameSummary,GRAPHICS_REVISION} from './graphics-core.js';
export {QUALITY_PRESETS,normalizeQuality,GRAPHICS_REVISION};
const KEY='senati3d.calidad-grafica',AUTO='senati3d.resolucion-adaptativa',AO='senati3d.contacto-visual';
const states=new WeakMap();const OVERRIDES='senati3d.visual-fase1';
function loadOverrides(){try{return normalizeOverrides(JSON.parse(stored(OVERRIDES,'{}')));}catch{return {};}}
export function getVisualSettings(renderer){const s=stateFor(renderer);return {...s.features};}
export function setVisualFeature(renderer,key,value){const s=stateFor(renderer);s.overrides=normalizeOverrides({...s.overrides,[key]:value});s.features=visualFeatures(s.key,s.overrides);save(OVERRIDES,JSON.stringify(s.overrides));if(s.context)applyGraphicsQuality(s.context,s.key,{persist:false});return {...s.features};}
export function resetVisualFeatures(renderer){const s=stateFor(renderer);s.overrides={};save(OVERRIDES,'{}');if(s.context)applyGraphicsQuality(s.context,s.key,{persist:false});return {...s.features};}
export function setPhotoVisual(renderer,options=null){stateFor(renderer).photo=options?photoOptions(options):null;}
export function enableInteriorLighting(renderer,isInside){stateFor(renderer).interior=typeof isInside==='function'?isInside:()=>!!isInside;}
export function recommendedQuality({mobile=false}={}){return mobile?'equilibrado':'alto';}
function stored(key,fallback){try{return localStorage.getItem(key)??fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem(key,value);}catch{}}
export function getQuality(){return normalizeQuality(stored(KEY,recommendedQuality({mobile:window.innerWidth<750||!!window.matchMedia?.('(pointer: coarse)').matches}))); }
export function getAdaptive(){return stored(AUTO,'true')==='true';}
export function getContact(){const o=loadOverrides();return o.ao??visualFeatures(getQuality()).ao;}
export function setContact(renderer,value){const s=stateFor(renderer);s.overrides={...s.overrides,ao:!!value,...(value?{post:true}:{})};s.features=visualFeatures(s.key,s.overrides);s.postFailed=false;s.contactFailed=false;save(OVERRIDES,JSON.stringify(s.overrides));}
function stateFor(renderer){
 if(!states.has(renderer))states.set(renderer,{key:'alto',adaptive:1,auto:getAdaptive(),frame:0,start:0,count:0,fps:0,lastScan:-Infinity,materialState:new WeakMap(),overrides:loadOverrides(),features:visualFeatures('alto',loadOverrides()),contact:getContact(),post:null,postFailed:false,environment:null,climate:'day',context:null,lastDpr:0});
 return states.get(renderer);
}
function setResolution(renderer,state){
 const size=renderer.getSize(new THREE.Vector2());
 const ratio=renderScale(QUALITY_PRESETS[state.key],window.devicePixelRatio||1,size.x,size.y,state.auto?state.adaptive:1)*state.features.resolution;
 const actualRatio=Math.max(.55,ratio);
 if(Math.abs(actualRatio-renderer.getPixelRatio())>.015)renderer.setPixelRatio(actualRatio);
 state.lastDpr=actualRatio;
}
function makeEnvironment(renderer,state,scene){
 const key=state.preview?'preview':'campus';state.environments??={};
 if(!state.environments[key]){
  try{state.environments[key]=makeIBL(renderer,state.preview);}catch(error){console.warn('IBL no disponible',error);}
 }
 state.environment=state.environments[key]??null;
}
function refineMaterials(renderer,state,scene){
 const preset=QUALITY_PRESETS[state.key],max=renderer.capabilities.getMaxAnisotropy(),seen=new Set(),textures=new Set();
 scene.traverseVisible(obj=>{
   if(!obj.isMesh||!obj.material)return;
   enhanceV20Mesh(obj);
   for(const mat of Array.isArray(obj.material)?obj.material:[obj.material]){
     if(!mat||seen.has(mat))continue;seen.add(mat);
     const kind=materialKind(mat);let old=state.materialState.get(mat);
     if(mat.userData?.senatiAuthored){if(!old){old={authored:true,normalMap:mat.normalMap,roughnessMap:mat.roughnessMap,aoMap:mat.aoMap,bumpMap:mat.bumpMap,roughness:mat.roughness};state.materialState.set(mat,old);}const n=preset.bump?old.normalMap:null,r=preset.bump?old.roughnessMap:null,ao=preset.bump?old.aoMap:null,bump=preset.bump?old.bumpMap:null;if(mat.normalMap!==n||mat.roughnessMap!==r||mat.aoMap!==ao||mat.bumpMap!==bump){mat.normalMap=n;mat.roughnessMap=r;mat.aoMap=ao;mat.bumpMap=bump;mat.roughness=old.roughness;mat.needsUpdate=true;}}
     if(kind&&!old){old={kind,normalMap:mat.normalMap,roughnessMap:mat.roughnessMap,normalScale:mat.normalScale.clone(),roughness:mat.roughness};state.materialState.set(mat,old);}
     if(old&&!old.authored)applySurface(mat,old.kind,preset.bump,old);
     for(const key of ['map','normalMap','roughnessMap','bumpMap','aoMap']){
       const tex=mat[key];if(!tex||tex.isRenderTargetTexture||textures.has(tex))continue;textures.add(tex);
       const a=Math.min(max,preset.anisotropy);if(tex.anisotropy!==a){tex.anisotropy=a;tex.needsUpdate=true;}
     }
   }
 });
}
export function applyVisualClimate(context,mode='day'){
 const {renderer,scene}=context,state=stateFor(renderer),key=Object.hasOwn(LIGHTING,mode)?mode:'day';state.climate=key;state.autoClimate=mode==='auto';state.climateContext=context;state.cycleStart=performance.now();state.lastClimate=-Infinity;
 setCampusSky(scene,state,key,state.preview);state.environmentBase=QUALITY_PRESETS[state.key].environment;
 const target=climateValues(key);if(state.currentClimate&&!state.preview&&!state.autoClimate)state.climateTransition={from:state.currentClimate,to:target,start:performance.now()};else {state.climateTransition=null;paintClimate(context,state,target);}
 renderer.shadowMap.needsUpdate=true;
}
export function applyGraphicsQuality(context,value,{persist=true}={}){
 const {renderer,sun,scene,shadowRadius=54}=context,key=normalizeQuality(value),preset=QUALITY_PRESETS[key],state=stateFor(renderer);
 state.context=context;state.key=key;state.adaptive=1;renderer.userData??={};renderer.userData.graphicsRevision=GRAPHICS_REVISION;state.lastScan=-Infinity;state.preview=shadowRadius<10;state.features=visualFeatures(key,state.overrides);state.postFailed=false;state.contactFailed=false;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=preset.exposure;
 renderer.shadowMap.enabled=state.features.shadows;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
 if(sun){
  sun.castShadow=state.features.shadows;const max=renderer.capabilities.maxTextureSize||4096;
  const size=Math.max(512,Math.min(preset.shadow,max));
  if(sun.shadow.mapSize.x!==size||sun.shadow.mapSize.y!==size){sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(size,size);}
  configureSun(sun,state.preview,shadowRadius);
  sun.shadow.needsUpdate=true;
 }
 if(state.features.reflections)makeEnvironment(renderer,state,scene);
 scene.environment=state.features.reflections?state.environment?.texture??null:null;
 setCampusSky(scene,state,state.climate,state.preview);
 state.environmentBase=preset.environment;scene.environmentIntensity=preset.environment*(state.currentClimate?.environment??LIGHTING[state.climate].environment);
 setResolution(renderer,state);renderer.shadowMap.needsUpdate=true;if(persist)save(KEY,key);for(const fn of state.controlSync||[])fn();
 return key;
}
export function setAdaptiveResolution(renderer,value){
 const state=stateFor(renderer);state.auto=!!value;state.adaptive=1;save(AUTO,String(state.auto));setResolution(renderer,state);
}
export function enableWorldWeather(renderer,scene,outside){const s=stateFor(renderer);s.weatherOutside=outside;s.weatherScene=scene;}
export function renderEnhanced(renderer,scene,camera){
 const s=stateFor(renderer),now=performance.now(),p=QUALITY_PRESETS[s.key];
 const elapsed=now-(s.lastWeatherFrame??now),dt=Math.min(.05,Math.max(0,elapsed/1000));s.lastWeatherFrame=now;s.samples??=[];if(elapsed>0&&elapsed<10000&&document.visibilityState!=='hidden'){s.samples.push(elapsed);if(s.samples.length>180)s.samples.shift();}
 if(s.sky?.visible&&s.sky.material.uniforms.time)s.sky.material.uniforms.time.value=now/1000;
 if(s.climateContext){const interior=!s.preview&&s.interior?.()===true?1:0;s.interiorBlend=(s.interiorBlend||0)+(interior-(s.interiorBlend||0))*Math.min(1,dt*3);if(now-s.lastClimate>=80){if(s.autoClimate&&!s.preview)animateCycle(s.climateContext,s,(now-s.cycleStart)/1000);else if(s.climateTransition){const t=Math.min(1,(now-s.climateTransition.start)/1400);paintClimate(s.climateContext,s,blendClimate(s.climateTransition.from,s.climateTransition.to,t*t*(3-2*t)));if(t===1)s.climateTransition=null;}else if(s.interior&&s.currentClimate&&Math.abs((s.lastInteriorBlend??-1)-s.interiorBlend)>.005){paintClimate(s.climateContext,s,s.currentClimate);s.lastInteriorBlend=s.interiorBlend;}s.lastClimate=now;}}
 const raining=s.climate==='rain'&&!s.autoClimate&&!s.preview&&s.weatherScene===scene&&s.weatherOutside?.()&&s.features.particles>0&&!s.photo?.hideParticles;
 if(raining&&!s.rain){s.rain=createRain();scene.add(s.rain.mesh);}
 if(s.rain){s.rain.mesh.visible=!!raining;if(raining)s.rain.update(dt,camera.position,s.features.particles);}
 const motes=!raining&&!s.preview&&s.weatherScene===scene&&s.weatherOutside?.()&&s.features.particles>0&&!s.photo?.hideParticles;if(motes&&!s.motes){s.motes=createAmbientMotes();scene.add(s.motes.mesh);}if(s.motes){s.motes.mesh.visible=!!motes;if(motes)s.motes.update(now,camera.position,Math.ceil(s.features.particles/5));}
 if(!s.start)s.start=now;s.count++;s.frame++;
 if(now-s.start>=2000){
  s.fps=Math.round(s.count*1000/(now-s.start));s.count=0;s.start=now;
  if(s.auto&&document.visibilityState!=='hidden'){s.adaptive=nextAdaptive(s.adaptive,s.fps);setResolution(renderer,s);}
  if(s.stats){const buf=renderer.getDrawingBufferSize(new THREE.Vector2()),sample=frameSummary(s.samples);s.stats.textContent=s.fps+' FPS · '+buf.x+' × '+buf.y+' px · escala '+Math.round(s.adaptive*100)+'% · p95 '+(sample?sample.p95Ms.toFixed(1)+' ms':'—')+' · '+(s.activePath||'direct');}
 }
 if(now-s.lastScan>=3500){refineMaterials(renderer,s,scene);setResolution(renderer,s);s.lastScan=now;}
 const shadowEvery=s.auto&&s.adaptive<.8?Math.max(2,p.shadowEvery):p.shadowEvery;
 if(renderer.shadowMap.enabled&&s.frame%shadowEvery===0)renderer.shadowMap.needsUpdate=true;
 const path=renderPath({...s.features,adaptive:s.adaptive,preview:s.preview,failed:s.postFailed,perspective:camera.isPerspectiveCamera});s.activePath=path;
 const exposure=renderer.toneMappingExposure,fov=camera.fov;
 if(s.photo){renderer.toneMappingExposure=exposure*s.photo.exposure;if(camera.isPerspectiveCamera){camera.fov=s.photo.fov;camera.updateProjectionMatrix();}}
 let contact=false;
 try{
  if(path==='composer'){try{if(!s.post)s.post=new CampusPipeline(renderer,scene,camera);s.post.render(renderer,scene,camera,{ao:s.features.ao,bloom:s.features.bloom,msaa:p.msaa,aoScale:s.key==='ultra'?.65:.45});contact=s.features.ao;}catch(error){s.postFailed=true;s.post?.dispose();s.post=null;console.warn('GTAO no disponible; ruta alternativa:',error);renderer.setRenderTarget(null);renderer.render(scene,camera);s.activePath='direct';}}
  else if(path==='contact'&&!s.contactFailed){try{s.contactPost??=new ContactPost();s.contactPost.render(renderer,scene,camera);contact=true;}catch(error){s.contactFailed=true;s.contactPost?.dispose();s.contactPost=null;console.warn('Contacto no disponible:',error);renderer.setRenderTarget(null);renderer.render(scene,camera);s.activePath='direct';}}
  else{renderer.render(scene,camera);s.activePath='direct';}
 }finally{if(s.photo){renderer.toneMappingExposure=exposure;if(camera.isPerspectiveCamera){camera.fov=fov;camera.updateProjectionMatrix();}}}
 return {fps:s.fps,scale:s.lastDpr,adaptive:s.adaptive,contact,quality:s.key,features:{...s.features},path:s.activePath,frameTimes:frameSummary(s.samples),calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
}

export function mountGraphicsQuality({container,renderer,sun,scene,shadowRadius=54,onChange}){
 const context={renderer,sun,scene,shadowRadius};let current=getQuality();
 const field=document.createElement('label');field.className='graphics-quality-control';field.htmlFor='senati-graphics-quality';
 const title=document.createElement('span');title.className='graphics-quality-title';title.textContent='Calidad visual · FASE 1 R40';
 const select=document.createElement('select');select.id='senati-graphics-quality';select.setAttribute('aria-label','Calidad gráfica del escenario 3D');
 for(const [id,preset] of Object.entries(QUALITY_PRESETS)){const option=document.createElement('option');option.value=id;option.textContent=preset.label;select.append(option);}
 const caption=document.createElement('small');caption.className='graphics-quality-caption';caption.textContent='Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.';
 const autoLabel=document.createElement('label');autoLabel.style.cssText='display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px';const auto=document.createElement('input');auto.type='checkbox';auto.checked=getAdaptive();autoLabel.append(auto,document.createTextNode('Resolución adaptativa · objetivo 60 FPS'));
 const contactLabel=document.createElement('label');contactLabel.style.cssText=autoLabel.style.cssText;const contact=document.createElement('input');contact.type='checkbox';contact.checked=getContact();contact.id='senati-contact-visual';contactLabel.append(contact,document.createTextNode('Oclusión ambiental · GTAO / contacto adaptativo'));
 const stats=document.createElement('small');stats.className='graphics-quality-caption';stats.textContent='Midiendo FPS · objetivo 60';stateFor(renderer).stats=stats;
 field.append(title,select,caption,stats);if(container){container.append(field,autoLabel,contactLabel);mountVisualControls(container,renderer,{excludeAO:true});}
 contact.addEventListener('change',()=>setContact(renderer,contact.checked));
 const apply=value=>{current=applyGraphicsQuality(context,value);select.value=current;contact.checked=stateFor(renderer).features.ao;if(onChange)onChange(current);return current;};
 select.addEventListener('change',()=>apply(select.value));auto.addEventListener('change',()=>setAdaptiveResolution(renderer,auto.checked));apply(current);
 return {select,apply,get value(){return current;}};
}
/** Dibujo procedural de baldosas sin recursos externos, compartido por las losas. */
let sharedFloorMap=null;
export function createPolishedFloorTexture(){
  if(typeof document==='undefined')return null;
  // Reusar un solo mapa GPU al recrear escenas, evita duplicar texturas por planta.
  if(sharedFloorMap)return sharedFloorMap;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  ctx.fillStyle='#e8edf3';ctx.fillRect(0,0,256,256);
  // Piezas cuadradas con juntas discretas: acabado limpio estilo videojuego.
  for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){
    ctx.fillStyle=((x+y)/64)%2===0?'#e7ebf0':'#edf1f5';
    ctx.fillRect(x+2,y+2,60,60);
    ctx.fillStyle='rgba(255,255,255,0.17)';
    ctx.fillRect(x+3,y+3,58,2);
  }
  ctx.strokeStyle='rgba(74,97,123,.19)';ctx.lineWidth=2;
  for(let k=0;k<=256;k+=64){
    ctx.beginPath();ctx.moveTo(k,0);ctx.lineTo(k,256);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,k);ctx.lineTo(256,k);ctx.stroke();
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.repeat.set(5,5);
  map.anisotropy=8;
  sharedFloorMap=map;
  return sharedFloorMap;
}

export function mountVisualControls(container,renderer,{excludeAO=false}={}){
 const wrap=document.createElement('details');wrap.className='graphics-quality-control';const summary=document.createElement('summary');summary.textContent='Ajustes gráficos avanzados';wrap.append(summary);const controls=[];
 for(const [key,title] of [['shadows','Sombras dinámicas'],['reflections','Reflejos ambientales'],['particles','Partículas y lluvia'],['post','Posprocesamiento'],['ao','Oclusión ambiental'],['bloom','Brillo suave']]){if(key==='ao'&&excludeAO)continue;const label=document.createElement('label'),input=document.createElement('input');label.style.cssText='display:flex;gap:7px;align-items:center;font-size:11px';input.type='checkbox';input.onchange=()=>setVisualFeature(renderer,key,input.checked);label.append(input,document.createTextNode(title));wrap.append(label);controls.push(()=>{input.checked=!!getVisualSettings(renderer)[key];});}
 for(const [key,title,min,max,step] of [['resolution','Escala manual',.65,1,.05],['cycle','Duración ciclo (s)',60,1800,60]]){const label=document.createElement('label'),input=document.createElement('input'),out=document.createElement('small');label.textContent=title;input.type='range';input.min=min;input.max=max;input.step=step;input.oninput=()=>{out.textContent=input.value;};input.onchange=()=>setVisualFeature(renderer,key,Number(input.value));label.append(input,out);wrap.append(label);controls.push(()=>{input.value=getVisualSettings(renderer)[key];out.textContent=input.value;});}
 const reset=document.createElement('button');reset.type='button';reset.textContent='Restaurar valores del perfil';reset.onclick=()=>{resetVisualFeatures(renderer);sync();};wrap.append(reset);const sync=()=>controls.forEach(fn=>fn());(stateFor(renderer).controlSync??=[]).push(sync);wrap.addEventListener('toggle',sync);wrap.addEventListener('focusin',sync);container.append(wrap);sync();return wrap;
}
