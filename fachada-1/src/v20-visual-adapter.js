// Adaptador visual V20: no crea, elimina, mueve ni fusiona geometrías.
// Mantiene los archivos de arquitectura del ZIP byte por byte.
import * as THREE from 'three';
import {architecturalSurface,facadeGlass,corporatePanel,vehiclePaint} from './architectural-art.js';
const variants=new WeakMap(),scope=new WeakMap();
function inV20(mesh){
 if(scope.has(mesh))return scope.get(mesh);
 let o=mesh,yes=false;
 while(o){if(o.name?.startsWith('Dirección Nacional SENATI · V20:')){yes=true;break;}o=o.parent;}
 scope.set(mesh,yes);return yes;
}
function role(obj,mat){
 if(!mat?.isMeshStandardMaterial&&!mat?.isMeshBasicMaterial)return null;
 if(mat.userData?.senatiV20RenderMaterial||mat.userData?.senatiAuthored)return null;
 // Conservar el modo transparente de edición; no convertir materiales fantasma.
 if(mat.transparent&&mat.opacity<=.21)return null;
 const name=obj.name||'',hex=mat.color?.getHexString(),map=mat.map;
 let parent=obj,facade=false,car=false,tree=false,context=false;
 while(parent){const n=parent.name||'';facade ||= n.startsWith('Fachada larga');car ||= /^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(n);tree ||= /^(Árbol de tronco|Palmera de tronco)/.test(n);context ||= /^Pabellón colindante/.test(n);parent=parent.parent;}
 if(/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(name))return 'letters';
 if(/^Luz de vestíbulo$/.test(name))return 'lamp';
 if(/^Texto posterior completo$/.test(name))return 'sign';
 if(/Mampara posterior| · ventana \d+$/.test(name)||facade&&['2d434d','455860','5b727b','27333a'].includes(hex))return 'glass';
 if(mat.isMeshPhysicalMaterial&&mat.transparent&&mat.opacity>.21&&!map)return 'glass';
 if(mat.isMeshStandardMaterial&&map?.image?.width===128&&map.image.height===128&&map.repeat.x===3&&map.repeat.y===3&&mat.roughness>=.85)return 'concrete';
 if(map&&/Estacionamiento|asfalto/i.test(name))return 'asphalt';
 if(map&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(name))return /adoqu[ií]n|Vereda|Atrio|Descanso/.test(name)?'tile':'concrete';
 if(map?.image?.width===256&&map.image.height===256&&map.repeat.x===5&&map.repeat.y===5&&mat.roughness>=.8)return 'tile';
 if(tree&&hex==='75634d')return 'bark';
 if(tree&&['34633d','487a44','78a349','648c40'].includes(hex))return 'foliage';
 if(!map&&['253d42','2d434d','455860','5b727b','27333a'].includes(hex))return 'glass';
 if(!map&&['1251cb','0047ab','0047ba'].includes(hex))return 'panel';
 if(!map&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(name)||['adb7b9','a53b34','d4d9da','a8aba9'].includes(hex)))return 'steel';
 if(car&&!map&&mat.metalness===.25&&mat.roughness===.4)return 'paint';
 // No desaturar el contexto original: preservar incluso sus colores y transparencias.
 return null;
}
function enhanced(mat,kind){
 let byRole=variants.get(mat);if(!byRole){byRole=new Map();variants.set(mat,byRole);}
 if(byRole.has(kind))return byRole.get(kind);
 let out;
 if(['concrete','tile','asphalt','bark'].includes(kind)){
  out=mat.clone();const repeat=mat.map?.repeat;
  architecturalSurface(out,kind,repeat?.x??3,repeat?.y??3);
  if(kind==='concrete'){out.normalScale.setScalar(.16);out.aoMapIntensity=.38;}
  if(kind==='tile'){out.normalScale.setScalar(.18);out.aoMapIntensity=.42;}
  // Mantener transformaciones UV de la textura original (adoquín en espiga).
  if(mat.map&&mat.map.rotation){for(const key of ['normalMap','roughnessMap','aoMap']){const tex=out[key].clone();tex.rotation=mat.map.rotation;tex.center.copy(mat.map.center);tex.offset.copy(mat.map.offset);tex.needsUpdate=true;out[key]=tex;}}
 }else if(kind==='glass'){
  out=facadeGlass({color:mat.color.clone(),opacity:mat.transparent?mat.opacity:1,office:!mat.transparent});
  out.side=mat.side;out.depthWrite=mat.depthWrite;out.transparent=mat.transparent;out.opacity=mat.opacity;out.roughness=.27;out.envMapIntensity=.85;out.clearcoat=.28;out.clearcoatRoughness=.24;
 }else if(kind==='panel'){out=corporatePanel(mat.color.clone());}
 else if(kind==='paint'){out=vehiclePaint(mat.color.getHexString().replace(/^/,'#')).clone();}
 else if(kind==='foliage'){out=mat.clone();out.roughness=.92;out.metalness=0;out.emissive.copy(mat.color);out.emissiveIntensity=.035;out.color.multiplyScalar(.97);}
 else if(kind==='steel'){out=mat.clone();out.metalness=.75;out.roughness=.35;}
 else if(kind==='letters'||kind==='lamp'||kind==='sign'){
  out=new THREE.MeshStandardMaterial({color:mat.color.clone(),map:mat.map||null,roughness:kind==='letters'?.25:.55,metalness:0,emissive:kind==='lamp'?0xffdfa8:0xdbeafe,emissiveIntensity:kind==='lamp'?.65:.20,emissiveMap:mat.map||null});
 }
 if(!out)return mat;
 out.name=mat.name;out.transparent=mat.transparent;out.opacity=mat.opacity;out.side=mat.side;out.depthWrite=mat.depthWrite;out.depthTest=mat.depthTest;out.alphaTest=mat.alphaTest;
 out.userData={...out.userData,senatiV20RenderMaterial:true};
 byRole.set(kind,out);return out;
}
export function enhanceV20Mesh(obj){
 if(!obj.isMesh||Array.isArray(obj.material)||!inV20(obj))return;
 const mat=obj.material,kind=role(obj,mat);
 if(kind)obj.material=enhanced(mat,kind);
}
