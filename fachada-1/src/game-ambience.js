import * as THREE from 'three';
import {LIGHTING} from './graphics-core.js';
export const CYCLE_SECONDS=360;
export function cycleFrame(seconds,period=CYCLE_SECONDS){period=Math.max(60,Number(period)||CYCLE_SECONDS);const phase=((seconds%period)+period)%period/period*4,i=Math.floor(phase),f=phase-i;const names=['day','sunset','night','sunset'];return {from:names[i],to:names[(i+1)%4],mix:f*f*(3-2*f)};}
export const palettes={rain:['#60788d','#adbfce','#c0cbd3'],day:['#438fdc','#cbe4fa','#f1f6fa'],sunset:['#7967ab','#f3bb83','#ffe0b3'],night:['#111c43','#263f66','#667c9b']};
export function climateValues(key){const p=LIGHTING[key]||LIGHTING.day;return {...p,hemiColor:key==='night'?0xaac6f8:0xb5d6ff,palette:palettes[key]||palettes.day,night:key==='night'?1:0,cloudAmount:key==='rain'?.96:key==='night'?.27:.69};}
export function blendClimate(a,b,mix){const lerp=(x,y)=>x+(y-x)*mix,color=(x,y)=>new THREE.Color(x).lerp(new THREE.Color(y),mix);const out={};for(const k of ['hemi','sun','fill','environment','night','cloudAmount'])out[k]=lerp(a[k],b[k]);for(const k of ['sky','ground','hemiColor','sunColor'])out[k]=color(a[k],b[k]);out.palette=a.palette.map((c,i)=>color(c,b.palette[i]));return out;}
export function paintClimate(context,state,value){const {scene,hemi,sun,fill}=context;state.currentClimate=value;
 if(scene.background?.isColor)scene.background.set(value.sky);else scene.background=new THREE.Color(value.sky);scene.fog?.color.copy(scene.background);
 const blend=state.preview?0:state.interiorBlend||0;
 if(hemi){hemi.intensity=THREE.MathUtils.lerp(value.hemi,Math.max(.85,value.hemi*.86),blend);hemi.groundColor.set(value.ground).lerp(new THREE.Color('#c2b6a3'),blend*.38);hemi.color.set(value.hemiColor).lerp(new THREE.Color('#fff0d8'),blend*.40);}
 if(sun){sun.color.set(value.sunColor);sun.intensity=value.sun*(1-.42*blend);}
 if(fill)fill.intensity=value.fill+.24*blend;
 scene.environmentIntensity=state.environmentBase*value.environment*(1-.26*blend);
 if(scene.fog?.isFogExp2)scene.fog.density=THREE.MathUtils.lerp(.0018+value.night*.0012+(value.cloudAmount>.9?.002:0),.0006,blend);
 if(state.sky){state.sky.visible=!state.preview;const u=state.sky.material.uniforms;for(const [i,k] of ['zenith','horizon','cloud'].entries())u[k].value.set(value.palette[i]);u.night.value=value.night;u.cloudAmount.value=value.cloudAmount;}
}
export function animateCycle(context,state,seconds){const {from,to,mix}=cycleFrame(seconds,state.features?.cycle);paintClimate(context,state,blendClimate(climateValues(from),climateValues(to),mix));}
export function createRain(count=320){
 const geometry=new THREE.BufferGeometry(),positions=new Float32Array(count*6),drops=[];
 let seed=71;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<count;i++)drops.push([(rand()-.5)*24,rand()*12,(rand()-.5)*24,7+rand()*4]);
 geometry.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));geometry.setDrawRange(0,count*2);
 const material=new THREE.LineBasicMaterial({color:0xb7dbff,transparent:true,opacity:.28,depthWrite:false});
 const mesh=new THREE.LineSegments(geometry,material);mesh.name='Lluvia visual de sesión';mesh.frustumCulled=false;mesh.visible=false;mesh.userData.visualOnly=true;
 return {mesh,update(dt,origin,limit=count){mesh.position.set(origin.x,origin.y-3,origin.z);const n=Math.min(count,limit);geometry.setDrawRange(0,n*2);for(let i=0;i<n;i++){const d=drops[i];d[1]-=d[3]*Math.min(.05,Math.max(0,dt));if(d[1]<0)d[1]+=12;const k=i*6;positions.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],k);}geometry.attributes.position.needsUpdate=true;},dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();}};
}

export function createAmbientMotes(count=64){const geometry=new THREE.BufferGeometry(),data=new Float32Array(count*3);for(let i=0;i<count;i++){const t=i*2.399963,r=4+(i%17)*.78;data.set([Math.cos(t)*r,(i%11)*.6,Math.sin(t)*r],i*3);}geometry.setAttribute('position',new THREE.BufferAttribute(data,3));const material=new THREE.PointsMaterial({color:0xffe3b0,size:.045,transparent:true,opacity:.28,depthWrite:false,sizeAttenuation:true});const mesh=new THREE.Points(geometry,material);mesh.name='Partículas ambientales · solo visual';mesh.userData.visualOnly=true;mesh.frustumCulled=false;mesh.visible=false;return {mesh,update(now,origin,limit){mesh.position.set(origin.x,origin.y-3+Math.sin(now*.0004)*.4,origin.z);mesh.rotation.y=now*.000035;geometry.setDrawRange(0,Math.min(count,limit));}};}
