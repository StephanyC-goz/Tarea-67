import * as THREE from 'three';
// Cielo original generado por GPU; no incorpora ninguna malla del edificio.
export function createGameSky(){
 const material=new THREE.ShaderMaterial({
  uniforms:{zenith:{value:new THREE.Color('#4b9cec')},horizon:{value:new THREE.Color('#d3edff')},cloud:{value:new THREE.Color('#f4f9ff')},time:{value:0},night:{value:0},cloudAmount:{value:.7}},
  vertexShader:`varying vec3 vDirection;
   void main(){vDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_Position.z=gl_Position.w;}`,
  fragmentShader:`varying vec3 vDirection;uniform vec3 zenith;uniform vec3 horizon;uniform vec3 cloud;uniform float time,night,cloudAmount;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
   void main(){vec3 d=normalize(vDirection);float y=max(d.y,0.0);
   vec3 color=mix(horizon,zenith,pow(y,0.55));
   vec2 p=d.xz/max(0.18,d.y+0.28)*3.0+vec2(time*0.018,time*0.006);
   float n=noise(p)*0.55+noise(p*2.1+13.0)*0.28+noise(p*4.3)*0.17;
   float clouds=smoothstep(0.53,0.75,n)*smoothstep(0.02,0.20,d.y)*cloudAmount;
   color=mix(color,cloud,clouds);vec2 starCell=floor(d.xz/max(.12,d.y+.14)*155.);float stars=step(.996,hash(starCell))*smoothstep(.2,.7,d.y)*night; color+=vec3(.62,.74,1.)*stars*(1.-clouds);
   gl_FragColor=vec4(color,1.0);
   #include <colorspace_fragment>
   }`,
  side:THREE.BackSide,depthWrite:false,depthTest:false,toneMapped:false,fog:false
 });
 const sky=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),material);
 sky.name='Cielo atmosférico · solo visual';sky.scale.setScalar(450);sky.frustumCulled=false;sky.renderOrder=-1000;
 sky.userData.visualRevision='R6.1-CAMPUS';return sky;
}
// Cobertura de sombra adaptada al radio del escenario, sin tocar colisiones.
export function shadowBounds(preview,radius){
 const r=Math.max(6,Math.min(180,Number(radius)||56));
 return preview?{left:-r,right:r,top:r,bottom:-r,near:.2,far:35}:{left:-r,right:r,top:r*.83,bottom:-r*.83,near:1,far:r*3.6};
}
