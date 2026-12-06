import * as THREE from 'three';
// Mapas lineales periódicos: preservan el color y no desplazan vértices.
const cache=new Map();
function hash(x,y){let h=Math.imul(x+61,374761393)+Math.imul(y+97,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295;}
function noise(x,y,p){let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const w=k=>((k%p)+p)%p;const a=hash(w(i),w(j)),b=hash(w(i+1),w(j)),c=hash(w(i),w(j+1)),d=hash(w(i+1),w(j+1));return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v;}
export function surfaceHeight(kind,x,y){
 if(kind==='tile'){const edge=Math.min(x%0.25,.25-x%0.25,y%0.25,.25-y%0.25);return Math.min(1,edge/.009)*.80+noise(x*16,y*16,16)*.025;}
 if(kind==='asphalt')return .5+.16*(noise(x*128,y*128,128)-.5)+.12*(noise(x*64,y*64,64)-.5);
 if(kind==='bark')return .5+.15*Math.sin(x*2*Math.PI*18+noise(x*8,y*8,8)*2)+.12*noise(x*64,y*8,8);
 if(kind==='wood')return .5+.12*Math.sin(y*2*Math.PI*18+noise(x*8,y*8,8)*1.7)+.04*noise(x*32,y*32,32);
 if(kind==='metal')return .5+.045*noise(x*64,y*64,64)+.026*Math.sin(y*2*Math.PI*64);
 if(kind==='plastic')return .5+.025*noise(x*32,y*32,32);
 if(kind==='fabric')return .5+.08*Math.sin(x*2*Math.PI*48)*Math.sin(y*2*Math.PI*48)+.05*noise(x*16,y*16,16);
 return .5+.20*(noise(x*8,y*8,8)-.5)+.13*(noise(x*32,y*32,32)-.5)+.06*(noise(x*128,y*128,128)-.5);
}
function texture(data,size,repeat){const t=new THREE.DataTexture(data,size,size);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;}
export function surfaceMaps(kind){
 if(cache.has(kind))return cache.get(kind);
 const size=256,values=new Float32Array(size*size),normal=new Uint8Array(size*size*4),rough=new Uint8Array(size*size*4),ao=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)values[y*size+x]=surfaceHeight(kind,x/size,y/size);
 const at=(x,y)=>values[((y+size)%size)*size+(x+size)%size];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=(y*size+x)*4,dx=(at(x+1,y)-at(x-1,y))*2,dy=(at(x,y+1)-at(x,y-1))*2,l=Math.hypot(dx,dy,1);
  normal.set([Math.round(127.5*(1-dx/l)),Math.round(127.5*(1-dy/l)),Math.round(127.5*(1+1/l)),255],i);
  const r=Math.round(THREE.MathUtils.clamp((kind==='tile'?.62:kind==='wood'?.66:kind==='metal'?.40:kind==='plastic'?.52:kind==='fabric'?.90:kind==='asphalt'?.78:.85)+(at(x,y)-.5)*.20,kind==='asphalt'?.68:kind==='concrete'?.78:.05,kind==='asphalt'?.88:kind==='concrete'?.92:1)*255);rough.set([r,r,r,255],i);const oc=Math.round(255*(.76+.24*THREE.MathUtils.clamp(at(x,y),0,1)));ao.set([oc,oc,oc,255],i);
 }
 const repeat=kind==='tile'?5:kind==='fabric'?1:3;
 const maps={normal:texture(normal,size,repeat),rough:texture(rough,size,repeat),ao:texture(ao,size,repeat)};cache.set(kind,maps);return maps;
}
export function materialKind(mat){
 if(!mat.isMeshStandardMaterial||mat.transparent||mat.userData?.senatiAuthored)return null;
 if(['fabric','wood','metal','plastic','concrete','tile','asphalt','bark'].includes(mat.userData?.senatiSurface))return mat.userData.senatiSurface;
 if(mat.metalness>=.45&&!mat.map)return 'metal';
 if(!mat.map&&/madera|wood/i.test(mat.name||''))return 'wood';
 if(!mat.map&&/pl[aá]stico|plastic/i.test(mat.name))return 'plastic';
 const t=mat.map;if(!t)return null;
 if(t.image?.width===128&&t.image.height===128&&t.repeat.x===3&&t.repeat.y===3&&mat.roughness>=.85)return 'concrete';
 if(t.image?.width===256&&t.image.height===256&&t.repeat.x===5&&t.repeat.y===5)return 'tile';
 return null;
}
export function applySurface(mat,kind,enabled,original){
 const maps=enabled?surfaceMaps(kind):null;
 const n=maps&&!original.normalMap?maps.normal:original.normalMap,r=maps&&!original.roughnessMap?maps.rough:original.roughnessMap;
 if(mat.normalMap===n&&mat.roughnessMap===r)return;
 mat.normalMap=n;mat.roughnessMap=r;mat.normalScale.copy(original.normalScale);
 if(maps&&!original.normalMap)mat.normalScale.setScalar(kind==='concrete'?.19:kind==='tile'?.13:kind==='metal'?.07:kind==='plastic'?.05:kind==='wood'?.15:.17);
 mat.roughness=maps&&!original.roughnessMap?1:original.roughness;mat.needsUpdate=true;
}
