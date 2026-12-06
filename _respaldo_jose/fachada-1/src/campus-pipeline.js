import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
// Activación explícita: el modo directo sigue disponible para equipos modestos.
export class CampusPipeline{
 constructor(renderer,scene,camera){
  const size=renderer.getSize(new THREE.Vector2());
  const target=new THREE.WebGLRenderTarget(Math.max(1,size.x),Math.max(1,size.y),{type:THREE.HalfFloatType,depthBuffer:true,samples:Math.min(4,renderer.capabilities.maxSamples||0)});
  this.composer=new EffectComposer(renderer,target);
  this.renderPass=new RenderPass(scene,camera);
  this.ao=new GTAOPass(scene,camera,Math.max(1,size.x),Math.max(1,size.y));
  this.ao.output=GTAOPass.OUTPUT.Default;this.ao.blendIntensity=.55;
  this.ao.updateGtaoMaterial({radius:.38,distanceExponent:1.5,thickness:.35,distanceFallOff:1,samples:8,screenSpaceRadius:false});
  this.bloom=new UnrealBloomPass(size,.15,.22,.92);
  this.output=new OutputPass();
  for(const pass of [this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(pass);
  this.size=new THREE.Vector2();this.ratio=0;
 }
 render(renderer,scene,camera,{ao=true,bloom=true}={}){
  const v=renderer.getSize(new THREE.Vector2()),ratio=renderer.getPixelRatio();
  if(!v.equals(this.size)||this.ratio!==ratio){this.size.copy(v);this.ratio=ratio;this.composer.setPixelRatio(ratio);this.composer.setSize(v.x,v.y);this.ao.setSize(Math.max(1,Math.floor(v.x*ratio*.5)),Math.max(1,Math.floor(v.y*ratio*.5)));}
  this.renderPass.scene=scene;this.renderPass.camera=camera;this.ao.scene=scene;this.ao.camera=camera;
  this.ao.enabled=ao;this.bloom.enabled=bloom;
  // El domo y las superficies translúcidas no deben escribir normales opacas en el GTAO.
  // Se conserva el render de color: ocultarlas solo durante la pasada de oclusión.
  const hidden=[],original=this.ao.render;
  this.ao.render=function(...args){
   scene.traverseVisible(o=>{if(o.isMesh&&(o.name==='Cielo atmosférico · solo visual'||o.material?.transparent||o.material?.alphaTest>0)){hidden.push(o);o.visible=false;}});
   try{return original.apply(this,args);}finally{for(const o of hidden)o.visible=true;hidden.length=0;}
  };
  try{this.composer.render();}finally{this.ao.render=original;}
 }
 dispose(){for(const pass of [this.renderPass,this.ao,this.bloom,this.output])pass.dispose?.();this.composer.dispose();}
}
