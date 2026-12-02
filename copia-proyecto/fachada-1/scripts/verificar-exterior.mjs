import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,unlinkSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {isDefaultEntrancePerson,isOldFrontExitSign} from '../src/exterior-campus.js';
import {buildPiramideSENATI} from '../src/piramide-senati.js';
import {canCrossBuilding,insideFootprint,canOccupyPyramidInterior} from '../src/exterior-navigation.js';
import {findExitInfo} from '../src/navigation.js';
// Las pruebas de geometría no requieren GPU ni un navegador.
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
const current=buildPiramideSENATI(new THREE.Group());
const campus=current.campus;
for(const g of [campus.root,current.root])g.traverse(o=>{if(o.isMesh){assert(o.geometry.attributes.position.array.every(Number.isFinite));assert(o.position.toArray().every(Number.isFinite));assert(o.scale.toArray().every(v=>v>0));}});
assert.equal(campus.route.length,7);
assert(campus.inventory.length>100);
assert.equal(campus.heightAt(0,21),0,'La vereda frontal permanece en cota cero');
assert.equal(campus.heightAt(0,-25),-1.15,'La calle entre edificios queda bajo la vereda');
assert(Math.abs(campus.heightAt(-34.4,24.8)+.575)<.04,'Escalera en el extremo izquierdo');
assert(Math.abs(campus.heightAt(33,20.5)+.575)<.04,'Escalera del tramo 7');
assert.equal(campus.heightAt(-13.5,24),-1.15,'La escalera anterior ya no ocupa la calle');

function verifyWalk(campus, from, to) {
  const steps = Math.ceil(Math.hypot(to.x - from.x, to.z - from.z) / .1);
  let previous = from;
  for (let step = 1; step <= steps; step++) {
    const point = {
      x: THREE.MathUtils.lerp(from.x, to.x, step / steps),
      z: THREE.MathUtils.lerp(from.z, to.z, step / steps),
    };
    assert(campus.canWalk(previous, point, .20), `Paso exterior bloqueado en ${point.x.toFixed(2)}, ${point.z.toFixed(2)}`);
    previous = point;
  }
}

for (const [width, depth] of [[56, 38], [48, 32], [64, 44]]) {
  const model = width === 56 ? current : buildPiramideSENATI(new THREE.Group(), {width, depth});
  const site = model.campus;
  const x = value => value * width / 56;
  const z = value => value * depth / 38;
  const road = {x:x(-17.9), z:z(24.35)};
  const landing = {x:x(-30.2), z:z(24.35)};
  const plaza = {x:x(-30.2), z:z(22.3)};
  verifyWalk(site, road, landing);
  verifyWalk(site, landing, road);
  verifyWalk(site, landing, plaza);
  verifyWalk(site, {x:x(-34.4),z:z(27)}, {x:x(-34.4),z:z(22.5)});
  const {entry}=model;
  const exit=findExitInfo([],width,depth,entry);
  assert.deepEqual(exit.center,{x:entry.x,z:entry.z},'La salida predeterminada usa la puerta de la fachada');
  assert.equal(exit.normal.x,-1,'La salida desemboca en la plaza lateral');
  const outer={x:entry.x-.10,z:entry.z};
  const inner={x:entry.x+.10,z:entry.z};
  assert.equal(site.heightAt(entry.approach.x,entry.approach.z),0,'El inicio del recorrido está sobre la plaza');
  verifyWalk(site,entry.approach,outer);
  verifyWalk(site,outer,entry.approach);
  assert(canCrossBuilding(outer,inner,{footprint:model.footprint,entry,doorOpen:true}),
    'La puerta lateral abierta admite el paso');
  assert(canOccupyPyramidInterior(inner.x,inner.z,{walkBounds:model.walkBounds,entry,doorOpen:true}),
    'El paso desemboca en la planta baja existente');

  // La altura de la cámara y el tablero visible deben coincidir a lo largo de la subida.
  site.root.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  for (let offset = 1; offset < 10; offset++) {
    const point = {x:x(-18.8-offset), z:z(24.35)};
    ray.set(new THREE.Vector3(point.x, 3, point.z), new THREE.Vector3(0, -1, 0));
    const hit = ray.intersectObject(site.root, true)[0];
    assert(hit && Math.abs(hit.point.y - site.heightAt(point.x, point.z)) < .005,
      `La vereda tapa la rampa en ${point.x.toFixed(2)}, ${point.z.toFixed(2)}`);
  }
}
assert(isDefaultEntrancePerson({catalog_key:'man-senati',pos_x:'-1.800',pos_y:'0.000',pos_z:'22.500'},38));
assert(isDefaultEntrancePerson({catalog_key:'woman-senati',pos_x:2,pos_y:0,pos_z:22.1},38));
assert(!isDefaultEntrancePerson({catalog_key:'woman-senati',pos_x:2,pos_y:0,pos_z:14},38));
assert(isOldFrontExitSign({catalog_key:'safety-exit',pos_x:0,pos_y:0,pos_z:17.5},38));
assert(!isOldFrontExitSign({catalog_key:'safety-exit',pos_x:0,pos_y:0,pos_z:15.65},38));
console.log('Entorno OK: escalera izquierda y rampa a la cota del recorrido.');
const fp=current.footprint,entry=current.entry;
assert(!insideFootprint(-40,-10,fp),'La plaza izquierda es exterior');
assert(!insideFootprint(0,-25,fp),'El pasaje trasero es exterior');
assert(canCrossBuilding({x:-40,z:17},{x:-40,z:16},{footprint:fp,entry,doorOpen:false}),'Rodear lateral no exige abrir puerta');
const outsideDoor={x:entry.x-.10,z:entry.z};
const insideDoor={x:entry.x+.10,z:entry.z};
assert.equal(entry.side,'left');
assert(!canCrossBuilding(outsideDoor,insideDoor,{footprint:fp,entry,doorOpen:false}),'La puerta lateral cerrada impide entrar');
assert(canCrossBuilding(insideDoor,outsideDoor,{footprint:fp,entry,doorOpen:true}),'La puerta abierta permite salir a la plaza');
assert(!canCrossBuilding({x:0,z:fp.front+.2},{x:0,z:fp.front-.2},{footprint:fp,entry,doorOpen:true}),'El antiguo acceso frontal queda cerrado');
assert(!canCrossBuilding({x:fp.left-.1,z:entry.z-4},{x:fp.left+.1,z:entry.z-4},{footprint:fp,entry,doorOpen:true}),'No se atraviesa el muro lateral');
assert(!canCrossBuilding(insideDoor,outsideDoor,{footprint:fp,entry,doorOpen:true,floor:1}),'En plantas altas no se sale al vacío');
assert(!campus.canWalk({x:0,z:21},{x:0,z:19},.18),'El seto cubre el antiguo hueco frontal');

const portal=current.root.getObjectByName('Puerta principal de vidrio de dos hojas');
const leaves=[portal.getObjectByName('Hoja izquierda'),portal.getObjectByName('Hoja derecha')];
current.root.updateMatrixWorld(true);
const sightline=new THREE.Raycaster(new THREE.Vector3(entry.x-8,1.55,entry.z+.25),new THREE.Vector3(1,0,0),0,8.06);
current.setDoorOpen(false); // Las puertas se mantienen abiertas aunque se pida cerrarlas.
current.root.updateMatrixWorld(true);
assert(leaves[0].rotation.y<0&&leaves[1].rotation.y>0,'Las hojas giran hacia la plaza');
assert.equal(sightline.intersectObject(portal,true).length,0,'El vano abierto queda despejado desde la plaza');
// Buscar paso continuo por los puntos 1–7 y vuelta al inicio. Rejilla exterior de 25 cm.
const step=.25,minX=-55,minZ=-43,cols=477,rows=345;
const index=(x,z)=>Math.round((z-minZ)/step)*cols+Math.round((x-minX)/step);
const point=i=>({x:minX+(i%cols)*step,z:minZ+Math.floor(i/cols)*step});
const free=p=>!insideFootprint(p.x,p.z,fp)&&!campus.collisions.some(b=>p.x>b.x0-.18&&p.x<b.x1+.18&&p.z>b.z0-.18&&p.z<b.z1+.18);
const heights=new Float32Array(cols*rows),allowed=new Uint8Array(cols*rows);
for(let i=0;i<allowed.length;i++){const p=point(i);allowed[i]=free(p)?1:0;heights[i]=campus.heightAt(p.x,p.z);}
function connected(a,b){
 const start=index(a.x,a.z),goal=index(b.x,b.z);assert(allowed[start],`Punto ${a.n} no debe estar dentro de objeto`);assert(allowed[goal],`Punto ${b.n} no debe estar dentro de objeto`);
 const visited=new Uint8Array(allowed.length),q=new Int32Array(allowed.length);let h=0,t=1;q[0]=start;visited[start]=1;
 while(h<t){const i=q[h++];if(i===goal)return true;for(const d of [-1,1,-cols,cols]){const n=i+d;if(n<0||n>=allowed.length||visited[n]||!allowed[n]||Math.abs(heights[n]-heights[i])>.30)continue;if(Math.abs(point(i).x-point(n).x)>step*1.1&&Math.abs(d)===1)continue;visited[n]=1;q[t++]=n;}}
 return false;
}
for(let i=0;i<campus.route.length;i++)assert(connected(campus.route[i],campus.route[(i+1)%7]),`Debe existir paso del punto ${i+1} al ${(i+1)%7+1}`);
console.log('Exterior OK: puerta lateral operativa y recorrido 1–7 continuo en ambas direcciones.');
// La planta modular V11 sustituye intencionalmente el interior anterior.
assert.equal(current.rooms.length,10);
assert.equal(current.bathrooms.length,2);
assert.equal(current.elevators.length,2);
assert.equal(current.classroomDoors.length,62);
assert.equal(current.ground.rooms.filter(r=>r.kind==='classroom').length,2);
assert.equal(current.floorWallBoxes.length,6);
assert(current.floorWallBoxes.slice(2).every(w=>w.length===current.floorWallBoxes[2].length));
console.log('Interior modular: seis plantas, 10 aulas, dos baños, dos ascensores y dos escaleras por planta.');

// Primer piso: se camina desde la puerta hasta cada ambiente que pide el plano.
{
 const b=current,r=.18,st=.15,X0=b.walkBounds.left,Z0=b.walkBounds.back;
 const nx=Math.ceil((b.walkBounds.right-X0)/st),nz=Math.ceil((b.walkBounds.front-Z0)/st);
 const free=(x,z)=>canOccupyPyramidInterior(x,z,{walkBounds:b.walkBounds,entry:b.entry,doorOpen:true,floor:0,radius:r})&&
  !b.floorWallBoxes[0].some(w=>x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r);
 const seen=new Set(),queue=[[Math.round((b.entry.x+.4-X0)/st),Math.round((b.entry.z-Z0)/st)]];seen.add(queue[0].join());
 while(queue.length){const [i,j]=queue.pop();for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,c=j+dj;if(a<0||c<0||a>nx||c>nz||seen.has(a+','+c)||!free(X0+a*st,Z0+c*st))continue;seen.add(a+','+c);queue.push([a,c]);}}
 const reach=(x,z)=>{const i=Math.round((x-X0)/st),j=Math.round((z-Z0)/st);for(let a=i-3;a<=i+3;a++)for(let c=j-3;c<=j+3;c++)if(seen.has(a+','+c))return true;return false;};
 for(const [name,x,z] of [['cruce',-14.4,-.75],['Laboratorio 110',-12.35,-11.2],['Salón 210',-18,-11.2],['fondo del pasillo derecho',-14.4,12.6],['SS. HH. hombres',-17.2,5],['SS. HH. mujeres',-17.2,10.4],['pie de escalera A',-11.3,6.6],['pie de escalera B',-9.2,6.6],['hall central',1,0],['oficinas izquierda',1,-8.6],['pasarela derecha',1,7.6],['ascensor A',21.1,1.95],['ascensor B',13.85,2]])assert(reach(x,z),'Se puede llegar caminando: '+name);
 console.log('Primer piso OK: pasillo, Laboratorio 110 y Salón 210, escaleras, SS. HH., hall y ascensores conectados.');
}

// Escaleras del primer piso y circulación de los pisos altos alrededor del hueco del hall.
{
 const b=current,r=.26,st=.15,X0=b.walkBounds.left,Z0=b.walkBounds.back;
 const blocked=(f,x,z,radius)=>b.floorWallBoxes[f].some(w=>x>w.x0-radius&&x<w.x1+radius&&z>w.z0-radius&&z<w.z1+radius);
 for(const s of b.ground.stairs){
  for(let z=s.zBottom+.8;z>=s.zTop;z-=.1)assert(!blocked(0,s.x,z,.18),`Subida libre en ${s.name}, z=${z.toFixed(1)}`);
  assert(!blocked(1,s.x,s.zTop-.35,r),'La llegada al piso 2 está libre: '+s.name);
 }
 for(let f=1;f<6;f++){
  const start=f===1?[b.ground.stairs[0].x,b.ground.stairs[0].zTop-.35]:[13.85,2];
  const cell=(x,z)=>[Math.round((x-X0)/st),Math.round((z-Z0)/st)];
  const queue=[cell(...start)],seen=new Set([queue[0].join()]);
  while(queue.length){const [i,j]=queue.pop();for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,c=j+dj,x=X0+a*st,z=Z0+c*st;if(seen.has(a+','+c)||x<X0||x>b.walkBounds.right||z<Z0||z>b.walkBounds.front||blocked(f,x,z,r))continue;seen.add(a+','+c);queue.push([a,c]);}}
  const targets=[['ascensor B',13.85,2],['galería izquierda',0,-5.5],['galería derecha',0,5.5],...b.stairsByFloor(f).filter(s=>!b.ground.stairs.includes(s)).map(s=>[s.name,s.x,s.zBottom+.6])];
  for(const [name,x,z] of targets){const [i,j]=cell(x,z);let ok=false;for(let a=i-3;a<=i+3;a++)for(let c=j-3;c<=j+3;c++)ok||=seen.has(a+','+c);assert(ok,`Piso ${f+1}: se llega a ${name}`);}
  assert(blocked(f,0,4.6,r)&&blocked(f,0,-4.6,r)&&blocked(f,-7.5,0,r)&&blocked(f,11.3,0,r),'El hueco del hall tiene barandas');
 }
 console.log('Pisos OK: escaleras del primer piso despejadas, galerías conectadas y hueco protegido.');
}
