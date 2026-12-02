import * as THREE from 'three';
import {Sky} from 'three/addons/objects/Sky.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export const SUN_DIRECTION=new THREE.Vector3(-Math.cos(50*Math.PI/180)*Math.sin(35*Math.PI/180),Math.sin(50*Math.PI/180),Math.cos(50*Math.PI/180)*Math.cos(35*Math.PI/180)).normalize();
let hdr=null;
export function proceduralHDR(){
 if(hdr)return hdr;
 const w=512,h=256,data=new Float32Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=(x+.5)/w,v=(y+.5)/h,theta=Math.PI*v,phi=(u-.5)*2*Math.PI;
  const dy=Math.cos(theta),dx=Math.sin(theta)*Math.cos(phi),dz=Math.sin(theta)*Math.sin(phi),horizon=Math.exp(-Math.abs(dy)*5);
  const dot=Math.max(0,dx*SUN_DIRECTION.x+dy*SUN_DIRECTION.y+dz*SUN_DIRECTION.z),sun=24*Math.pow(dot,1800)+1.7*Math.pow(dot,48);
  const i=(y*w+x)*4;const sky=dy>0;
  data.set([ (sky?.32+.42*horizon:.19)+sun,(sky?.57+.26*horizon:.17)+sun*.89,(sky?.98+.04*horizon:.14)+sun*.73,1],i);
 }
 hdr=new THREE.DataTexture(data,w,h,THREE.RGBAFormat,THREE.FloatType);
 hdr.mapping=THREE.EquirectangularReflectionMapping;hdr.colorSpace=THREE.LinearSRGBColorSpace;hdr.minFilter=hdr.magFilter=THREE.LinearFilter;hdr.needsUpdate=true;return hdr;
}
export function makeIBL(renderer,preview=false){
 const pmrem=new THREE.PMREMGenerator(renderer);let room;
 try{if(preview){room=new RoomEnvironment();return pmrem.fromScene(room,.05);}return pmrem.fromEquirectangular(proceduralHDR());}
 finally{room?.dispose();pmrem.dispose();}
}
export function setCampusSky(scene,state,mode,preview=false){
 if(!state.sky){
  const sky=new Sky();sky.name='Cielo atmosférico · solo visual';sky.scale.setScalar(450);sky.material.depthWrite=false;sky.material.fog=false;sky.frustumCulled=false;sky.renderOrder=-1000;
  const u=sky.material.uniforms;u.turbidity.value=2.2;u.rayleigh.value=1.1;u.mieCoefficient.value=.005;u.mieDirectionalG.value=.8;u.sunPosition.value.copy(SUN_DIRECTION);scene.add(sky);state.sky=sky;
 }
 state.sky.visible=mode==='day'&&!preview;
 if(!preview){if(!scene.fog?.isFogExp2)scene.fog=new THREE.FogExp2(0xcfe0f5,.0028);scene.fog.density=mode==='rain'?.008:mode==='night'?.0035:.0028;scene.fog.color.set(mode==='day'?0xcfe0f5:scene.background);}
}
export function configureSun(sun,preview,radius){
 if(!sun)return;
 if(preview){sun.position.set(5,8,6);sun.target.position.set(0,0,0);}
 else{sun.position.copy(SUN_DIRECTION).multiplyScalar(65);sun.target.position.set(0,0,0);}
 sun.target.updateMatrixWorld();
 const c=sun.shadow.camera;
 Object.assign(c,preview?{left:-radius,right:radius,top:radius,bottom:-radius,near:.2,far:35}:{left:-34,right:34,top:28,bottom:-28,near:1,far:110});c.updateProjectionMatrix();
 sun.shadow.bias=-.0003;sun.shadow.normalBias=.025;sun.shadow.radius=2;sun.shadow.needsUpdate=true;
}
