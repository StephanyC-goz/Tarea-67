import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {surfaceMaps} from './surface-pbr.js';
const cached=new Map(), mapVariants=new Map();
function shared(kind,repeatX=3,repeatY=3){
 const id=kind+':'+repeatX+':'+repeatY;if(mapVariants.has(id))return mapVariants.get(id);
 const src=surfaceMaps(kind),copy=t=>{const k=t.clone();k.repeat.set(repeatX,repeatY);k.needsUpdate=true;return k;};
 const maps={normal:copy(src.normal),rough:copy(src.rough),ao:copy(src.ao)};mapVariants.set(id,maps);return maps;
}
export function architecturalSurface(mat,kind,rx=3,ry=3){
 const t=shared(kind,rx,ry);
 mat.normalMap=t.normal;mat.roughnessMap=t.rough;mat.aoMap=t.ao;mat.aoMapIntensity=.48;
 mat.normalScale.setScalar(kind==='asphalt'?.45:kind==='concrete'?.23:kind==='bark'?.30:.18);
 mat.roughness=1;mat.metalness=0;mat.userData.senatiSurface=kind;mat.userData.senatiAuthored=true;return mat;
}
export function corporatePanel(color='#0047BA'){return new THREE.MeshPhysicalMaterial({color,metalness:.18,roughness:.43,clearcoat:.28,clearcoatRoughness:.28});}
export function paintedSteel(color){return new THREE.MeshStandardMaterial({color,metalness:.75,roughness:.35});}
function officeMap(){
 if(cached.has('office'))return cached.get('office');
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 x.fillStyle='#111820';x.fillRect(0,0,128,128);
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){x.fillStyle=(i+j)%4?'#424b4d':'#9f8e73';x.fillRect(i*32+4,j*42+4,24,13);x.fillStyle='#202831';x.fillRect(i*32+6,j*42+21,20,17);}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;cached.set('office',t);return t;
}
export function facadeGlass({color='#1e2d38',opacity=1,office=true}={}){
 return new THREE.MeshPhysicalMaterial({color,roughness:.28,metalness:.03,ior:1.46,reflectivity:.40,clearcoat:.25,clearcoatRoughness:.23,envMapIntensity:.85,
 transparent:opacity<1,opacity,depthWrite:opacity===1,side:opacity<1?THREE.DoubleSide:THREE.FrontSide,emissive:office?0xc6d4e3:0,emissiveMap:office?officeMap():null,emissiveIntensity:office?.12:0});
}
export function vehiclePaint(color){const key='paint:'+color;if(!cached.has(key))cached.set(key,new THREE.MeshPhysicalMaterial({color,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12}));return cached.get(key);}
export function roundedVehicleBox(w,h,d){const key='car:'+w+':'+h+':'+d;if(!cached.has(key))cached.set(key,new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.19));return cached.get(key);}
export function botanicalCards(palm=false){
 const key=palm?'palm':'leaf';if(cached.has(key))return cached.get(key);
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const leaf=(cx,cy,rx,ry,rot,color)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.fillStyle=color;x.beginPath();x.moveTo(-rx,0);x.quadraticCurveTo(0,-ry,rx,0);x.quadraticCurveTo(0,ry,-rx,0);x.fill();x.restore();};
 if(palm){
  x.strokeStyle='#78944e';x.lineWidth=3;x.beginPath();x.moveTo(10,128);x.quadraticCurveTo(118,70,249,128);x.stroke();
  for(let i=0;i<19;i++){const f=i/19,cx=18+f*225,cy=128-47*Math.sin(Math.PI*f),r=10+33*Math.sin(Math.PI*f);for(const side of [-1,1])leaf(cx,cy+side*r*.44,r,5,side*.95,(i%3===0?'#739e43':'#427338'));}
 }else{
  for(let i=0;i<95;i++){const f=i*2.399963,rr=Math.sqrt((i+.5)/95)*110;leaf(128+Math.cos(f)*rr,128+Math.sin(f)*rr,12+i%8,7+i%5,f,['#426d36','#638c42','#315f32','#7e9b4f'][i%4]);}
 }
 const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
 const material=new THREE.MeshStandardMaterial({map,alphaTest:.5,side:THREE.DoubleSide,roughness:.86,metalness:0});
 const item={geometry:new THREE.PlaneGeometry(1,1),material};cached.set(key,item);return item;
}
// Agrupar únicamente mallas estáticas de un subárbol conocido, manteniendo el padre,
// material, cast/receive, transformaciones y límites. Nunca puertas ni objetos editables.
export function batchStatic(root,{min=3,cell=12}={}){
 root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert(),groups=new Map(),v=new THREE.Vector3();
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent||Array.isArray(o.material)||!o.geometry.parameters||o.userData.noBatch||o.material?.transmission>0)return;
  const m=inv.clone().multiply(o.matrixWorld);v.setFromMatrixPosition(m);
  const geometryKey=o.geometry.constructor===THREE.BoxGeometry||o.geometry.constructor===THREE.PlaneGeometry||o.geometry.constructor===THREE.CylinderGeometry||o.geometry.constructor===THREE.IcosahedronGeometry||o.geometry.constructor===THREE.ConeGeometry?o.geometry.type+JSON.stringify(o.geometry.parameters):o.geometry.uuid;
  const key=[geometryKey,o.material.uuid,o.castShadow,o.receiveShadow,Math.floor(v.x/cell),Math.floor(v.y/cell),Math.floor(v.z/cell)].join('|');
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push({o,m});
 });
 let saved=0;
 for(const items of groups.values()){
  if(items.length<min)continue;const first=items[0].o,b=new THREE.InstancedMesh(first.geometry,first.material,items.length);
  b.name='Instancias estáticas · detalle visual';b.castShadow=first.castShadow;b.receiveShadow=first.receiveShadow;
  items.forEach(({o,m},i)=>{b.setMatrixAt(i,m);o.removeFromParent();});b.instanceMatrix.needsUpdate=true;b.computeBoundingBox();b.computeBoundingSphere();root.add(b);saved+=items.length-1;
 }
 return saved;
}
// Combinar geometrías pequeñas estáticas restantes, por celda y material. No se fusionan
// instancias, mallas con nombre propio, vidrio, señales, ni objetos interactivos.
export function mergeStaticDetails(root,{min=4,cell=12}={}){
 root.updateWorldMatrix(true,true);const inv=root.matrixWorld.clone().invert(),groups=new Map(),v=new THREE.Vector3();
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.name||o.userData.noBatch||Array.isArray(o.material)||o.material.transparent||o.material.map||o.material.transmission>0||!o.geometry.attributes.position||o.geometry.attributes.position.count>256)return;
 const m=inv.clone().multiply(o.matrixWorld);v.setFromMatrixPosition(m);const attrs=Object.keys(o.geometry.attributes).sort().join(',');const key=[o.material.uuid,o.castShadow,o.receiveShadow,attrs,Math.floor(v.x/cell),Math.floor(v.y/cell),Math.floor(v.z/cell)].join('|');if(!groups.has(key))groups.set(key,[]);groups.get(key).push({o,m});});
 let saved=0;for(const items of groups.values()){if(items.length<min)continue;const temp=items.map(({o,m})=>{const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(m);return geo;});let joined;try{joined=mergeGeometries(temp,false);}finally{temp.forEach(g=>g.dispose());}if(!joined)continue;const first=items[0].o,mesh=new THREE.Mesh(joined,first.material);mesh.name='Detalle estático fusionado';mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;joined.computeBoundingBox();joined.computeBoundingSphere();items.forEach(({o})=>o.removeFromParent());root.add(mesh);saved+=items.length-1;}return saved;
}
