import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
// Activación explícita: el modo directo sigue disponible para equipos modestos.
export class CampusPipeline{
 constructor(renderer,scene,camera){
  const size=renderer.getSize(new THREE.Vector2());
  const target=new THREE.WebGLRenderTarget(Math.max(1,size.x),Math.max(1,size.y),{type:THREE.HalfFloatType,depthBuffer:true,samples:Math.min(4,renderer.capabilities.maxSamples||0)});
  this.composer=new EffectComposer(renderer,target);
  this.renderPass=new RenderPass(scene,camera);
  this.ao=new GTAOPass(scene,camera,Math.max(1,size.x),Math.max(1,size.y));
  this.ao.output=GTAOPass.OUTPUT.Default;this.ao.blendIntensity=.46;
  this.ao.updateGtaoMaterial({radius:.52,distanceExponent:1.45,thickness:.19,distanceFallOff:1,samples:8,screenSpaceRadius:false});
  this.bloom=new UnrealBloomPass(size,.065,.26,1.35);
  this.grade=new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float y=dot(c.rgb,vec3(.2126,.7152,.0722));vec3 rgb=mix(vec3(y),c.rgb,1.07);rgb=max(vec3(0.),rgb*vec3(1.015,1.0,.985));gl_FragColor=vec4(rgb,c.a);}'});
  this.output=new OutputPass();
  for(const pass of [this.renderPass,this.ao,this.bloom,this.grade,this.output])this.composer.addPass(pass);
  this.size=new THREE.Vector2();this.ratio=0;
 }
 render(renderer,scene,camera,{ao=true,bloom=true,msaa=2,aoScale=.5}={}){
  const v=renderer.getSize(new THREE.Vector2()),ratio=renderer.getPixelRatio();
  const samples=Math.min(msaa,renderer.capabilities.maxSamples||0);if(this.composer.renderTarget1.samples!==samples){this.composer.renderTarget1.samples=samples;this.composer.renderTarget2.samples=samples;this.composer.renderTarget1.dispose();this.composer.renderTarget2.dispose();this.ratio=0;}if(!v.equals(this.size)||this.ratio!==ratio||this.aoScale!==aoScale){this.aoScale=aoScale;this.size.copy(v);this.ratio=ratio;this.composer.setPixelRatio(ratio);this.composer.setSize(v.x,v.y);this.ao.setSize(Math.max(1,Math.floor(v.x*ratio*aoScale)),Math.max(1,Math.floor(v.y*ratio*aoScale)));}
  this.renderPass.scene=scene;this.renderPass.camera=camera;this.ao.scene=scene;this.ao.camera=camera;
  this.ao.enabled=ao;this.bloom.enabled=bloom;
  // El domo y las superficies translúcidas no deben escribir normales opacas en el GTAO.
  // Se conserva el render de color: ocultarlas solo durante la pasada de oclusión.
  const hidden=[],original=this.ao.render;
  this.ao.render=function(...args){
   scene.traverseVisible(o=>{if(o.isMesh&&(o.name==='Cielo atmosférico · solo visual'||(Array.isArray(o.material)?o.material.some(m=>m.transparent||m.alphaTest>0):o.material?.transparent||o.material?.alphaTest>0)||o.userData.visualOnly)){hidden.push(o);o.visible=false;}});
   try{return original.apply(this,args);}finally{for(const o of hidden)o.visible=true;hidden.length=0;}
  };
  try{this.composer.render();}finally{this.ao.render=original;}
 }
 dispose(){for(const pass of [this.renderPass,this.ao,this.bloom,this.grade,this.output])pass.dispose?.();this.composer.dispose();}
}
