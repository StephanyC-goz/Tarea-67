import * as THREE from 'three';
import {LIGHTING} from './graphics-core.js';
export const CYCLE_SECONDS=360;
export function cycleFrame(seconds){const phase=((seconds%CYCLE_SECONDS)+CYCLE_SECONDS)%CYCLE_SECONDS/CYCLE_SECONDS*4,i=Math.floor(phase),f=phase-i;const names=['day','sunset','night','sunset'];return {from:names[i],to:names[(i+1)%4],mix:f*f*(3-2*f)};}
const palettes={day:['#4b9cec','#d3edff','#f4f9ff'],sunset:['#7967ab','#f3bb83','#ffe0b3'],night:['#111c43','#263f66','#667c9b']};
export function animateCycle(context,state,seconds){
 const {from,to,mix}=cycleFrame(seconds),a=LIGHTING[from],b=LIGHTING[to],{scene,hemi,sun,fill}=context;
 const color=(x,y)=>new THREE.Color(x).lerp(new THREE.Color(y),mix),lerp=(x,y)=>x+(y-x)*mix;
 scene.background?.copy?.(color(a.sky,b.sky));scene.fog?.color.copy(scene.background);
 if(hemi){hemi.intensity=lerp(a.hemi,b.hemi);hemi.groundColor.copy(color(a.ground,b.ground));hemi.color.copy(color(from==='night'?0xaac6f8:0xb5d6ff,to==='night'?0xaac6f8:0xb5d6ff));}
 if(sun){sun.color.copy(color(a.sunColor,b.sunColor));sun.intensity=lerp(a.sun,b.sun);}
 if(fill)fill.intensity=lerp(a.fill,b.fill);
 scene.environmentIntensity=state.environmentBase*lerp(a.environment,b.environment);
 if(state.sky){state.sky.visible=true;const u=state.sky.material.uniforms;for(const [i,k] of ['zenith','horizon','cloud'].entries())u[k].value.copy(color(palettes[from][i],palettes[to][i]));}
}
export function createRain(count=320){
 const geometry=new THREE.BufferGeometry(),positions=new Float32Array(count*6),drops=[];
 let seed=71;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<count;i++)drops.push([(rand()-.5)*24,rand()*12,(rand()-.5)*24,7+rand()*4]);
 geometry.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));geometry.setDrawRange(0,count*2);
 const material=new THREE.LineBasicMaterial({color:0xb7dbff,transparent:true,opacity:.28,depthWrite:false});
 const mesh=new THREE.LineSegments(geometry,material);mesh.name='Lluvia visual de sesión';mesh.frustumCulled=false;mesh.visible=false;mesh.userData.visualOnly=true;
 return {mesh,update(dt,origin,limit=count){mesh.position.set(origin.x,origin.y-3,origin.z);const n=Math.min(count,limit);geometry.setDrawRange(0,n*2);for(let i=0;i<n;i++){const d=drops[i];d[1]-=d[3]*Math.min(.05,Math.max(0,dt));if(d[1]<0)d[1]+=12;const k=i*6;positions.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],k);}geometry.attributes.position.needsUpdate=true;},dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();}};
}
