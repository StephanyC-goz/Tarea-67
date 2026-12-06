import * as THREE from 'three';
// Oclusión de contacto aproximada basada en la profundidad de color, sin prepasada opaca de vidrio.
export class ContactPost {
 constructor(){
  this.target=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:true});
  this.target.depthTexture=new THREE.DepthTexture(1,1,THREE.UnsignedIntType);
  this.scene=new THREE.Scene();this.camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  this.material=new THREE.ShaderMaterial({
   uniforms:{colorMap:{value:this.target.texture},depthMap:{value:this.target.depthTexture},resolution:{value:new THREE.Vector2(1,1)},cameraNear:{value:.1},cameraFar:{value:500},strength:{value:.20}},
   vertexShader:'varying vec2 uv0; void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D colorMap,depthMap;uniform vec2 resolution;uniform float cameraNear,cameraFar,strength;varying vec2 uv0;
   float distAt(vec2 p){float d=texture2D(depthMap,clamp(p,vec2(.001),vec2(.999))).r;return cameraNear*cameraFar/(cameraFar-d*(cameraFar-cameraNear));}
   void main(){
    vec4 col=texture2D(colorMap,uv0);float d=distAt(uv0);float occ=0.;
    if(d<cameraFar*.98&&d>.15){
     float radius=clamp(18./max(d,.8),1.5,7.);
     for(int i=0;i<8;i++){
      float a=float(i)*.785398;vec2 stepUV=vec2(cos(a),sin(a))*radius/resolution;
      float delta=d-distAt(uv0+stepUV);
      occ+=smoothstep(.025,.10,delta)*(1.-smoothstep(.28,.85,delta));
     }
    }
    gl_FragColor=vec4(col.rgb*(1.-strength*occ/8.),col.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,depthTest:false,depthWrite:false,toneMapped:true
  });
  this.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.material);this.quad.frustumCulled=false;this.scene.add(this.quad);
 }
 render(renderer,scene,camera){
  const size=renderer.getDrawingBufferSize(new THREE.Vector2());const w=Math.max(1,size.x),h=Math.max(1,size.y);
  if(this.target.width!==w||this.target.height!==h){this.target.setSize(w,h);this.material.uniforms.resolution.value.set(w,h);}
  this.material.uniforms.cameraNear.value=camera.near;this.material.uniforms.cameraFar.value=camera.far;
  const prev=renderer.getRenderTarget();
  try{renderer.setRenderTarget(this.target);renderer.clear();renderer.render(scene,camera);renderer.setRenderTarget(prev);renderer.render(this.scene,this.camera);}
  finally{renderer.setRenderTarget(prev);}
 }
 dispose(){this.target.dispose();this.material.dispose();this.quad.geometry.dispose();}
}
