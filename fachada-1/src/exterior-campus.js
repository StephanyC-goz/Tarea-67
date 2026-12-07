/** Entorno del recorrido de noviembre de 2026. Metros aproximados; no altera el edificio.
 * Planta del boceto: +Z inicio/final, -X zonas de seguridad, -Z talleres, +X plaza/rampas.
 * Las personas y vehículos son representaciones genéricas de los objetos visibles.
 */
import * as THREE from 'three';
import {buildRearAtrio} from './senati-atrio.js';
import {buildSportsSector} from './sector-deportivo-r22.js';
import {buildCafeRearAnnex} from './anexo-cafeteria.js';

export const EXTERIOR_INVENTORY = [
  ['1–2', '00:00–00:32', 'Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas'],
  ['3–4', '00:33–01:32', 'Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles'],
  ['5', '01:33–02:57', 'Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios'],
  ['6', '03:00–03:41', 'Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas'],
  ['6–7', '03:42–04:47', 'Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines'],
  ['7–1', '04:48–05:32', 'Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas']
];

const mat=(color,roughness=.83,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const clamp=THREE.MathUtils.clamp;

export function isDefaultEntrancePerson(object, depth) {
  const placement = {
    'man-senati': {x: -1.8, frontOffset: 3.5},
    'woman-senati': {x: 2, frontOffset: 3.1},
  }[object.catalog_key];
  if (!placement) return false;
  return Math.abs(Number(object.pos_x) - placement.x) < .03
    && Math.abs(Number(object.pos_y)) < .03
    && Math.abs(Number(object.pos_z) - (depth / 2 + placement.frontOffset)) < .03;
}

export function isOldFrontExitSign(object, depth) {
  return object.catalog_key==='safety-exit'
    && Math.abs(Number(object.pos_x))<.03
    && Math.abs(Number(object.pos_y))<.03
    && Math.abs(Number(object.pos_z)-(depth/2-1.5))<.03;
}

function slopeBlock(width, run, low, high, bottomLow, bottomHigh) {
  const x = width / 2;
  const z = run / 2;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    -x, bottomHigh, -z,  x, bottomHigh, -z,
     x, bottomLow,   z, -x, bottomLow,   z,
    -x, high,       -z,  x, high,       -z,
     x, low,         z, -x, low,         z,
  ], 3));
  geometry.setIndex([
    4, 7, 6, 4, 6, 5,
    0, 1, 2, 0, 2, 3,
    3, 2, 6, 3, 6, 7,
    1, 0, 4, 1, 4, 5,
    0, 3, 7, 0, 7, 4,
    2, 1, 5, 2, 5, 6,
  ]);
  const block = geometry.toNonIndexed();
  block.computeVertexNormals();
  return block;
}

export function buildCampusExterior(parent,{width=56,depth=38,signColor='#1251cb',entrance,buildingObstacles=[],rear}={}){
  const root=new THREE.Group();root.name='Exterior · recorrido del video 1–7';parent.add(root);
  // Escalar coordenadas de implantación sin deformar mobiliario ni personas.
  const sx=width/56,sz=depth/38,X=v=>v*sx,Z=v=>v*sz;
  const collisions=[...buildingObstacles],surfaces=[],inventory=[];
  const M={blue:mat(signColor),white:mat('#ecece6'),concrete:mat('#aaa79e'),stone:mat('#6c706e'),yellow:mat('#d6ad59'),
    steel:mat('#adb7b9',.29,.75),black:mat('#232e34'),red:mat('#a53b34'),green:mat('#78a349'),grass:mat('#648c40'),
    foliage:mat('#34633d'),leaf:mat('#487a44'),trunk:mat('#75634d'),glass:mat('#253d42',.26,.3),orange:mat('#ed783a'),bag:mat('#40ac69'),violet:mat('#a29dc4'),lilac:mat('#c0badb')};
  const boxGeo=new THREE.BoxGeometry(1,1,1),leafGeo=new THREE.IcosahedronGeometry(1,1);
  function box(g,w,h,d,x,y,z,m,solid=false){
    const o=new THREE.Mesh(boxGeo,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=h>.15;o.receiveShadow=true;g.add(o);
    if(solid){o.updateWorldMatrix(true,false);const b=new THREE.Box3().setFromObject(o);collisions.push({x0:b.min.x,x1:b.max.x,z0:b.min.z,z1:b.max.z});}return o;
  }
  function group(name,x=0,y=0,z=0){const g=new THREE.Group();g.name=name;g.position.set(x,y,z);root.add(g);inventory.push(name);return g;}
  function beam(g,a,b,r=.035,m=M.steel){
    const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),v=q.clone().sub(p);
    const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,v.length(),6),m);o.position.copy(p.add(q).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());g.add(o);return o;
  }
  function texture(kind){
    const c=document.createElement('canvas');c.width=c.height=256;const t=c.getContext('2d');
    t.fillStyle=kind==='asphalt'?'#26292c':kind==='road'?'#a8a9a6':kind==='brick'?'#8d9290':kind==='grass'?'#6f9245':kind==='tile'?'#bcbeb9':'#b5b4ad';t.fillRect(0,0,256,256);
    // Semilla fija: el mismo entorno en cada carga.
    let seed=78;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<2400;i++){const a=rand();t.fillStyle=`rgba(${a>.5?'255,255,230':'40,48,30'},.09)`;t.fillRect(rand()*256,rand()*256,1+rand()*3,1+rand()*3);}
    t.strokeStyle=kind==='brick'?'#616a68':'#92948e';t.lineWidth=1;
    if(kind==='brick'){for(let y=-32;y<288;y+=32)for(let x=-64;x<288;x+=64){t.strokeRect(x+(y%64?32:0),y,64,32);}}
    else if(kind==='tile'){for(let i=0;i<4;i++)t.strokeRect(i*64,0,64,256);}
    else if(kind==='road'){
      // Pista de concreto de la foto: losas con juntas y fisuras finas.
      t.strokeStyle='#7f817e';t.lineWidth=2;t.strokeRect(0,0,256,256);t.lineWidth=1;t.strokeStyle='#8d8f8b';
      for(let k=0;k<3;k++){t.beginPath();let px=rand()*256,py=rand()*256;t.moveTo(px,py);for(let j=0;j<7;j++){px+=(rand()-.5)*60;py+=(rand()-.2)*40;t.lineTo(px,py);}t.stroke();}
    }
    else if(kind!=='grass'&&kind!=='asphalt'){t.strokeRect(0,0,256,256);}
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;if(kind==='brick'){tx.center.set(.5,.5);tx.rotation=Math.PI/4;}return tx;
  }
  const textures={road:texture('road'),asphalt:texture('asphalt'),brick:texture('brick'),concrete:texture('concrete'),grass:texture('grass'),tile:texture('tile')};
  const surfaceMaterials=new Map();
  function surface(name,x,z,w,d,y=0,kind='concrete'){
    x=X(x);z=Z(z);w=X(w);d=Z(d);
    const key=`${kind}:${w}:${d}`;
    if(!surfaceMaterials.has(key)){
      const tx=textures[kind].clone();
      const tileWidth=kind==='tile'?4:kind==='brick'?2:kind==='road'?6:4;
      const tileDepth=kind==='tile'?1.18:tileWidth;
      tx.repeat.set(w/tileWidth,d/tileDepth);
      surfaceMaterials.set(key,new THREE.MeshStandardMaterial({map:tx,roughness:.97}));
    }
    // Superficies sin desplazamiento físico acumulativo. Las capas coplanares se
    // resuelven con polygonOffset por malla, sin escalones invisibles ni z-fighting.
    const layer=surfaces.length;
    const floorMaterial=surfaceMaterials.get(key).clone();
    floorMaterial.polygonOffset=true;
    floorMaterial.polygonOffsetFactor=-1;
    floorMaterial.polygonOffsetUnits=-2-layer;
    const o=box(root,w,.12,d,x,y-.06,z,floorMaterial);o.name=name;
    o.userData.surfaceLayer=layer;
    if(y>-1.1){
      // Relleno macizo hasta el terreno: sin huecos por debajo de las plataformas.
      const top=y-.10,skirt=box(root,w-.02,top+1.31,d-.02,x,(top-1.31)/2,z,M.concrete);skirt.name='Relleno · '+name;
    }
    surfaces.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y});return o;
  }
  function board(g,text,w,h,x,y,z,color='#1251cb',rotation=0){
    const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d');
    ctx.fillStyle=color;ctx.fillRect(0,0,1024,512);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
    const lines=text.split('\n');ctx.font=`bold ${lines.length>3?49:68}px Arial`;
    lines.forEach((l,i)=>ctx.fillText(l,512,256+(i-(lines.length-1)/2)*86,970));
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
    const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}));o.position.set(x,y,z);o.rotation.y=rotation;g.add(o);return o;
  }
  function rail(g,a,b){beam(g,[a[0],a[1]+1.0,a[2]],[b[0],b[1]+1.0,b[2]]);const n=Math.ceil(Math.hypot(b[0]-a[0],b[2]-a[2])/1.8);for(let i=0;i<=n;i++){let k=i/n;const p=a.map((v,j)=>v+(b[j]-v)*k);beam(g,p,[p[0],p[1]+1,p[2]],.027);}}
  function stairs(name,x,z,w,run,low,high,rot=0,yellow=false){
    const g=group(name,X(x),0,Z(z));g.rotation.y=rot;
    const steps=8;for(let i=0;i<steps;i++){
      const h=(high-low)*(i+1)/steps;
      box(g,w,h,run/steps,0,low+h/2,run/2-(i+.5)*run/steps,yellow?M.yellow:M.stone);
      box(g,w,.022,.055,0,low+h+.012,run/2-i*run/steps-.04,M.steel);
    }
    for(const xx of [-w/2+.16,0,w/2-.16])rail(g,[xx,low,run/2],[xx,high,-run/2]);
    // Local run points from road (+Z) up to landing (-Z).
    surfaces.push({x0:X(x)-w/2,x1:X(x)+w/2,z0:Z(z)-run/2,z1:Z(z)+run/2,stairs:true,x:X(x),z:Z(z),rot,w,run,low,high});
  }
  function ramp(name, x, z, w, run, low, high, rot=0, baseY) {
    const g = group(name, X(x), 0, Z(z));
    g.rotation.y = rot;
    const deck = new THREE.Mesh(
      slopeBlock(w, run, low, high, baseY ?? low - .13, baseY ?? high - .13),
      M.concrete,
    );
    deck.name = 'Superficie de la rampa';
    deck.receiveShadow = true;
    g.add(deck);
    for (const side of [-1, 1]) {
      const xEdge = side * w / 2;
      const wall = new THREE.Mesh(
        slopeBlock(.16, run, low + .69, high + .69, low - .05, high - .05),
        side < 0 ? M.blue : M.white,
      );
      wall.position.x = xEdge;
      wall.castShadow = wall.receiveShadow = true;
      g.add(wall);
      rail(g, [xEdge, low, run / 2], [xEdge, high, -run / 2]);
      wall.updateWorldMatrix(true, false);
      const bounds = new THREE.Box3().setFromObject(wall);
      collisions.push({x0: bounds.min.x, x1: bounds.max.x, z0: bounds.min.z, z1: bounds.max.z});
    }
    if (baseY === undefined) {
      for (let offset = .18; offset < run; offset += .18) {
        const height = low + (high - low) * offset / run;
        box(g, w, .012, .018, 0, height + .012, run / 2 - offset, M.stone);
      }
    }
    surfaces.push({ramp:true, x:X(x), z:Z(z), rot, w, run, low, high});
  }
  function tree(x,z,y=0,palm=false,flower=false,height=palm?6.3:4.1){
    x=X(x);z=Z(z);const g=group(palm?'Palmera de tronco blanqueado':'Árbol de tronco blanqueado',x,y,z);
    const h=height, scale=palm?h/6.3:1;
    beam(g,[0,0,0],[.13*scale,h,0],palm?.21*scale:.15,M.trunk);
    beam(g,[0,0,0],[.025*scale,1.1*scale,0],palm?.22*scale:.16,M.white);
    if(palm){for(let i=0;i<9;i++){let a=i*Math.PI*2/9;const leaf=new THREE.Mesh(leafGeo,M.leaf);leaf.scale.set(.46*scale,.18*scale,2.1*scale);leaf.position.set(Math.sin(a)*1.2*scale,h-.25*scale,Math.cos(a)*1.2*scale);leaf.rotation.set(-.25,a,0);g.add(leaf);}}
    else{for(let i=0;i<5;i++){let a=i*2.4;beam(g,[.06,2.1,0],[Math.cos(a),h-.5,Math.sin(a)],.055,M.trunk);const o=new THREE.Mesh(leafGeo,i%2?M.foliage:M.leaf);o.scale.set(1.45,.9,1.35);o.position.set(Math.cos(a)*.65,h-.2+(i%2)*.35,Math.sin(a)*.65);o.castShadow=true;g.add(o);if(flower){const flowers=new THREE.Mesh(leafGeo,mat('#bc684c'));flowers.scale.set(.9,.18,.7);flowers.position.copy(o.position).add(new THREE.Vector3(0,.8,0));g.add(flowers);}}}
    collisions.push({x0:x-.25,x1:x+.25,z0:z-.25,z1:z+.25});return g;
  }
  function planter(x,z,w,d,y=0,hedge=false){
    const xx=X(x),zz=Z(z),ww=X(w),dd=Z(d);const g=group('Jardinera elevada · piedra y césped');
    box(g,ww,.45,dd,xx,y-.22,zz,M.stone,true);surface('Césped',x,z,w-.16,d-.16,y+.02,'grass');
    if(hedge){for(let i=0;i<Math.ceil(w/.9);i++){
      const xx=X(x-w/2+(i+.5)*w/Math.ceil(w/.9));const bush=new THREE.Mesh(leafGeo,M.foliage);bush.scale.set(.75,.9,.72);bush.position.set(xx,y+.8,zz);g.add(bush);
      for(let j=0;j<3;j++){const fl=new THREE.Mesh(leafGeo,j%2?M.violet:M.lilac);fl.scale.set(.10,.08,.10);fl.position.set(xx+.35*Math.cos(i+j*2),y+1+j*.15,zz+.6);g.add(fl);}
    }}return g;
  }
  function agave(x,z,y=0){const g=group('Agave',X(x),y,Z(z));for(let i=0;i<9;i++){const a=i*2.4;const o=new THREE.Mesh(new THREE.ConeGeometry(.11,.85,4),M.leaf);o.position.set(Math.cos(a)*.22,.32,Math.sin(a)*.22);o.rotation.set(Math.cos(a)*.5,0,Math.sin(a)*.5);g.add(o);}}
  function bench(x,z,rot=0,y=0){const g=group('Banca de granito oscuro',X(x),y,Z(z));g.rotation.y=rot;box(g,3.3,.16,.72,0,.47,0,M.black,true);for(const xx of [-1.2,1.2])box(g,.24,.4,.62,xx,.2,0,M.stone);}
  function pole(x,z,double=false){const g=group(double?'Farola doble':'Poste rojo con luminaria',X(x),-1.15,Z(z));box(g,.30,.30,.30,0,.15,0,M.red);beam(g,[0,0,0],[0,6,0],.065,double?M.steel:M.red);for(const s of double?[-1,1]:[1]){beam(g,[0,5.5,0],[s*.95,6.2,0],.045);box(g,.43,.09,.22,s*1.0,6.2,0,M.white);}}
  function cone(x,z,y=-1.15){const g=group('Cono naranja',X(x),y,Z(z));box(g,.45,.045,.45,0,.025,0,M.orange);const o=new THREE.Mesh(new THREE.ConeGeometry(.19,.67,10),M.orange);o.position.y=.36;g.add(o);const r=new THREE.Mesh(new THREE.CylinderGeometry(.10,.13,.11,10),M.white);r.position.y=.40;g.add(r);}
  function fence(name,x,z,len,rot=0,gate=false){const g=group(name,X(x),0,Z(z));g.rotation.y=rot;for(let xx=-len/2;xx<=len/2;xx+=gate?.20:.35)box(g,.035,2.45,.035,xx,1.23,0,M.black);for(const yy of [.2,1.2,2.4])box(g,len,.055,.065,0,yy,0,M.black);for(const xx of [-len/2,len/2])box(g,.12,2.65,.12,xx,1.32,0,M.black);if(gate)rail(g,[-len/2,0,0],[len/2,0,0]);}
  function vehicle(x,z,color='#d9dfe0',rot=0,truck=false,van=false){
    const g=group(truck?'Camión de prácticas':van?'Furgón estacionado':'Auto estacionado',X(x),-1.15,Z(z));g.rotation.y=rot;const paint=mat(color,.4,.25);
    box(g,1.85,.57,truck?5.8:4.1,0,.68,0,paint,true);box(g,1.67,van?1.55:.82,truck?1.7:van?3.4:2.25,0,van?1.7:1.28,truck?1.85:-.1,paint);
    box(g,1.52,.52,.035,0,van?1.95:1.48,truck?2.72:van?1.72:1.04,M.glass);
    for(const s of [-1,1]){box(g,.03,.49,truck?1.38:1.9,s*.85,1.45,truck?1.85:-.1,M.glass);for(const zz of [-1.36,1.36]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.18,12),M.black);wheel.rotation.z=Math.PI/2;wheel.position.set(s*.91,.36,zz);g.add(wheel);}box(g,.39,.15,.04,s*.55,.75,truck?2.93:2.07,M.white);}
    if(truck){box(g,1.88,.16,4.0,0,1.02,-.9,M.stone);for(const zz of [-2.7,-.9,.8])box(g,1.85,.43,.07,0,1.3,zz,M.white);}
  }
  // Viales a una cota inferior; todas las plataformas junto al edificio llegan a Y=0.
  surface('Suelo general',4,0,144,112,-1.30);
  surface('Calle del inicio y retorno (pista de concreto)',0,27,91,9,-1.15,'road');
  surface('Pasaje entre talleres y pirámide',1,-25.2,92,6,-1.15,'road');
  surface('Estacionamiento del extremo 6',49,0,27,69,-1.15,'asphalt');
  const plazaRight=entrance ? entrance.westX/sx : -29;
  surface('Plaza de las zonas de seguridad 3 y 4',(plazaRight-49)/2,0,plazaRight+49,46,0);
  surface('Vereda frontal adoquinada',-29.7,21,15,4,0,'brick');
  if(!rear)surface('Plataforma del extremo 6–7',32,0,10,41,0,'brick');
  surface('Vereda junto a talleres',0,-30.1,88,2.2,-.96);
  surface('Jardín exterior del tramo 7',24,34,21,7,-1.0,'grass');
  surface('Vereda exterior del tramo 7',27,29.2,24,2.6,-.96,'brick');
  // BEGIN SIDE ROAD PHOTO UPDATE
  // R21 · looking toward +X, pyramid on -Z and academic buildings on +Z.
  // Campus placement in base metres; preserve the pyramid shell and all R20 stair mouths.
  const stairsX=-34.4;
  const entry=group('Acceso 2 · muro azul y escalinata');
  const sideRoad=group('Vía lateral y jardines R21');sideRoad.userData.photoReference='CAFETERIA-R13';sideRoad.userData.visualRevision='SIDE-ROAD-R21';
  const sideCfg={wallStart:-17.45,wallEnd:23.5,wallZ:21.20,walkZ:22.20,walkWidth:1.45,roadY:-1.15,walkY:-.96};
  {
    const blue=mat('#16417d',.89),stone=mat('#a39f94',.96),yellow=mat('#c8a34c',.93),dark=mat('#525858',.97),steel=mat('#a3abad',.42,.6);
    blue.userData.senatiSurface='concrete';stone.userData.senatiSurface='concrete';steel.userData.senatiSurface='metal';
    // Old outer retaining wall is reused on the pyramid side, clear of the existing access ramp.
    const {wallStart:a,wallEnd:b,wallZ:z,walkY:y}=sideCfg;
    const wall=box(entry,X(b-a),1.90,Z(.29),X((a+b)/2),-.20,Z(z),blue,true);wall.name='Muro azul longitudinal junto a pirámide';
    const cap=box(entry,X(b-a),.065,Z(.35),X((a+b)/2),.785,Z(z),blue);cap.name='Coronación del muro azul';
    // Local herringbone paving: periodic 2:1 rectangular bricks, no individual meshes.
    const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#5d6563';ctx.fillRect(0,0,256,256);
    for(let i=-2;i<18;i++)for(let j=-2;j<18;j++){const mod=((i-j)%4+4)%4;if(mod!==0&&mod!==3)continue;const tone=129+((i*17+j*31+1000)%22);ctx.fillStyle='rgb('+tone+','+(tone+3)+','+(tone+1)+')';ctx.fillRect(i*16+1,j*16+1,(mod===0?32:16)-2,(mod===0?16:32)-2);}
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(X(b-a)/1.7,Z(sideCfg.walkWidth)/1.7);tex.rotation=Math.PI/4;
    const paved=surface('Vereda adoquinada de la pista', (a+b)/2,sideCfg.walkZ,b-a,sideCfg.walkWidth,y,'brick');paved.material=new THREE.MeshStandardMaterial({map:tex,roughness:.96,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1-surfaces.length});paved.material.userData.senatiSurface='concrete';
    // A shallow curb at the lane edge; .19 m step up, no abrupt invisible collider.
    for(let x=a;x<b;x+=2.4){const w=Math.min(2.4,b-x);const curb=box(sideRoad,X(w),.18,Z(.13),X(x+w/2),-1.055,Z(sideCfg.walkZ+sideCfg.walkWidth/2),Math.round((x-a)/2.4)%4===0?yellow:stone);curb.name='Bordillo lateral de concreto';}
    for(const x of [-13.4,-3.5,6.1,15.7]){const o=box(sideRoad,.48,.012,.43,X(x),y+.012,Z(22.13),dark);o.name='Registro técnico vereda R21';for(let i=0;i<6;i++)box(sideRoad,.018,.01,.37,X(x)+(i-2.5)*.066,y+.022,Z(22.13),steel);}
    // Keep green cover on the academic side, but no full-length hedge or retaining barrier across the road.
    const hedge=group('Seto recortado junto al muro azul');hedge.userData.photoReference='CAFETERIA-R13';
    for(const [x,w] of [[-2.2,3.1],[8.9,2.2],[19.2,3.0],[29.0,3.0]]){const o=box(hedge,X(w),.42,Z(.55),X(x),-.78,Z(33.05),M.foliage,true);o.name='Seto bajo jardín académico';}
    for(const x of [-2,10,22,33])tree(x/sx,33.2/sz,-.96,false,false,5.4);
    for(const x of [4,16,28]){const g=group('Palma cica',x,-.96,34.4);for(let i=0;i<10;i++){const a=i*Math.PI*2/10;const f=new THREE.Mesh(new THREE.ConeGeometry(.09,1.5,4),M.leaf);f.position.set(Math.cos(a)*.5,.8,Math.sin(a)*.5);f.rotation.set(Math.sin(a)*1.0,0,Math.cos(a)*1.0);g.add(f);}box(g,.14,.8,.14,0,.4,0,M.trunk);}
  }
  if(!rear)surface('Terraza trasera',32.3/sx,0,3.9/sx,59/sz,0,'concrete');
  // Original curbs retained at the two road edges.
  box(root,X(87),.18,.16,0,-1.08,Z(31.6),M.yellow);
  for(const z of [-28.2,-22.55])box(root,X(89),.16,.14,0,-1.08,Z(z),M.yellow);
  // END SIDE ROAD PHOTO UPDATE
  // BEGIN SOUTH COURTYARD PHOTO UPDATE
  // R20: looking toward +Z from the existing plaza. Right in the photograph = -X.
  // Retain the original stair position and plaza boundary Z=23; no deck covers the descent.
  const southCourt=group('Patio de circulación y corredores R20');southCourt.userData.photoReference='CAFETERIA-R13';southCourt.userData.visualRevision='CIRCULATION-R20';southCourt.userData.stairRevision='ESCALINATA-R35';
  {
    const blue=mat('#12468e',.94),navy=mat('#16365d',.91),cream=mat('#cbc7ba',.96),concrete=mat('#a29e94',.95),red=mat('#87393e',.92),dark=mat('#263238',.89),yellow=mat('#d1a249',.88),metal=mat('#b3b9b9',.37,.65),soil=mat('#79674e',.97),bark=mat('#736047',.96),green=mat('#3e6237',.96);
    for(const m of [blue,cream,concrete])m.userData.senatiSurface='concrete';metal.userData.senatiSurface='metal';
    function piece(n,w,h,d,x,y,z,m,solid=false){const o=box(southCourt,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=n;return o;}
    function line(a,b,r=.035,m=metal){return beam(southCourt,[X(a[0]),a[1],Z(a[2])],[X(b[0]),b[1],Z(b[2])],r,m);}
    function mark(n,x,z,body){const g=new THREE.Group();g.name=n;g.position.set(X(x),-1.15,Z(z));g.userData.campusAction={kind:'info',title:n,body,range:1.5,priority:-2};southCourt.add(g);}
    // Lower level extends west of the old road; only at or beyond the end of stairs.
    const lowerPaving=surface('Corredor inferior R20 · pavimento',-39.3,32.65,19.4,12.1,-1.15,'brick');
    // R34: adoquines en espiga, textura periódica sin mallas por pieza.
    const pavingCanvas=document.createElement('canvas');pavingCanvas.width=pavingCanvas.height=256;const pc=pavingCanvas.getContext('2d');pc.fillStyle='#666b66';pc.fillRect(0,0,256,256);
    for(let i=-2;i<18;i++)for(let j=-2;j<18;j++){const k=((i-j)%4+4)%4;if(k!==0&&k!==3)continue;const tone=139+((i*17+j*31+1000)%19);pc.fillStyle='rgb('+tone+','+(tone+2)+','+(tone-2)+')';pc.fillRect(i*16+1,j*16+1,(k===0?32:16)-2,(k===0?16:32)-2);}
    const pavingMap=new THREE.CanvasTexture(pavingCanvas);pavingMap.colorSpace=THREE.SRGBColorSpace;pavingMap.wrapS=pavingMap.wrapT=THREE.RepeatWrapping;pavingMap.repeat.set(X(19.4)/1.6,Z(12.1)/1.6);pavingMap.center.set(.5,.5);pavingMap.rotation=Math.PI/4;
    lowerPaving.material=new THREE.MeshStandardMaterial({map:pavingMap,roughness:.93,bumpMap:pavingMap,bumpScale:.014,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1-surfaces.length});lowerPaving.material.userData.senatiAuthored=true;
    // Side landing beneath rightmost stairs, outside the existing upper slab.
    surface('Descanso inferior derecho R20',-47.05,27.35,3.8,1.50,-1.15,'road');
    // R34: unir las dos escaleras académicas existentes sin cambiar las cotas de
    // la plaza ni el inicio del acceso lateral. Nueve peldaños, huella 0.40 m
    // y contrahuella 0.128 m nominales: se prioriza la unión con la topografía.
    const steps=9,low=-1.15,high=0,run=3.6,frontZ=26.6,backZ=23,centerZ=(frontZ+backZ)/2;
    const stairOcre=mat('#bb8a43',.86),treadMat=mat('#a8a39a',.94),mainTread=mat('#c5a06b',.89),stairMetal=mat('#bfc6c8',.29,.7),wallBlue=mat('#17366d',.87),wallCap=mat('#7793ad',.78);
    for(const m of [stairOcre,treadMat,mainTread,stairMetal,wallBlue,wallCap])m.userData.senatiAuthored=true;
    const treadMap=textures.concrete.clone();treadMap.repeat.set(5,.25);treadMat.bumpMap=treadMap;treadMat.bumpScale=.015;mainTread.bumpMap=treadMap;mainTread.bumpScale=.012;
    const main={left:-47.55,right:-39.1,rails:[-47.50,-44.75,-42.0,-39.15]};
    southCourt.userData.stairConfig={steps,low,high,run,frontZ,backZ,width:main.right-main.left,railXs:main.rails.slice(),mainCenter:(main.left+main.right)/2};
    function stairRail(g,xx,worldX,d){
      const rise=(high-low)/steps;
      beam(g,[xx,low+.95,d/2],[xx,high+.95,-d/2],.031,stairMetal);
      for(const i of [0,3,6,9]){
        const zz=d/2-i*d/steps,y=low+i*rise;
        beam(g,[xx,y,zz],[xx,y+.95,zz],.025,stairMetal);
        const foot=box(g,.095,.025,.095,xx,y+.013,zz,stairMetal);foot.name='Anclaje pasamanos R34';
      }
      for(const [zz,y,sign] of [[d/2,low,1],[-d/2,high,-1]]){const cap=beam(g,[xx,y+.95,zz],[xx,y+.95,zz+sign*.12],.031,stairMetal);cap.name='Terminación pasamanos R34';}
      collisions.push({x0:worldX-.035,x1:worldX+.035,z0:Z(backZ),z1:Z(frontZ)});
    }
    function flight(name,cx,width,rails,parapet){
      const g=group(name,X(cx),0,Z(centerZ));g.userData.photoReference='CAFETERIA-R13';g.userData.circulationR20=true;g.userData.stairRevision='ESCALINATA-R35';
      const w=X(width),d=Z(run),rise=(high-low)/steps;
      for(let i=0;i<steps;i++){
        const h=(i+1)*rise,zz=d/2-(i+.5)*d/steps;
        const o=box(g,w,h,d/steps,0,low+h/2,zz,parapet?treadMat:mainTread);o.name='Peldaño R34 '+(i+1);
        // R35: la cara ocre anterior estaba enterrada dentro del bloque.
        // Cara delantera en +Z: desplazar el revestimiento hacia afuera.
        const face=d/2-i*d/steps;
        const riser=box(g,w,rise-.009,.014,0,low+h-rise/2,face+.008,stairOcre);riser.name='Contrahuella ocre R34 '+(i+1);
        const lip=box(g,w,.008,.035,0,low+h-.004,face-.010,parapet?treadMat:mainTread);lip.name='Borde de concreto R34';
      }
      surfaces.push({stairs:true,stepCount:steps,x:X(cx),z:Z(centerZ),rot:0,w,run:d,low,high});
      for(const x of rails)stairRail(g,X(x-cx),X(x),d);
      if(parapet)for(const side of [-1,1]){
        const edge=side*(w/2+.10),gx=X(cx)+edge;
        const wall=new THREE.Mesh(slopeBlock(X(.30),d,low+.64,high+.64,-1.30,-1.30),wallBlue);wall.name='Muro azul macizo inclinado R34';wall.position.x=edge;wall.castShadow=wall.receiveShadow=true;g.add(wall);
        beam(g,[edge,low+.67,d/2],[edge,high+.67,-d/2],.042,stairMetal);
        collisions.push({x0:gx-X(.15),x1:gx+X(.15),z0:Z(backZ),z1:Z(frontZ)});
      }
      return g;
    }
    flight('Escalinata principal R34',(main.left+main.right)/2,main.right-main.left,main.rails,false);
    // Conservar el tramo lateral que comunica con la vía y el jardín árido.
    flight('Escalinata amarilla del inicio',stairsX,5.8,[stairsX-2.82,stairsX,stairsX+2.82].filter(x=>x!==stairsX),true);
    // El espacio entre ambas escaleras se convierte en un murete macizo, no en un tercer tramo.
    const betweenLeft=main.right+.04,betweenRight=stairsX-2.9-.18;
    // R35: volumen relleno hasta la coronación; no canal ni rampa entre muretes.
    const retaining=new THREE.Mesh(slopeBlock(X(betweenRight-betweenLeft),Z(run),.64,.64,-1.30,-1.30),wallBlue);
    retaining.name='Muro azul de contención R34';retaining.position.set(X((betweenLeft+betweenRight)/2),0,Z(centerZ));retaining.castShadow=retaining.receiveShadow=true;southCourt.add(retaining);
    collisions.push({x0:X(betweenLeft),x1:X(betweenRight),z0:Z(backZ),z1:Z(frontZ)});
    piece('Prolongación horizontal muro azul R34',betweenRight-betweenLeft,.64,.28,(betweenLeft+betweenRight)/2,.32,22.85,wallBlue,true);
    piece('Coronación continua muro azul R35',betweenRight-betweenLeft+.04,.055,run+.29,(betweenLeft+betweenRight)/2,.6675,centerZ-.135,wallCap);
    // Remate del murete junto a la escalera, sin alterar las bocas de acceso.
    // Protección de borde únicamente fuera de las bocas de paso.
    for(const [a,b] of [[-49,-47.72],[-31.34,-30.3]]){
      piece('Borde macizo del patio superior',b-a,.18,.18,(a+b)/2,.09,23,blue,true);
      line([a,.94,23],[b,.94,23],.035);for(const x of [a,b])line([x,.08,23],[x,.94,23],.028);
    }
    // Roofed academic pavilion on the lower level. Rightmost bay stays genuinely open.
    const floor=-1.15,roof=2.12,front=32.10,back=37.75;
    piece('Losa superior terraza R20',19.4,.24,5.90,-39.3,roof-.12,34.95,concrete);
    piece('Viga azul longitudinal continua',19.5,.48,.33,-39.3,roof-.34,front,blue);
    for(const x of [-48.85,-44.5,-40.2,-35.9,-31.65,-29.7])piece('Columna azul corredor inferior',.24,roof-floor-.30,.26,x,(roof+floor-.30)/2,front,blue,true);
    // Back wall, alternating real door gaps and opaque panels. No wall across the front gallery.
    for(const [a,b] of [[-43.25,-40.85],[-39.55,-37.35],[-36.05,-33.85],[-32.55,-29.65]]){
      const x=(a+b)/2,w=b-a;
      piece('Muro modular de bloques claros',w,2.26,.24,x,floor+1.13,35.70,M.white,true);
      piece('Franja inferior azul oscuro',w,.62,.07,x,floor+.31,35.55,navy);
      for(let y=floor+.72,row=0;y<floor+2.2;y+=.20,row++){piece('Junta horizontal de bloques',w,.012,.012,x,y,35.50,concrete);for(let xx=a+.18+(row%2)*.20;xx<b-.08;xx+=.40)piece('Junta vertical de ladrillo',.012,.19,.012,xx,y+.095,35.50,concrete);}
      piece('Ventana horizontal bajo cubierta',w,.36,.065,x,1.43,35.52,dark);
      const sign=board(southCourt,'INFORMACIÓN\nAVISOS',X(Math.min(1.3,w-.2)),.60,X(x),floor+1.48,Z(35.48),'#813e43');sign.name='Panel informativo corredor R20';
    }
    for(const x of [-40.20,-36.70,-33.20]){piece('Dintel de acceso modular',1.24,.38,.24,x,1.30,35.70,navy);piece('Marco lateral de acceso',.09,2.18,.12,x-.57,floor+1.09,35.56,dark);piece('Marco lateral de acceso',.09,2.18,.12,x+.57,floor+1.09,35.56,dark);piece('Hoja azul de puerta académica abierta',.075,2.08,.98,x+.53,floor+1.04,36.23,navy,true);}
    // Shallow usable rear arcade, no fabricated classrooms beyond the visible facade.
    piece('Límite posterior del pabellón',13.9,2.95,.24,-36.55,floor+1.475,back,cream,true);
    for(const x of [-48.9,-44.6])for(const z of [34.9,37.55])piece('Columna del pasadizo abierto derecho',.15,2.92,.16,x,floor+1.46,z,dark,true);
    for(const x of [-46.65,-42.0,-37.7,-33.4])piece('Luminaria bajo corredor',.72,.045,.18,x,1.84,33.25,M.white);
    // Terrace is architecturally present; no unverified route to roof is invented.
    // The existing single-valued exterior height map cannot serve both floor levels at one X/Z.
    for(const z of [32.03,37.87]){
      for(let x=-48.9;x<=-29.65;x+=1.6)line([x,roof,z],[x,roof+1.03,z],.027);
      for(const y of [.26,.57,1.02])line([-48.9,roof+y,z],[-29.65,roof+y,z],.028);
    }
    for(const x of [-48.9]){for(const z of [32.03,34,36,37.87])line([x,roof,z],[x,roof+1.03,z],.027);for(const y of [.26,.57,1.02])line([x,roof+y,32.03],[x,roof+y,37.87],.028);}
    piece('Caseta técnica blanca de terraza',3.25,1.35,1.95,-39.5,roof+.675,36.25,cream);piece('Cubierta de caseta técnica',3.45,.12,2.12,-39.5,roof+1.41,36.25,dark);
    for(const x of [-40.2,-38.8])piece('Conducto de ventilación',.24,.68,.24,x,roof+1.67,36.25,metal);
    // Bollards mark the lower frontage, with ample passage between them and no obstruction at stair exits.
    const bollardGeo=new THREE.CylinderGeometry(.065,.079,.73,12);
    const postXs=[-47.85,-44.2,-42.85,-38.8,-37.6,-35.7,-33.9,-31.8,-30.2];
    for(const x of postXs){const o=new THREE.Mesh(bollardGeo,yellow);o.name='Bolardo amarillo R20';o.position.set(X(x),floor+.365,Z(30.45));o.castShadow=true;southCourt.add(o);collisions.push({x0:X(x)-.08,x1:X(x)+.08,z0:Z(30.45)-.08,z1:Z(30.45)+.08});}
    // The photographed flamboyant tree is between the stair mouths, not on a safety disk.
    const crowns=[],dummy=new THREE.Object3D(),flower=mat('#bd542d',.93);
    function treeR20(n,x,z,h,spread,flowered){const g=group(n,X(x),floor,Z(z));g.userData.photoReference='CAFETERIA-R13';
      beam(g,[0,0,0],[.22,h*.58,.10],.16,bark);beam(g,[.22,h*.58,.10],[.65,h*.88,.12],.105,bark);
      const crown=new THREE.Group();crown.position.set(.30,h*.70,0);crown.userData.photoReference='CAFETERIA-R13';g.add(crown);crowns.push(crown);
      for(let j=0;j<7;j++){const a=j*2.399963,dx=Math.cos(a),dz=Math.sin(a);beam(g,[.18,h*.43,0],[dx*spread*.72,h*.84,dz*spread*.58],.045,bark);}
      const leaves=new THREE.InstancedMesh(leafGeo,green,78);leaves.name='Follaje irregular R20';for(let j=0;j<78;j++){const a=j*2.399963,r=spread*Math.sqrt((j+.5)/78);dummy.position.set(Math.cos(a)*r,h*.16+Math.sin(j*1.9)*.38,Math.sin(a)*r*.77);const q=.27+(j%5)*.065;dummy.scale.set(q*1.6,q*.72,q*1.25);dummy.rotation.set(j*.22,a,0);dummy.updateMatrix();leaves.setMatrixAt(j,dummy.matrix);}leaves.instanceMatrix.needsUpdate=true;leaves.computeBoundingSphere();leaves.castShadow=true;crown.add(leaves);
      if(flowered){const flowers=new THREE.InstancedMesh(leafGeo,flower,33);for(let j=0;j<33;j++){const a=j*2.399963,r=spread*.9*Math.sqrt((j+.5)/33);dummy.position.set(Math.cos(a)*r,h*.16+.42+Math.sin(j)*.19,Math.sin(a)*r*.70);dummy.scale.set(.18,.13,.20);dummy.updateMatrix();flowers.setMatrixAt(j,dummy.matrix);}flowers.instanceMatrix.needsUpdate=true;flowers.computeBoundingSphere();crown.add(flowers);}
      collisions.push({x0:X(x)-.24,x1:X(x)+.24,z0:Z(z)-.24,z1:Z(z)+.24});return g;}
    for(const [x,z,w,d] of [[-37.8,30.95,1.05,.85]]){piece('Jardinera inferior de concreto',w,.22,d,x,floor+.11,z,cream,true);piece('Tierra jardinera inferior',w-.14,.025,d-.14,x,floor+.23,z,soil);}
    treeR20('Árbol florido de circulación R20',-37.8,30.95,4.1,2.2,true);
    // R22.5: retiro solicitado del árbol y jardinera al extremo del corredor; suelo existente libre.
    // Technical repair patches and lids at the upper landing, flush on the existing slab.
    for(const [x,z,w,d] of [[-43.3,21.9,1.35,.8],[-44.7,22.4,.85,.85],[-42.0,20.7,1.1,.65]])piece('Reparación de pavimento patio superior',w,.012,d,x,.017,z,concrete);
    piece('Marco de registro técnico R20',.74,.012,.56,-43.3,.024,21.9,dark);piece('Tapa de registro técnico R20',.66,.012,.48,-43.3,.032,21.9,cream);
    mark('Panel de circulación académica',-41.0,34.6,'Corredor inferior del campus. Las conexiones de la terraza superior se mantienen pendientes de referencia fotográfica.');
    mark('Información de seguridad del desnivel',-45.0,31.35,'Utiliza las escaleras y pasamanos. Los bolardos separan las áreas de circulación.');
    // Local NPC moves only along the open covered gallery.
    const npc=group('NPC corredor inferior R20',X(-39.0),floor,Z(33.55));npc.userData.photoReference='CAFETERIA-R13';const skin=mat('#ba9073',.9);
    box(npc,.38,.51,.23,0,1.09,0,blue);const head=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),skin);head.position.y=1.50;npc.add(head);
    const limbs=[];for(const side of [-1,1]){const g=new THREE.Group();g.position.set(side*.105,.85,0);g.userData.photoReference='CAFETERIA-R13';npc.add(g);box(g,.16,.72,.18,0,-.36,0,dark);box(g,.18,.10,.24,0,-.76,.04,dark);limbs.push(g);box(npc,.12,.43,.13,side*.25,1.07,0,skin);}
    // NPC adicional de bajo coste, usa la misma altura del recorrido real.
    const walker=group('NPC estudiante escalinata R34',X(-43.35),low,Z(26.9));walker.userData.photoReference='CAFETERIA-R13';
    box(walker,.35,.50,.23,0,1.08,0,blue);const wh=new THREE.Mesh(new THREE.SphereGeometry(.15,12,8),skin);wh.position.y=1.48;walker.add(wh);const walkerLegs=[];
    for(const side of [-1,1]){const leg=new THREE.Group();leg.position.set(side*.10,.81,0);leg.userData.photoReference='CAFETERIA-R13';walker.add(leg);box(leg,.15,.68,.17,0,-.34,0,dark);box(leg,.17,.11,.23,0,-.75,.035,dark);walkerLegs.push(leg);box(walker,.12,.44,.13,side*.23,1.06,0,skin);}
    // Compose after ETI and cafe have installed their own tick callback, below.
    southCourt.userData.animate=(time)=>{const t=time*.001;npc.position.x=X(-39.0+2.2*Math.sin(t*.36));npc.rotation.y=Math.cos(t*.36)>0?Math.PI/2:-Math.PI/2;limbs[0].rotation.x=.32*Math.sin(t*6);limbs[1].rotation.x=-limbs[0].rotation.x;const phase=t*.27;walker.position.z=Z(24.8+2.15*Math.sin(phase));walker.position.y=heightAt(walker.position.x,walker.position.z);walker.rotation.y=Math.cos(phase)>0?0:Math.PI;walkerLegs[0].rotation.x=.30*Math.sin(t*6);walkerLegs[1].rotation.x=-walkerLegs[0].rotation.x;for(let i=0;i<crowns.length;i++)crowns[i].rotation.z=.015*Math.sin(t*1.2+i);};
  }
  // END SOUTH COURTYARD PHOTO UPDATE
  for (let i = 0; i < 8; i++) {
    box(root, X(.45), .012, Z(4.8), X(stairsX + i * .75 - 2.625), -1.135, Z(29), M.white);
  }

  for(const cxw of [-8,14]) for(let i=0;i<8;i++) {const stripe=box(sideRoad,X(2.6),.008,Z(.43),X(cxw),-1.138,Z(24.25+i*.83),M.white);stripe.name='Paso peatonal lateral R21';}
  // Rampa por el lado de la calle. La cota de la malla coincide con el recorrido.
  const rampTopX = -29;
  const rampBottomX = -18.8;
  const rampZ = 24.35;
  ramp('Rampa junto al acceso 2', (rampTopX + rampBottomX) / 2, rampZ,
    Z(2.2), X(rampBottomX - rampTopX), -1.15, 0, Math.PI / 2, -1.27);
  surface('Descanso inferior de la rampa frontal', rampBottomX + .9, rampZ, 1.8, 2.2, -1.15);
  box(entry, X(2.3), 1.03, Z(3.25), X(rampTopX - 1.15), -.635, Z(23.825), M.concrete);
  surface('Descanso superior de la rampa frontal', rampTopX - 1.15, 23.825, 2.3, 3.25, 0, 'brick');
  box(entry, X(2.3), .69, .16, X(rampTopX - 1.15), .345, Z(25.45), M.blue, true);

  // Zonas circulares a la izquierda del boceto: NO son árboles ni estanques.
  for(const z of [8,-8]){
    const g=group('Zona de seguridad circular',X(-39),.022,Z(z));
    const disk=new THREE.Mesh(new THREE.CircleGeometry(4.3,64),mat('#83b3a2'));disk.rotation.x=-Math.PI/2;g.add(disk);
    const ring=new THREE.Mesh(new THREE.RingGeometry(4.25,4.36,64),M.yellow);ring.rotation.x=-Math.PI/2;ring.position.y=.005;g.add(ring);
    const label=board(g,'ZONA\nDE\nSEGURIDAD',5.9,3.5,0,.012,0,'#83b3a2');label.rotation.x=-Math.PI/2;
  }
  for(const z of [12,-13]){
    const g=planter(-30.1,z,3.4,5.8,0);agave(-30.5,z-1);agave(-29.4,z+1);tree(-30,z,0);bench(-32.9,z,Math.PI/2);
    board(g,'SENATI\nEscuela de Tecnologías\nde la Información',1.6,3.2,X(-28.25),2,Z(z),'#147faa',-Math.PI/2);
  }
  if(entrance){
    const {westX,blueX,recessStart,recessEnd,blueStart,doorX,doorZ,halfWidth}=entrance;
    const atriumStart=X(-31.8);
    const atriumDepth=doorX-atriumStart;
    surface('Atrio de concreto de la entrada', (atriumStart+doorX)/(2*sx),(recessStart+recessEnd)/(2*sz),
      atriumDepth/sx,(recessEnd-recessStart)/sz,0,'concrete');
    const tilesLength=X(3.6);
    surface('Losetas grises bajo el pórtico',(doorX-tilesLength/2)/sx,doorZ/sz,
      tilesLength/sx,(2*halfWidth+.36)/sz,0,'tile');

    const threshold=group('Borde amarillo y rejilla frente al acceso');
    box(threshold,.065,.016,Z(2.55),doorX-X(2.5),.016,doorZ,M.yellow);
    const grilleX=westX-X(1.6);
    box(threshold,.58,.018,2*halfWidth+.17,grilleX,.014,doorZ,M.stone);
    for(let stripe=0;stripe<9;stripe++)box(threshold,.021,.008,2*halfWidth+.11,grilleX-.25+stripe*.062,.026,doorZ,M.black);

    // Vereda sobresalida con borde amarillo. El paso central a la puerta queda a nivel (rampa).
    const rise=.18,curbX=westX-X(2.6),pathLeft=doorZ-halfWidth-.55,pathRight=blueStart-.05;
    const walkway=(name,x0,x1,z0,z1)=>surface(name,(x0+x1)/(2*sx),(z0+z1)/(2*sz),(x1-x0)/sx,(z1-z0)/sz,rise,'concrete');
    walkway('Vereda elevada izquierda',curbX,westX,-Z(19),pathLeft);
    walkway('Vereda elevada derecha',curbX,westX,pathRight,Z(19));
    walkway('Vereda elevada bajo el pórtico',westX,blueX,pathRight,recessEnd);
    for(const [z0,z1] of [[-Z(19),pathLeft],[pathRight,Z(19)]]){
      box(root,.18,rise+.012,z1-z0,curbX+.07,(rise+.012)/2,(z0+z1)/2,M.yellow);
    }
    for(const z of [pathLeft,pathRight])box(root,westX-curbX,.02,.12,(westX+curbX)/2,rise+.008,z,M.yellow);
    // Palmera, agave y bancas donde se sientan los estudiantes, sobre la vereda.
    const plantX=(blueX-X(.75))/sx;
    const plantZ=(blueStart+(recessEnd-blueStart)*.57)/sz;
    planter(plantX,plantZ,1.1,2.3,rise);
    tree(plantX,plantZ,rise,true,false,2.68);
    agave(plantX-.2,plantZ+.72,rise);
    for(const k of [.34,.82])bench((westX-X(.75))/sx,(blueStart+(recessEnd-blueStart)*k)/sz,Math.PI/2,rise);
  }
  // Caseta técnica y cafetería observadas frente a la plaza.
  // BEGIN CAFETERIA PHOTO UPDATE
  // Frente +X; izquierda en la fotografía +Z, terraza derecha -Z.
  // Cotas aproximadas derivadas de la foto, no de un levantamiento métrico.
  {
    const cafe=group('Cafetería y caseta técnica',X(-52),0,Z(3));
    cafe.userData.photoReference='CAFETERIA-R13';cafe.userData.visualRevision='CAFE-R18';cafe.userData.interiorRevision='CAFE-INTERIOR-R33';
    const blue=mat('#123b79',.96),blueDark=mat('#103366',.92),plaster=mat('#898276',.96),soffit=mat('#b7b7ac',.87);
    const frame=mat('#242b30',.43,.52),chrome=mat('#bfc4c5',.30,.72),amber=mat('#ce8d36',.57),cap=mat('#843f36',.8),pebble=mat('#a39c90',.96);
    const timber=mat('#bda078',.82);timber.name='Madera cafetería';timber.userData.senatiSurface='wood';
    const glass=new THREE.MeshPhysicalMaterial({color:'#a9c1bf',metalness:0,roughness:.21,transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:.8,clearcoat:.25});
    glass.userData.senatiAuthored=true;
    const shade=mat('#eeebe0',.9),interior=mat('#535753',.88),lamp=new THREE.MeshStandardMaterial({color:'#f0e5c7',emissive:'#fff0c8',emissiveIntensity:.65,roughness:.7});
    plaster.userData.senatiSurface='concrete';blue.userData.senatiSurface='concrete';frame.userData.senatiSurface='metal';pebble.userData.senatiSurface='concrete';
    // Local dimensions mapped to the existing campus scale. The building never moves.
    function part(name,w,h,d,x,y,z,m,solid=false){
      const o=box(cafe,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=name;
      // Preserve the cafeteria grouping and transparent sorting in the existing batch pass.
      // Local details remain separate to retain the reference structure.
      return o;
    }
    function pane(name,x,z0,z1,y0,y1){
      const w=z1-z0,h=y1-y0,zc=(z0+z1)/2,yc=(y0+y1)/2;
      part(name,.028,h,w,x,yc,zc,glass,true);
      for(const z of [z0,z1])part('Montante de mampara',.075,h+.06,.065,x+.018,yc,z,frame);
      for(const y of [y0,y1])part('Marco horizontal',.075,.065,w,x+.018,y,zc,frame);
      part('Travesaño negro superior',.06,.048,w,x+.026,y1-.56,zc,frame);
      for(const y of [1.10,1.29])part('Franja ámbar del vidrio',.014,.064,w-.10,x+.029,y,zc,amber);
    }
    // Extend the existing Y=0 plaza just underneath the cafe and lateral seating.
    // It does not overlap either security circle or change the main circulation.
    surface('Cafetería · piso y paso lateral',-52,3,7.6,12.2,0,'road');
    // R25: ampliar solo hacia el fondo, manteniendo la fachada y las rutas exteriores.
    surface('Cafetería · ampliación de planta R25',-54.575,2.05,9.95,7.96,0,'road');
    surface('Cafetería · terraza de concreto',-50.5,-5.65,10.1,6.5,0,'tile');
    surface('Salida posterior pasadizo R17',-55.05,7.55,1.75,2.30,0,'road');
    surface('Conexión posterior al patio R17',-54.80,9.18,1.95,1.05,0,'road');
    // Volumen superior del edificio izquierdo integrado al corredor, sin cerrar su salida.
    part('Muro superior rugoso del edificio lateral',5.9,2.75,.34,-.55,6.50,5.68,plaster);
    part('Canto superior del edificio lateral',5.9,.25,.62,-.55,7.94,5.62,plaster);
    for(const x of [-2.95,-.85,1.25,2.35]){part('Pilar estructural izquierdo',.24,2.65,.48,x,6.47,5.42,plaster);part('Viga estructural izquierda',1.72,.20,.36,x+.62,5.44,5.40,plaster);}
    for(const x of [-1.90,.20,1.85])part('Vano oscuro retranqueado nivel superior',1.32,1.54,.055,x,6.55,5.48,interior);
    part('Techo bajo continuo del pasadizo',5.75,.16,2.25,-.38,2.80,4.39,soffit);
    for(const x of [-2.25,-.65,.95])part('Luz del pasadizo',.28,.035,.46,x,2.70,4.36,lamp);
    const redFire=mat('#a7282b',.78,.15);
    for(const x of [1.75,2.15]){beam(cafe,[X(x),.10,Z(5.31)],[X(x),2.68,Z(5.31)],.055,redFire);for(const y of [.55,1.75,2.45])part('Abrazadera contra incendios',.15,.085,.12,x,y,5.31,redFire);}
    part('Gabinete rojo pasadizo',.48,.83,.19,1.25,1.15,5.30,redFire);
    part('Visor gabinete pasadizo',.31,.55,.025,1.25,1.15,5.19,glass);
    const notice=board(cafe,'INFORMACIÓN\nSEGURIDAD',X(1.0),.68,X(.05),1.85,Z(5.36),'#245184',Math.PI);notice.name='Panel de avisos del pasadizo';
    // R1: acceso posterior de 2.20 m alineado con la nueva galería cubierta.
    // Se conservan los extremos del muro y el dintel; el paso queda sin obstáculos.
    part('Muro posterior cafetería · tramo izquierdo',.18,3.15,2.95,-7.64,1.575,-3.525,interior,true);
    part('Muro posterior cafetería · tramo derecho',.18,3.15,2.95,-7.64,1.575,1.625,interior,true);
    part('Dintel acceso posterior cafetería',.18,.72,2.20,-7.64,2.79,-.95,interior);
    for(const z of [-2.05,.15])part('Jamba acceso posterior cafetería',.22,2.45,.10,-7.64,1.225,z,blue);
    for(const [i,z] of [-1.76,-.14].entries()){
      part('Hoja acristalada abierta acceso posterior '+(i+1),.045,2.28,.58,-7.55,1.14,z,glass);
      for(const dz of [-.27,.27])part('Perfil metálico puerta posterior',.055,2.34,.045,-7.51,1.17,z+dz,frame);
      part('Tirador puerta posterior',.09,.26,.035,-7.49,1.18,z+(i===0?.18:-.18),chrome);
    }
    // R28: la fotografía muestra la cristalera DETRÁS de la vitrina, no un muro gris.
    // El lado -Z da a la terraza preexistente. Mantener acceso frontal y añadir
    // un paso acristalado hacia terraza, con vanos y colisiones reales.
    part('Muro lateral derecho azul',5.62,3.15,.18,-4.90,1.575,-5.03,blue,true);
    const terraceGlazing= new THREE.MeshPhysicalMaterial({color:'#e0edef',roughness:.09,metalness:0,transparent:true,opacity:.12,depthWrite:false,side:THREE.DoubleSide,clearcoat:.9});
    terraceGlazing.userData.senatiAuthored=true;
    function rearPane(x0,x1){
      const x=(x0+x1)/2,w=x1-x0;
      part('Mampara terraza R28',w,2.74,.032,x,1.42,-5.03,terraceGlazing,true);
      for(const xx of [x0,x1])part('Montante terraza R28',.055,2.86,.075,xx,1.43,-5.03,frame);
      for(const y of [.06,2.22,2.79])part('Travesaño terraza R28',w,.055,.075,x,y,-5.03,frame);
      part('Franja naranja terraza R28',w-.055,.075,.018,x,1.17,-4.995,amber);
    }
    for(const [x0,x1] of [[-1.55,-.85],[-.80,.36],[.41,.76],[2.02,2.38]])rearPane(x0,x1);
    part('Dintel acristalado terraza R28',4.51,.37,.12,.155,2.965,-5.03,blueDark);
    part('Cristal superior de acceso terraza R28',1.26,.45,.032,1.39,2.54,-5.03,terraceGlazing);
    for(const x of [.76,2.02])part('Jamba acceso terraza R28',.07,2.83,.10,x,1.415,-5.03,frame,true);
    // Hoja corredera estacionada al lado del vano; paso físicamente libre.
    part('Hoja abierta terraza R28',.78,2.20,.035,.34,1.14,-5.12,terraceGlazing);
    for(const x of [-.05,.73])part('Marco hoja terraza R28',.045,2.24,.055,x,1.14,-5.12,frame);
    for(const y of [.04,2.24])part('Marco hoja terraza R28',.82,.045,.055,.34,y,-5.12,frame);
    part('Franja hoja terraza R28',.75,.075,.018,.34,1.17,-5.095,amber);
    const terraceExitSign=board(cafe,'SALIDA',.72,.23,X(1.39),2.69,Z(-4.96),'#38674c',0);terraceExitSign.name='Salida sobre mampara terraza R28';terraceExitSign.material.userData.senatiAuthored=true;
    part('Muro lateral del salón hacia pasillo',10.10,3.15,.18,-2.66,1.575,3.12,blueDark,true);
    part('Muro alto del corredor izquierdo',5.0,5.15,.30,-.05,2.575,5.65,plaster,true);
    part('Zócalo azul del corredor',5.05,1.05,.34,-.05,.525,5.46,blue);
    for(const x of [-1.65,-.1,1.45]){
      part('Ventana lateral del corredor',1.25,1.34,.06,x,1.83,5.44,glass);
      for(const xx of [x-.625,x+.625])part('Marco lateral del corredor',.065,1.44,.085,xx,1.83,5.39,frame);
      for(const y of [1.16,2.50])part('Marco horizontal lateral',1.28,.065,.085,x,y,5.39,frame);
    }
    // Main glazed elevation, with an actual opening into the cafe and an open corridor.
    // R26: acceso según el dibujo (v=410), en el tramo central inferior de la fachada; no junto al fondo.
    const doorCenter=-4.93+(410-4)*7.96/642,doorHalf=.83,doorX=2.32;
    for(const [i,[z0,z1]] of [[-4.88,-3.45],[-3.39,doorCenter-doorHalf-.08],[doorCenter+doorHalf+.08,1.88],[1.94,3.0]].entries())pane('Mampara cafetería '+(i+1),2.42,z0,z1,.09,2.77);
    part('Jamba azul central',.18,2.91,.14,2.44,1.455,doorCenter-doorHalf-.07,blue,true);
    part('Inserto beige vertical de columna',.035,1.58,.10,2.545,1.25,doorCenter-doorHalf-.07,plaster);
    part('Jamba azul derecha',.27,2.91,.32,2.44,1.455,-5.02,blue,true);
    part('Jamba secundaria de acceso',.18,2.91,.14,2.44,1.455,doorCenter+doorHalf+.07,blue,true);
    part('Jamba azul izquierda del acceso',.28,2.91,.24,2.44,1.455,3.11,blue,true);
    // Two sliding leaves represented parked at the opening edges, no blocking plane across entrance.
    // Puertas correderas automáticas de vidrio. Estado local derivado de proximidad, sin cambiar el protocolo LAN.
    const doors=[];for(const side of [-1,1]){const g=new THREE.Group();g.name='Puerta corredera de acceso '+side;g.userData.photoReference='CAFETERIA-R13';cafe.add(g);const z=doorCenter+side*.43;
      box(g,X(.045),2.50,Z(.83),0,1.28,0,glass);for(const u of [-.415,.415])box(g,X(.085),2.59,Z(.048),0,1.29,Z(u),frame);for(const y of [.035,2.54])box(g,X(.085),.065,Z(.86),0,y,0,frame);for(const y of [1.10,1.29])box(g,X(.052),.058,Z(.77),0,y,0,amber);box(g,X(.12),.38,.045,X(.04),1.22,Z(-side*.31),chrome);
      g.position.set(X(2.32),0,Z(z+side*.83));doors.push({g,z,side});}
    const obstruction={x0:X(-52+doorX-.05),x1:X(-52+doorX+.05),z0:Z(3+doorCenter-doorHalf-.06),z1:Z(3+doorCenter+doorHalf+.06)};let openness=1,lastDoorTime=null,closed=false;
    cafe.userData.updateDoors=(time,player)=>{const near=!player||(player.floor===undefined||player.floor===0)&&Math.hypot((player.x-X(-49.68))/sx,(player.z-Z(3+doorCenter))/sz)<2.05||!!player?.peers?.some(q=>q.floor===0&&Math.hypot((q.x-X(-49.68))/sx,(q.z-Z(3+doorCenter))/sz)<2.05);const dt=lastDoorTime===null?.03:Math.max(0,Math.min(.08,(time-lastDoorTime)/1000));lastDoorTime=time;openness=THREE.MathUtils.clamp(openness+(near?1:-1)*dt*2.7,0,1);for(const {g,z,side} of doors)g.position.z=Z(z+side*.83*openness);if(near&&closed){const i=collisions.indexOf(obstruction);if(i>=0)collisions.splice(i,1);closed=false;}else if(!near&&openness<.03&&!closed){collisions.push(obstruction);closed=true;}};
    part('Carril superior puertas',.14,.075,3.24,2.31,2.67,doorCenter,frame);
    part('Dintel de acceso',.16,.12,1.68,2.46,2.80,doorCenter,frame);
    part('Umbral sin desnivel',.48,.024,1.55,2.43,.012,doorCenter,chrome);
    // Blue fascia continuous across restaurant and passage, with deep projecting soffit.
    part('Marquesina azul frontal',.68,.78,10.55,2.69,3.10,.19,blue);
    part('Techo y volado de cafetería',5.83,.20,10.66,.04,3.43,.19,blueDark);
    part('Extensión posterior de cubierta R25',5.02,.20,8.28,-5.32,3.43,-.95,blueDark);
    part('Sofito claro del volado',.94,.12,10.46,2.50,2.71,.19,soffit);
    part('Remate superior azul',.73,.075,10.59,2.69,3.53,.19,blueDark);
    for(const z of [-4.77,4.72]){part('Luminaria exterior de marquesina',.19,.29,.38,3.09,3.23,z,plaster);part('Difusor luminaria exterior',.05,.20,.29,3.20,3.22,z,lamp);}
    for(const z of [-4.15,-2.1,.15,2.12,4.35])part('Luminaria bajo marquesina',.32,.035,.48,2.53,2.63,z,lamp);
    // The sign is drawn at its native wide ratio, with the campus' stylized hexagonal mark.
    const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=192;
    const ctx=canvas.getContext('2d');ctx.clearRect(0,0,2048,192);ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='700 126px Arial';ctx.lineJoin='round';ctx.lineWidth=8;ctx.strokeStyle='#102346';ctx.fillStyle='#e6e2d5';
    ctx.strokeText('CAFETERÍA',760,100,900);ctx.fillText('CAFETERÍA',760,96,900);
    const cx=1300,cy=96,r=69;ctx.beginPath();for(let i=0;i<6;i++){const t=i*Math.PI/3;const xx=cx+r*Math.cos(t),yy=cy+r*Math.sin(t);i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.closePath();ctx.fill();
    ctx.strokeStyle='#17396d';ctx.lineWidth=14;ctx.lineCap='square';ctx.beginPath();ctx.moveTo(cx+r*.45,cy-r*.34);ctx.lineTo(cx-r*.30,cy-r*.34);ctx.lineTo(cx-r*.42,cy-r*.05);ctx.lineTo(cx+r*.42,cy+r*.05);ctx.lineTo(cx+r*.30,cy+r*.34);ctx.lineTo(cx-r*.45,cy+r*.34);ctx.stroke();
    ctx.font='700 108px Arial';ctx.fillStyle='#e6e2d5';ctx.strokeStyle='#102346';ctx.lineWidth=7;ctx.strokeText('SENATI',1660,100,620);ctx.fillText('SENATI',1660,96,620);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(Z(10.20),.64),new THREE.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,alphaTest:.08,roughness:.56,metalness:.35}));sign.name='Letrero CAFETERÍA · isotipo · SENATI';sign.position.set(X(3.043),3.10,Z(.19));sign.rotation.y=Math.PI/2;cafe.add(sign);
    // Glyph silhouettes become real sidewall geometry; canvas only supplies the painted letter faces.
    const mask=document.createElement('canvas');mask.width=512;mask.height=48;const mc=mask.getContext('2d');mc.drawImage(canvas,0,0,512,48);
    const pixels=mc.getImageData(0,0,512,48)?.data;
    if(pixels){const verts=[],w=Z(10.2)/512,h=.64/48,depth=X(.055),on=(x,y)=>x>=0&&x<512&&y>=0&&y<48&&pixels[(y*512+x)*4+3]>110;
      function face(ax,ay,bx,by){const a=[ax,ay,0],b=[bx,by,0],c=[bx,by,-depth],d=[ax,ay,-depth];verts.push(...a,...b,...c,...a,...c,...d);}
      for(let y=0;y<48;y++)for(let x=0;x<512;x++)if(on(x,y)){const l=x*w-Z(10.2)/2,r=l+w,t=.32-y*h,b=t-h;if(!on(x-1,y))face(l,b,l,t);if(!on(x+1,y))face(r,t,r,b);if(!on(x,y-1))face(l,t,r,t);if(!on(x,y+1))face(r,b,l,b);}
      if(verts.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.computeVertexNormals();const relief=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#c7c5bb',roughness:.65,side:THREE.DoubleSide}));relief.name='Relieve tridimensional de letras cafetería';relief.position.copy(sign.position);relief.position.x+=depth;relief.rotation.y=Math.PI/2;relief.castShadow=true;cafe.add(relief);sign.position.x+=depth+.002;}}
    // Small sawtooth roof silhouettes behind the frontal fascia.
    for(const z of [-3.15,-.05]){
      const roof=part('Cubierta inclinada posterior',4.25,.12,3.20,-.62,4.02,z,blueDark);roof.rotation.x=.27;
      // Closed triangular industrial gables and corrugated visible end faces, no floating roof strips.
      const sh=new THREE.Shape();sh.moveTo(-Z(1.55),0);sh.lineTo(Z(1.55),0);sh.lineTo(Z(1.55),.84);sh.closePath();
      const endWall=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:X(.10),bevelEnabled:false}),plaster);endWall.rotation.y=Math.PI/2;endWall.position.set(X(1.48),3.48,Z(z));cafe.add(endWall);endWall.name='Tímpano metálico de cubierta';
      for(let j=0;j<15;j++){const zz=-1.45+j*.20,h=(1.55-zz)*.27;part('Nervadura de tímpano',.035,h,.038,1.59,3.48+h/2,z+zz,frame);}
      const edge=part('Remate azul de cubierta',.14,.13,3.25,1.57,4.02,z,blue);edge.rotation.x=.27;
    }
    // R27: planta de referencia (34..838, 4..646). El norte del dibujo es -Z.
    // Se corrige la reflexión de R25/R26; la geometría y colisión se transforman juntas.
    // Cotas estimadas, no levantamiento métrico.
    const interiorFirst=cafe.children.length,collisionFirst=collisions.length;
    const cfg={width:9.95,depth:7.96,xMin:-7.55,xMax:2.40,zMin:-4.93,zMax:3.03,
      reference:{left:34,right:838,top:4,bottom:646},stoolCount:6,entranceZ:doorCenter};
    cafe.userData.interiorDimensions=cfg;
    const px=u=>cfg.xMin+(u-34)*cfg.width/804;
    const pz=v=>cfg.zMax-(v-4)*cfg.depth/642;
    const pw=u=>u*cfg.width/804,pd=v=>v*cfg.depth/642;
    const iw=mat('#746c63',.88),ceil=mat('#eeeae4',.76),polished=mat('#171717',.12,.14),baseMat=mat('#b9b5ac',.56),seatWood=mat('#be9867',.52),inox=mat('#c7c7c4',.23,.72),tube=mat('#242724',.48,.30),scarlet=mat('#a53235',.72),whiteLight=new THREE.MeshStandardMaterial({color:'#f3f4ef',emissive:'#ffffff',emissiveIntensity:1.4,roughness:.55}),displayGlass=new THREE.MeshPhysicalMaterial({color:'#dbe8ea',roughness:.075,transparent:true,opacity:.13,depthWrite:false,side:THREE.DoubleSide,clearcoat:.9});
    for(const m of [polished,displayGlass,inox,baseMat,iw,ceil,seatWood,tube])m.userData.senatiAuthored=true;
    const columnUpper=mat('#a89987',.78),columnLower=mat('#ccc6b7',.66),counterTrim=mat('#131719',.25,.28),caseDark=mat('#383e40',.3,.36);for(const m of [columnUpper,columnLower,counterTrim,caseDark])m.userData.senatiAuthored=true;
    function rect(n,u0,v0,u1,v1,h,y,m,solid=false){
      return part(n,pw(u1-u0),h,pd(v1-v0),px((u0+u1)/2),y,pz((v0+v1)/2),m,solid);
    }
    function action(name,x,y,z,meta){const a=new THREE.Group();a.name=name;a.position.set(X(x),y,Z(z));a.userData.campusAction=meta;cafe.add(a);return a;}
    function planAction(name,u,v,meta){return action(name,px(u),0,pz(v),meta);}
    // El revestimiento interior conserva el vano posterior de la nueva conexión.
    part('Revestimiento interior posterior · tramo izquierdo',.035,2.90,2.88,-7.525,1.45,-3.49,iw);
    part('Revestimiento interior posterior · tramo derecho',.035,2.90,2.88,-7.525,1.45,1.59,iw);
    part('Dintel interior del acceso posterior',.035,.52,2.20,-7.525,2.64,-.95,iw);
    part('Revestimiento interior lateral',9.95,2.90,.035,-2.575,1.45,-4.925,iw);
    // Antes de reflejar Z, el lado de la terraza es +3.015. Dejar libres sus vidrios.
    part('Revestimiento interior lateral terraza',5.48,2.90,.035,-4.81,1.45,3.015,iw);
    part('Cielo raso blanco cafetería',9.95,.09,7.96,-2.575,2.98,-.95,ceil);
    const tc=document.createElement('canvas');tc.width=tc.height=256;const ct=tc.getContext('2d');ct.fillStyle='#d6ccbb';ct.fillRect(0,0,256,256);ct.strokeStyle='#a9a397';ct.lineWidth=2;ct.strokeRect(1,1,254,254);for(let k=0;k<90;k++){ct.fillStyle=k%2?'rgba(255,255,255,.045)':'rgba(50,45,40,.025)';ct.fillRect((k*37)%256,(k*71)%256,4,3);}
    const ceramic=new THREE.CanvasTexture(tc);ceramic.colorSpace=THREE.SRGBColorSpace;ceramic.wrapS=ceramic.wrapT=THREE.RepeatWrapping;ceramic.repeat.set(X(cfg.width)/.60,Z(cfg.depth)/.60);
    const tiles=new THREE.MeshPhysicalMaterial({map:ceramic,roughness:.24,metalness:.02,clearcoat:.65,clearcoatRoughness:.24,envMapIntensity:1.0,bumpMap:ceramic,bumpScale:.001});tiles.userData.senatiAuthored=true;
    const tile=new THREE.Mesh(new THREE.PlaneGeometry(X(cfg.width),Z(cfg.depth)),tiles);tile.name='Cerámica pulida interior R24';tile.rotation.x=-Math.PI/2;tile.position.set(X(-2.575),.035,Z(-.95));tile.receiveShadow=true;cafe.add(tile);
    // R29 · encimera continua en L con brazo principal ligeramente oblicuo.
    // No se gira toda la cafetería: se reconstruye la huella y se alinean los asientos.
    function prism(name,points,h,y,material){
      const sh=new THREE.Shape();points.forEach(([u,v],i)=>i?sh.lineTo(X(px(u)),-Z(pz(v))):sh.moveTo(X(px(u)),-Z(pz(v))));sh.closePath();
      const geo=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});
      const o=new THREE.Mesh(geo,material);o.name=name;o.rotation.x=-Math.PI/2;o.position.y=y;o.castShadow=o.receiveShadow=true;cafe.add(o);return o;
    }
    const barBack=u=>330-(u-150)*30/380;
    const barFront=u=>386-(u-150)*32/380;
    // Retorno de 2.36 m hacia el área de clientes, según huella del plano.
    const topShape=[[34,330],[150,330],[530,300],[530,354],[160,barFront(160)],[160,520],[34,520]];
    prism('Encimera negra principal',topShape,.075,1.0,polished);
    prism('Mostrador de atención',[[150,337],[523,307],[523,332],[150,365]],.90,0,baseMat);
    rect('Retorno angular de barra',34,337,144,500,.90,.45,baseMat,true);
    prism('Soporte continuo de encimera R31',[[150,337],[523,307],[523,332],[150,365]],.10,.90,baseMat);
    rect('Soporte retorno encimera R31',34,337,144,500,.10,.95,baseMat);
    prism('Faldón negro bajo encimera',[[150,barFront(150)-10],[530,344],[530,354],[150,barFront(150)]],.17,.83,counterTrim);
    prism('Faldón negro lateral R30',[[523,300],[530,300],[530,354],[523,355]],.17,.83,counterTrim);
    rect('Faldón negro retorno',34,510,160,520,.17,.915,counterTrim);
    rect('Faldón exterior retorno R30',150,386,160,520,.17,.915,counterTrim);
    prism('Zócalo negro barra',[[150,337],[523,307],[523,332],[150,365]],.085,.005,tube);
    // Colisión conservadora por tramos del brazo inclinado; no una caja gigante.
    for(let u=150;u<530;u+=19){const hi=Math.min(u+19,530);
      collisions.push({x0:X(-52+px(u)),x1:X(-52+px(hi)),z0:Z(3+pz(barFront(u))),z1:Z(3+pz(barBack(hi)))});
    }
    collisions.push({x0:X(-52+px(34)),x1:X(-52+px(160)),z0:Z(3+pz(520)),z1:Z(3+pz(330))});
    cfg.barOutline=topShape;cfg.barSlope=(barFront(530)-barFront(150))*pd(1)/pw(380);
    // Columna/aleta al fondo: no invade la zona central de clientes.
    rect('Columna estructural interior R24',465,4,515,56,2.94,1.47,columnUpper,true);
    rect('Revestimiento claro columna',464,4,516,57,1.12,.56,columnLower);
    const extinguisher=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.39,14),scarlet);extinguisher.name='Extintor interior';extinguisher.position.set(X(px(495)),.78,Z(pz(65)));cafe.add(extinguisher);
    part('Cabezal extintor',.10,.065,.11,px(495),1.00,pz(65),tube);
    board(cafe,'EXTINTOR',.40,.20,X(px(495)),1.45,Z(pz(59)),'#a53235',Math.PI).name='Señal extintor interior';
    board(cafe,'SALIDA',Z(.58),.22,X(2.29),2.73,Z(-1.9-doorCenter),'#376b4a',-Math.PI/2).name='Señal SALIDA interior R25';
    for(const u of [140,350,570,750])for(const v of [125,330,550]){part('Luminaria rectangular de techo',.55,.08,.36,px(u),2.89,pz(v),inox);for(const dz of [-.10,.10])part('Difusor blanco de techo',.44,.035,.12,px(u),2.832,pz(v)+dz,whiteLight);}
    for(const [u,v,intensity] of [[220,210,2.0],[650,450,2.8]]){const o=new THREE.PointLight('#fff4e3',intensity,6.5,2);o.position.set(X(px(u)),2.72,Z(pz(v)));o.name='Luz interior cafetería R28';cafe.add(o);}
    const windowLight=new THREE.PointLight('#fff0d6',7.0,9,2);windowLight.position.set(X(.85),2.2,Z(2.65));windowLight.name='Luz natural desde terraza R28';cafe.add(windowLight);

    planAction('Atención cafetería',537,389,{kind:'vending',machine:'cafe',title:'Menú de cafetería',range:1.25,priority:-3});
    const seatParts=[],legParts=[],woodParts=[],dummySeat=new THREE.Object3D();
    const stoolCenters=[190,257,324,391,458].map(u=>[u,barFront(u)+29]);stoolCenters.push([90,553]);
    cfg.stools=stoolCenters.map(([u,v])=>({x:px(u),z:pz(v)}));
    for(const [i,[u,v]] of stoolCenters.entries()){
      const x=px(u),z=pz(v),angle=i===5?0:Math.atan(cfg.barSlope);const legStart=legParts.length,seatStart=seatParts.length,woodStart=woodParts.length;
      for(const dx of [-.18,.18])for(const dz of [-.18,.18])legParts.push([x+dx,.36,z+dz,.025,.72,.025]);
      for(const dz of [-.19,.19])legParts.push([x,.29,z+dz,.40,.028,.028]);for(const dx of [-.19,.19])legParts.push([x+dx,.29,z,.028,.028,.40]);
      for(const dx of [-.18,.18])legParts.push([x+dx,.91,z-.22,.032,.40,.032]);
      seatParts.push([x,.75,z,.45,.065,.45]);
      // Un respaldo de madera sólido con tres perforaciones reales, no una escalera de listones.
      woodParts.push([x,1.005,z-.22,1,1,1]);
      for(const row of [...legParts.slice(legStart),...seatParts.slice(seatStart),...woodParts.slice(woodStart)]){const dx=row[0]-x,dz=row[2]-z;row[0]=x+Math.cos(angle)*dx+Math.sin(angle)*dz;row[2]=z-Math.sin(angle)*dx+Math.cos(angle)*dz;row[6]=angle;}
      action('Taburete alto R29 '+(i+1),x,0,z,{kind:'bench',title:'Sentarse · taburete de cafetería',seatTop:.7825,yaw:Math.PI+angle,range:.92,priority:0});
      collisions.push({x0:X(-52+x-.24),x1:X(-52+x+.24),z0:Z(3+z-.25),z1:Z(3+z+.24)});
    }
    function instances(name,geo,m,rows){const o=new THREE.InstancedMesh(geo,m,rows.length);o.name=name;for(let k=0;k<rows.length;k++){const [x,y,z,w,h,d,angle=0]=rows[k];dummySeat.position.set(X(x),y,Z(z));dummySeat.scale.set(X(w),h,Z(d));dummySeat.rotation.set(0,angle,0);dummySeat.updateMatrix();o.setMatrixAt(k,dummySeat.matrix);}o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=o.receiveShadow=true;cafe.add(o);return o;}
    instances('Taburetes R24 · tubos y reposapiés',boxGeo,tube,legParts);instances('Taburetes R24 · asientos',new THREE.CylinderGeometry(.5,.5,1,20),seatWood,seatParts);const backShape=new THREE.Shape();backShape.moveTo(-.195,-.115);backShape.lineTo(.195,-.115);backShape.quadraticCurveTo(.205,-.115,.205,-.095);backShape.lineTo(.205,.12);backShape.quadraticCurveTo(.205,.135,.185,.135);backShape.lineTo(-.185,.135);backShape.quadraticCurveTo(-.205,.135,-.205,.115);backShape.lineTo(-.205,-.095);backShape.quadraticCurveTo(-.205,-.115,-.195,-.115);
    for(const yy of [-.045,.015,.075]){const hole=new THREE.Path();hole.moveTo(.045,yy-.012);hole.lineTo(.153,yy-.012);hole.lineTo(.153,yy+.012);hole.lineTo(.045,yy+.012);hole.closePath();backShape.holes.push(hole);}
    const backGeo=new THREE.ExtrudeGeometry(backShape,{depth:.026,bevelEnabled:true,bevelSize:.008,bevelThickness:.006,bevelSegments:1,steps:1});backGeo.translate(0,0,-.013);
    instances('Taburetes R24 · respaldos ranurados',backGeo,seatWood,woodParts);
    // Equipos contra la pared superior, con huellas físicas proporcionadas y frentes hacia -Z.
    const productRows=[[],[],[],[]],productMats=[mat('#a74a35',.73),mat('#c2ba87',.75),mat('#75945d',.74),mat('#a8c4d1',.58)];
    for(const [k,[u0,u1]] of [[90,190],[212,312],[334,445]].entries()){
      const u=(u0+u1)/2,x=px(u),w=pw(u1-u0),z=pz(91),front=pz(83);
      // Casco hueco: los estantes y productos permanecen visibles detrás del cristal.
      const back=pz(13),d=back-front;
      part('Refrigerador vertical R24 '+k,w,2.02,.08,x,1.01,back-.04,tube);
      for(const side of [-1,1])part('Costado de refrigerador',.065,2.02,d,x+side*(w-.065)/2,1.01,(back+front)/2,tube);
      for(const y of [.075,1.945])part('Remate refrigerador',w,.15,d,x,y,(back+front)/2,tube);
      collisions.push({x0:X(-52+x-w/2),x1:X(-52+x+w/2),z0:Z(3+front-.06),z1:Z(3+back)});
      part('Interior refrigerador',w-.13,1.63,.035,x,1.04,back-.10,inox);
      part('Puerta acristalada refrigerador',w-.14,1.64,.025,x,1.04,front-.025,displayGlass);
      for(const dx of [-w/2+.045,w/2-.045])part('Marco vertical refrigerador',.055,1.74,.055,x+dx,1.04,front-.04,tube);
      part('Franja superior refrigerador',w-.08,.24,.06,x,1.88,front-.04,k===0?scarlet:tube);
      const coolerSign=board(cafe,k===0?'BEBIDAS':k===1?'REFRIGERADOS':'PRODUCTOS',w-.16,.14,X(x),1.88,Z(front-.081),k===0?'#a53235':'#303635',Math.PI);coolerSign.name='Rótulo refrigerador R29 '+k;coolerSign.material.userData.senatiAuthored=true;
      for(let row=0;row<4;row++){const y=.36+row*.38;part('Estante refrigerador',w-.17,.035,d-.15,x,y,(back+front)/2,inox);for(let col=0;col<6;col++){if(k!==0&&(col+row)%3===0)continue;const xx=x+(col-2.5)*(w-.28)/6;productRows[(row+col+k)%4].push([xx,y+.115,front+.18,.082,.19,.082]);part('Tapa bebida R28',.045,.035,.045,xx,y+.225,front+.18,tube);}}
      part('Tira LED refrigerador',w-.15,.025,.035,x,1.77,front-.06,whiteLight);
    }
    // Las dos vitrinas bajas conservan las compras de bebidas y snacks.
    for(const [u0,u1,machine,color] of [[63,162,'drink','#51686e'],[202,342,'snack','#607577']]){
      rect('Expendedora '+machine,u0,216,u1,270,.66,.33,mat(color,.82),true);
      rect('Base vitrina baja '+machine,u0+4,220,u1-4,266,.055,.70,inox);
      rect('Tapa acristalada vitrina '+machine,u0+4,220,u1-4,266,.035,.99,displayGlass);
      for(const v of [220,266])rect('Frente acristalado vitrina '+machine,u0+4,v,u1-4,v+2,.28,.85,displayGlass);
      for(const u of [u0+4,u1-6])rect('Lateral acristalado vitrina '+machine,u,220,u+2,266,.28,.85,displayGlass);
      for(let k=0;k<4;k++)productRows[k].push([px(u0+(k+1)*(u1-u0)/5),.78,pz(245),.12,.13,.12]);
      planAction('Comprar en expendedora '+machine,(u0+u1)/2,292,{kind:'vending',machine,title:machine==='drink'?'Vitrina de bebidas':'Vitrina de snacks',range:1.1,priority:-2});
    }
    {
    // Equipamiento visible sobre el retorno izquierdo, como en la foto original.
    // Casco de vitrina de mostrador: base negra, marcos finos, dos estantes y vidrio.
    const counterGlass=displayGlass.clone();counterGlass.opacity=.24;counterGlass.userData.senatiAuthored=true;
    const cx=px(98),cz=pz(385),cw=.76,cd=.48;
    part('Vitrina de sobremesa R30 · base',cw,.07,cd,cx,1.11,cz,counterTrim);
    part('Vitrina de sobremesa R30 · cubierta',cw,.035,cd,cx,1.61,cz,counterGlass);
    for(const dx of [-cw/2,cw/2]){part('Cristal lateral sobremesa R30',.022,.46,cd,cx+dx,1.36,cz,counterGlass);for(const dz of [-cd/2,cd/2])part('Perfil sobremesa R30',.027,.49,.027,cx+dx,1.36,cz+dz,caseDark);}
    for(const dz of [-cd/2,cd/2])part('Cristal frontal sobremesa R30',cw,.46,.022,cx,1.36,cz+dz,counterGlass);
    for(const y of [1.20,1.40]){part('Estante sobremesa R30',cw-.06,.018,cd-.07,cx,y,cz,counterGlass);for(let k=0;k<3;k++){part('Bandeja sobremesa R30',.18,.022,.27,cx+(k-1)*.23,y+.025,cz,inox);part('Producto sobremesa R30',.13,.075,.16,cx+(k-1)*.23,y+.07,cz,productMats[(k+1)%4]);}}
    // Condimentos de servicio sobre la encimera del ala corta.
    for(const [i,color] of ['#a64c32','#cba54b','#e1d6b9'].entries()){const bottle=new THREE.Mesh(new THREE.CylinderGeometry(.032,.039,.15,12),mat(color,.65));bottle.name='Condimento de servicio R30';bottle.position.set(X(px(110+i*9)),1.15,Z(pz(452)));cafe.add(bottle);}
    }
    // R31 · vitrina refrigerada cerrada, próxima a la mampara.
    // Cuerpo de acero, zócalo, frente curvo continuo, trasera oscura y laterales.
    const vitrinaStart=cafe.children.length;
    const caseX=px(615),caseZ=pz(162),caseW=pw(150),caseD=pd(74);
    const caseShell=mat('#b9b9b5',.30,.60),caseRear=mat('#4b5050',.33,.45),caseTrim=mat('#d9d8d3',.23,.68),caseInterior=mat('#727c7b',.36,.35);
    for(const m of [caseShell,caseRear,caseTrim,caseInterior])m.userData.senatiAuthored=true;
    rect('Vitrina refrigerada principal · base',540,125,690,199,.46,.23,caseShell);
    part('Zócalo vitrina principal',caseW-.09,.09,caseD-.08,caseX,.045,caseZ,tube);
    // Una fascia ancha y dos juntas, en vez de cuatro bandas sobresalientes.
    part('Fascia inferior vitrina R31',caseW+.012,.22,.038,caseX,.22,caseZ-caseD/2-.012,caseTrim);
    for(const y of [.10,.34,.45])part('Junta horizontal vitrina R31',caseW+.025,.014,.043,caseX,y,caseZ-caseD/2-.019,caseDark);
    for(const side of [-1,1])part('Panel lateral inferior vitrina R31',.035,.37,caseD-.015,caseX+side*caseW/2,.265,caseZ,caseShell);
    const curvePts=[[-.50,.46],[-.50,.79],[-.46,.96],[-.38,1.10],[-.25,1.20],[-.07,1.26],[.12,1.28],[.50,1.28]];
    const vv=[],ii=[];for(let k=0;k<curvePts.length;k++){const [f,y]=curvePts[k],zz=caseZ+f*caseD;vv.push(X(caseX-caseW/2),y,Z(zz),X(caseX+caseW/2),y,Z(zz));if(k){const n=k*2;ii.push(n-2,n-1,n,n-1,n+1,n);}}
    const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(vv,3));cg.setIndex(ii);cg.computeVertexNormals();
    const caseGlass=displayGlass.clone();caseGlass.color.set('#a9c0c4');caseGlass.opacity=.30;caseGlass.roughness=.09;caseGlass.userData.senatiAuthored=true;
    const sideGlass=caseGlass.clone();sideGlass.color.set('#748e91');sideGlass.opacity=.62;sideGlass.userData.senatiAuthored=true;
    const curved=new THREE.Mesh(cg,caseGlass);curved.name='Cristal curvo real vitrina R24';cafe.add(curved);
    for(const x of [caseX-caseW/2,caseX+caseW/2]){
      const sh=new THREE.Shape();for(const [k,[f,y]] of curvePts.entries())k?sh.lineTo(-Z(f*caseD),y-.46):sh.moveTo(-Z(f*caseD),y-.46);sh.lineTo(-Z(caseD/2),0);sh.closePath();
      const side=new THREE.Mesh(new THREE.ShapeGeometry(sh),sideGlass);side.rotation.y=Math.PI/2;side.position.set(X(x),.46,Z(caseZ));side.name='Lateral ahumado vitrina R31';cafe.add(side);
      for(let k=1;k<curvePts.length;k++){const [a,b]=[curvePts[k-1],curvePts[k]];beam(cafe,[X(x),a[1],Z(caseZ+a[0]*caseD)],[X(x),b[1],Z(caseZ+b[0]*caseD)],.020,caseTrim);}
    }
    // Trasera cerrada: la terraza no se ve a través del aparato.
    part('Fondo vitrina principal',caseW,.82,.042,caseX,.87,caseZ+caseD/2,caseRear);
    part('Interior metálico vitrina R31',caseW-.08,.74,.022,caseX,.86,caseZ+caseD/2-.035,caseInterior);
    for(const x of [caseX-caseW/2+.035,caseX,caseX+caseW/2-.035])part('Montante posterior vitrina R31',.035,.82,.035,x,.87,caseZ+caseD/2-.035,caseTrim);
    for(const y of [.50,1.26])part('Perfil horizontal vitrina R31',caseW+.025,.045,.045,caseX,y,caseZ+(y>1?.10:-.50)*caseD,caseTrim);
    for(const y of [.57,.87]){
      part('Estante vitrina curva',caseW-.12,.035,caseD-.18,caseX,y,caseZ,caseInterior);
      part('Canto metálico estante vitrina R28',caseW-.10,.028,.035,caseX,y,caseZ-caseD/2+.09,caseTrim);
      for(let k=0;k<4;k++){
        const x=caseX+(k-1.5)*.32;part('Bandeja exposición vitrina R28',.25,.025,.23,x,y+.025,caseZ-.08,inox);
        if(k!==3){const food=mat(k===0?'#b28757':k===1?'#a46d42':'#d0bca0',.72);part('Porción en bandeja R31',.18,.085,.14,x,y+.078,caseZ-.08,food);}
      }
    }
    part('Iluminación interna vitrina',caseW-.15,.035,.045,caseX,1.22,caseZ+.15,whiteLight);
    // R33: posición transversal marcada en rojo por la usuaria.
    // Centro frente al extremo de la barra, entre barra y refrigeradores.
    // La geometría conserva sus dimensiones; se gira 90° respecto a R32.
    const vitrinaObjects=cafe.children.slice(vitrinaStart);
    const vitrinaGroup=new THREE.Group();vitrinaGroup.name='Vitrina refrigerada principal R33';
    vitrinaGroup.position.set(X(caseX),0,Z(caseZ));cafe.add(vitrinaGroup);
    for(const o of vitrinaObjects){vitrinaGroup.add(o);o.position.sub(vitrinaGroup.position);}
    const targetX=-1.65,targetZ=-2.75; // coordenadas finales locales de cafetería
    const preZ=-1.90-targetZ;
    vitrinaGroup.position.set(X(targetX),0,Z(preZ));
    vitrinaGroup.rotation.y=-Math.PI/2;
    vitrinaGroup.userData.orientationRevision='R33-transversal';
    vitrinaGroup.userData.photoReference='CAFETERIA-R13';
    // Huella nueva: la rotación intercambia ancho y profundidad efectivos.
    // El espejo general de la planta se aplica después, como a los demás objetos.
    const hx=Z(caseD)/2,hz=X(caseW)/2;
    collisions.push({x0:X(-52+targetX)-hx,x1:X(-52+targetX)+hx,z0:Z(3+preZ)-hz,z1:Z(3+preZ)+hz});
    cfg.displayCase={x:targetX,z:targetZ,rotation:-Math.PI/2,front:'+X'};
    // Interacción hacia el avatar, desde el lado de circulación.
    action('Consultar vitrina refrigerada R25',targetX+(hx+.36)/X(1),0,preZ,{kind:'vending',machine:'cafe',title:'Vitrina · menú virtual',range:1.0,priority:-2});
    for(let k=0;k<4;k++)instances('Productos instanciados R25 '+k,new THREE.CylinderGeometry(.5,.5,1,10),productMats[k],productRows[k]);
    for(const u of [265,330]){const v=(barBack(u)+barFront(u))/2;const cup=new THREE.Mesh(new THREE.CylinderGeometry(.055,.045,.095,14),ceil);cup.name='Taza sobre barra';cup.position.set(X(px(u)),1.13,Z(pz(v)));cafe.add(cup);part('Plato sobre barra',.16,.018,.16,px(u),1.085,pz(v),ceil);}
    const tillV=(barBack(480)+barFront(480))/2;part('Caja de atención',.30,.13,.31,px(480),1.14,pz(tillV),tube);part('Pantalla caja',.25,.24,.06,px(480),1.30,pz(tillV-9),inox);
    for(const u of [140,262,389])board(cafe,'MENÚ VIRTUAL',.78,.28,X(px(u)),2.48,Z(2.96),'#393937',Math.PI).name='Menú sobre refrigeradores R25';
    // Invertir Z de los objetos interiores alrededor del centro de planta.
    // La fachada y terraza no son parte del grupo, ni se altera la pirámide.
    const interiorObjects=cafe.children.slice(interiorFirst);
    const interiorGroup=new THREE.Group();interiorGroup.name='Interior cafetería R27 · orientación del plano';interiorGroup.position.z=Z(-1.90);interiorGroup.scale.z=-1;
    interiorGroup.userData.photoReference='CAFETERIA-R13';cafe.add(interiorGroup);
    for(const o of interiorObjects){interiorGroup.add(o);if(o.userData.campusAction?.yaw!==undefined)o.userData.campusAction.yaw=Math.PI-o.userData.campusAction.yaw;}
    const mirrorWorld=z=>Z(4.10)-z;
    for(let i=collisionFirst;i<collisions.length;i++){const b=collisions[i],lo=mirrorWorld(b.z1),hi=mirrorWorld(b.z0);b.z0=lo;b.z1=hi;}
    cfg.stools=cfg.stools.map(a=>({x:a.x,z:-1.90-a.z}));cfg.referenceOrientation='north-negative-z';
    action('Avisos del pasadizo',.25,0,4.85,{kind:'info',title:'Información del pasadizo',body:'Avisos de cafetería y seguridad. Consulta los canales oficiales.',range:1.05,priority:-2});
    const tableGeo=new THREE.CylinderGeometry(.51,.51,.10,16),postGeo=new THREE.CylinderGeometry(.045,.045,.75,10);
    function cylinder(name,geo,m,x,y,z){const o=new THREE.Mesh(geo,m);o.name=name;o.position.set(X(x),y,Z(z));o.castShadow=o.receiveShadow=true;cafe.add(o);return o;}
    function table(x,z,patio=false){
      part('Mesa rectangular de cafetería',.72,.065,1.12,x,.76,z,patio?timber:plaster);
      for(const dx of [-.27,.27])for(const dz of [-.46,.46])part('Pata metálica de mesa',.045,.72,.045,x+dx,.36,z+dz,frame);
      // Collision approximates the table footprint only; surrounding chairs are visual.
      const cx=X(-52+x),cz=Z(3+z);collisions.push({x0:cx-.46,x1:cx+.46,z0:cz-.46,z1:cz+.46});
      for(const side of [-1,1]){
        part('Asiento de silla',.38,.09,.38,x+.74*side,.45,z,timber);
        action('Asiento cafetería',x+.74*side,0,z,{kind:'bench',title:'Sentarse · silla de cafetería',seatTop:.495,yaw:side>0?Math.PI/2:-Math.PI/2,range:1.2,priority:-1});
        part('Respaldo de silla',.065,.37,.39,x+.93*side,.68,z,timber);
        for(const dx of [-.14,.14])for(const dz of [-.14,.14])part('Pata de silla',.032,.43,.032,x+.74*side+dx,.22,z+dz,frame);
      }
    }
    // R24: interior tables replaced by high stools; terrace stays unchanged.
    // R17 angular architectural seating: 45 cm top, broad reddish coping and matching plinth.
    const paving=mat('#804e43',.94);paving.userData.senatiSurface='concrete';
    // Reddish inset, located in the foreground of the existing terrace; elevation is walkable.
    part('Pavimento rojizo de descanso',1.30,.035,3.3,4.05,.018,-6.45,paving);
    part('Pavimento rojizo de descanso · segundo tramo',2.10,.035,3.40,4.45,.018,-9.52,paving);
    function seatWall(name,x,z,w,d){part(name,w,.36,d,x,.23,z,pebble,true);part('Base rojiza de banca',w+.025,.08,d+.025,x,.04,z,cap);part('Coronación rojiza de banca',w+.09,.075,d+.09,x,.4125,z,cap);}
    // En planta: el segundo tramo avanza hacia la plaza (+X), como en el esquema.
    seatWall('Murete frontal de terraza · piedra',4.95,-6.45,.55,3.3);
    seatWall('Giro angular de banca',5.35,-8.10,1.35,.55);
    seatWall('Banca continua derecha',5.75,-9.52,.55,2.84);
    seatWall('Retorno lateral del murete',3.48,-10.95,4.54,.55);
    for(const z of [-5.25,-6.30,-7.35])action('Banca arquitectónica R17',4.95,0,z,{kind:'bench',title:'Sentarse · banca de concreto cafetería',seatTop:.45,yaw:-Math.PI/2,range:1.2});
    for(const z of [-8.85,-9.85])action('Banca arquitectónica R17',5.75,0,z,{kind:'bench',title:'Sentarse · banca de concreto cafetería',seatTop:.45,yaw:-Math.PI/2,range:1.2});
    action('Banca arquitectónica R17',3.15,0,-10.95,{kind:'bench',title:'Sentarse · banca de concreto cafetería',seatTop:.45,yaw:Math.PI,range:1.2});
    // Interrumpir la baranda exactamente frente a la nueva puerta, sin bloquear la salida.
    for(const [i,[lo,hi]] of [[-4.0,doorCenter-1.0],[doorCenter+1.0,-.50]].entries()){
      if(hi<=lo)continue;part(i===0?'Base azul bajo baranda del ventanal':'Base azul bajo baranda · segundo tramo',.37,.26,hi-lo,3.48,.13,(lo+hi)/2,blue,true);
      for(const z of [lo+.035,hi-.035])part('Poste acero inoxidable',.045,.69,.045,3.48,.605,z,chrome);
      part('Pasamanos de acero inoxidable',.07,.06,hi-lo,3.48,.97,(lo+hi)/2,chrome);
    }
    // Two sets of tables preserved, with one large square cream umbrella and a smaller rear canopy.
    // Cuatro mesas distribuidas en dos filas, con corredor central y ocho plazas de terraza.
    for(const x of [.18,2.68])for(const z of [-6.60,-9.20])table(x,z,true);
    for(const [x,z,w] of [[1.43,-7.90,3.20],[-.55,-8.00,2.20]]){
      part('Mástil de sombrilla',.055,2.35,.055,x,1.175,z,frame);
      const v=[-w/2,0,-w/2,w/2,0,-w/2,w/2,0,w/2,-w/2,0,w/2,0,.40,0],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);g.computeVertexNormals();const u=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#e7e2d1',roughness:.96,side:THREE.DoubleSide}));u.name='Sombrilla cuadrangular crema';u.position.set(X(x),2.35,Z(z));u.castShadow=true;cafe.add(u);
      for(const dx of [-1,1])for(const dz of [-1,1])beam(cafe,[X(x),2.48,Z(z)],[X(x+dx*w/2),2.35,Z(z+dz*w/2)],.018,frame);
      cylinder('Remate superior de sombrilla',new THREE.SphereGeometry(.05,8,6),shade,x,2.80,z);
    }
    // Small flush planter and technical covers rather than generic decorations.
    part('Jardinera rectangular integrada',.80,.025,1.10,6.10,.016,-5.05,mat('#77664d',.96));
    const plants=new THREE.InstancedMesh(leafGeo,M.leaf,22),d=new THREE.Object3D();for(let i=0;i<22;i++){d.position.set(X(6.10+(i%4-1.5)*.16),.11+(i%3)*.04,Z(-5.50+Math.floor(i/4)*.18));d.scale.set(.12,.13,.12);d.updateMatrix();plants.setMatrixAt(i,d.matrix);}plants.instanceMatrix.needsUpdate=true;cafe.add(plants);
    for(const [x,z,w] of [[3.10,4.15,.66],[5.1,3.8,.62]]){part('Marco de registro técnico',w,.016,.58,x,.009,z,frame);part('Tapa de registro técnico',w-.06,.018,.52,x,.017,z,plaster);}
    // Small planter and blue bins, kept against the facade away from the access.
    part('Jardinera pequeña de la terraza',.65,.32,.93,3.62,.16,-5.25,cap,true);
    for(let i=0;i<6;i++){const plant=new THREE.Mesh(leafGeo,M.leaf);plant.name='Vegetación de jardinera cafetería';plant.position.set(X(3.62+(i%2-.5)*.24),.45+(i%3)*.035,Z(-5.58+i*.13));plant.scale.set(.16,.22,.13);cafe.add(plant);}
    for(const z of [-4.82,-4.29])part('Papelera azul frente a cafetería',.37,.66,.38,3.03,.33,z,blue,true);
    // All solid surfaces were registered through the existing box/collision helper.
    // El corredor lateral permanece libre; acceso alineado con v=410 del plano.
  }
  // Administración Industrial · ampliación R14 de la misma referencia del sector cafetería.
  {
    // Facing +X: positive Z is the left of the photo. Keep the existing cafeteria and corridor intact.
    const school=group('Escuela de Administración Industrial',X(-47.2),0,Z(15.8));
    school.userData.photoReference='CAFETERIA-R13';school.userData.visualRevision='ADMIN-R14';
    const blue=mat('#00469b',.88),darkBlue=mat('#103478',.84),beige=mat('#8d8273',.94);
    const metal=mat('#9fa7a9',.38,.65),white=mat('#e7e2cf',.54,.12),red=mat('#b31d29',.52,.15),dark=mat('#20242a',.67);
    const blueRoof=mat('#557d9b',.61,.15);
    function piece(name,w,h,d,x,y,z,m,solid=false){const o=box(school,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=name;return o;}
    // Only this local extension of the plaza is new. Neither safety disk is relocated.
    surface('Administración · vereda local',-50,15.8,8.8,12.2,0,'road');
    // Blue trapezoid with the upper-left step and sloped right side shown in the photograph.
    const profile=[[-5.5,0],[5.5,0],[4.28,5.40],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]];
    const shape=new THREE.Shape();profile.forEach(([u,v],i)=>i?shape.lineTo(Z(u),v):shape.moveTo(Z(u),v));shape.closePath();
    const geo=new THREE.ExtrudeGeometry(shape,{depth:X(.42),bevelEnabled:false});
    const facade=new THREE.Mesh(geo,blue);facade.name='Muro azul principal trapezoidal';facade.rotation.y=Math.PI/2;facade.castShadow=facade.receiveShadow=true;school.add(facade);
    // Collision covers the wall's ground footprint, not the open right-hand view.
    collisions.push({x0:X(-47.2),x1:X(-46.78),z0:Z(10.3),z1:Z(21.3)});
    // R15: el antiguo bloque posterior macizo se sustituye por el patio abierto, no por otro volumen ciego.
    piece('Zócalo azul inferior',.44,.12,10.85,.20,.06,0,darkBlue);
    // White raised hexagonal emblem, with the familiar inset blue SENATI mark.
    const mark=new THREE.Shape();for(let i=0;i<6;i++){const a=i*Math.PI/3,u=Z(.57*Math.cos(a)),v=.57*Math.sin(a);i?mark.lineTo(u,v):mark.moveTo(u,v);}mark.closePath();
    const emblem=new THREE.Mesh(new THREE.ExtrudeGeometry(mark,{depth:.075,bevelEnabled:false}),white);
    emblem.name='Isotipo SENATI en relieve';emblem.rotation.y=Math.PI/2;emblem.position.set(X(.425),4.96,Z(3.04));emblem.castShadow=true;school.add(emblem);
    const markCanvas=document.createElement('canvas');markCanvas.width=markCanvas.height=256;const mc=markCanvas.getContext('2d');mc.clearRect(0,0,256,256);mc.strokeStyle='#123478';mc.lineWidth=22;mc.lineCap='square';mc.lineJoin='miter';mc.beginPath();for(const [i,[x,y]] of [[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())i?mc.lineTo(x,y):mc.moveTo(x,y);mc.stroke();
    const mt=new THREE.CanvasTexture(markCanvas);mt.colorSpace=THREE.SRGBColorSpace;const markFace=new THREE.Mesh(new THREE.PlaneGeometry(Z(1.10),1.10),new THREE.MeshBasicMaterial({map:mt,transparent:true,alphaTest:.08,depthWrite:false}));markFace.name='Marca azul del isotipo';markFace.rotation.y=Math.PI/2;markFace.position.set(X(.425)+.079,4.96,Z(3.04));school.add(markFace);
    // Letter faces with a painted extrusion/shadow, text set exactly as in the reference.
    function lettering(name,lines,w,h,z,y,font,align='center'){
      const c=document.createElement('canvas');c.width=2048;c.height=Math.round(2048*h/w);const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.font='900 '+Math.round(c.height*font)+'px Arial';ctx.textAlign=align;ctx.textBaseline='middle';
      const px=align==='left'?42:c.width/2,step=c.height/lines.length;
      for(const [i,t] of lines.entries()){const py=step*(i+.5);ctx.fillStyle='#142741';ctx.fillText(t,px+13,py+17,c.width-85);ctx.fillStyle='#a7a393';ctx.fillText(t,px+6,py+8,c.width-85);ctx.fillStyle='#eee8d6';ctx.fillText(t,px,py,c.width-85);}
      const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const o=new THREE.Mesh(new THREE.PlaneGeometry(Z(w),h),new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.08,depthWrite:false}));o.name=name;o.rotation.y=Math.PI/2;o.position.set(X(.43),y,Z(z));school.add(o);
    }
    lettering('Texto SENATI',['SENATI'],3.1,.67,3.04,3.92,.81);
    lettering('Texto Escuela de Administración Industrial',['Escuela de','Administración','Industrial'],5.55,2.0,-1.30,4.68,.29,'left');
    // Small blue awning, recessed dark windows and three supports.
    piece('Hueco oscuro bajo toldo',.045,.56,2.52,.435,2.15,1.90,dark);
    for(const z of [.95,1.90,2.85])piece('Marco de ventana bajo toldo',.065,.59,.055,.46,2.15,z,darkBlue);
    const awning=piece('Toldo azul inclinado',.75,.14,2.73,.82,2.48,1.90,blueRoof);awning.rotation.z=-.17;
    for(const z of [.65,1.90,3.15]){beam(school,[X(.45),1.77,Z(z)],[X(1.16),2.42,Z(z)],.055,darkBlue);}
    // Red extinguisher cabinet, cylinder, glass aperture, and two safety plates.
    piece('Gabinete rojo de extintor',.25,.87,.50,.55,1.15,-3.72,red);
    piece('Hueco negro del gabinete',.025,.67,.35,.687,1.15,-3.72,dark);
    const bottle=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.47,12),red);bottle.name='Extintor de la escuela';bottle.position.set(X(.70),1.12,Z(-3.72));school.add(bottle);
    piece('Etiqueta del extintor',.03,.16,.14,.79,1.19,-3.72,white);
    piece('Visor transparente del gabinete',.018,.68,.36,.81,1.15,-3.72,new THREE.MeshPhysicalMaterial({color:'#c9d7df',roughness:.27,transparent:true,opacity:.18,depthWrite:false}));
    for(const z of [-3.72,-4.15])piece('Placa de seguridad',.03,.30,.22,.45,2.13,z,white);
    piece('Placa eléctrica lateral',.035,.37,.34,.45,2.34,4.32,metal);
    // Low wall ends before the cafe corridor. The open strip above and beyond it reveals the cafe.
    piece('Murete azul hacia cafetería',.43,.79,1.62,.20,.395,-6.28,blue,true);
    piece('Remate del murete',.47,.06,1.66,.20,.82,-6.28,darkBlue);
    // R15: retorno y árbol se integran en el patio posterior, sin duplicarlos.
    // Handrail at left edge; retain the existing plaza height and walking system.
    for(const x of [.95,2.25,3.50])beam(school,[X(x),0,Z(5.82)],[X(x),.94,Z(5.82)],.036,metal);
    beam(school,[X(.95),.94,Z(5.82)],[X(3.50),.94,Z(5.82)],.044,metal);
    // Two overhead projectors along the roof line.
    for(const z of [2.3,-1.9]){beam(school,[X(-.12),6.16,Z(z)],[X(-.12),6.96,Z(z)],.035,metal);piece('Foco sobre fachada',.27,.18,.36,.02,6.98,z,dark);piece('Difusor de foco',.025,.12,.27,.17,6.97,z,white);}
  }
  // R15 · Patio posterior de Administración Industrial, referencia fotográfica.
  {
    // Coordinates in the same base plan as R13/R14. +Z faces the rear of the courtyard.
    // Camera looking +Z: east (+X) on left, west (-X) on right.
    const patio=group('Patio interior junto a cafetería',X(-51.35),0,Z(15.4));
    patio.userData.photoReference='CAFETERIA-R13';patio.userData.visualRevision='PATIO-R15';
    const concrete=mat('#888078',.96),concreteLight=mat('#b8b4aa',.93),dark=mat('#343a3c',.84),blue=mat('#00469b',.88),yellow=mat('#e6ac25',.81),brown=mat('#783d33',.81),metal=mat('#aab2b6',.36,.65),white=mat('#e5e1d5',.84),soil=mat('#776752',.98),green=mat('#4b773e',.94);
    concrete.userData.senatiSurface='concrete';concreteLight.userData.senatiSurface='concrete';
    const glass=new THREE.MeshPhysicalMaterial({color:'#607b83',roughness:.26,metalness:0,transparent:true,opacity:.65,depthWrite:false});
    const at=(x,z)=>[X(x+51.35),Z(z-15.4)];
    function part(name,w,h,d,x,y,z,m,solid=false){const [lx,lz]=at(x,z);const o=box(patio,X(w),h,Z(d),lx,y,lz,m,solid);o.name=name;return o;}
    function line(a,b,r=.035,m=metal){const [ax,az]=at(a[0],a[2]),[bx,bz]=at(b[0],b[2]);return beam(patio,[ax,a[1],az],[bx,b[1],bz],r,m);}
    function sign(name,text,w,h,x,y,z,col='#245583',rot=Math.PI){const [lx,lz]=at(x,z);const o=board(patio,text,Z(w),h,lx,y,lz,col,rot);o.name=name;return o;}
    // Footprint ~8.1 × 11 m at standard 56 × 38 m campus scale; plaza stays at Y=0.
    surface('Patio R15 · pavimento de concreto',-51.6,15.35,8.0,11.6,0,'road');
    surface('Acceso al patio R15',-51.35,9.65,5.9,2.2,0,'road');
    // Existing blue facade is retained. Its rear becomes a textured enclosure; west and rear walls form the courtyard.
    part('Muro alto derecho de concreto',.25,5.8,10.9,-55.43,2.9,15.6,concrete,true);
    part('Revestimiento interior del muro azul',.08,5.55,10.3,-47.29,2.775,15.75,concrete);
    // Back wall split to create a real ground-level entrance opening rather than a painted door.
    part('Muro posterior izquierdo',3.48,5.68,.25,-49.08,2.84,21.08,concrete,true);
    part('Muro posterior derecho',2.84,5.68,.25,-54.00,2.84,21.08,concrete,true);
    part('Dintel posterior',1.76,3.16,.25,-51.72,4.10,21.08,concrete);
    // Accessible shallow recessed doorway; closes only at back of recess (unknown interior).
    surface('Umbral posterior del patio',-51.72,21.61,1.70,1.24,0,'tile');
    part('Fondo del acceso inferior',1.76,2.62,.16,-51.72,1.31,22.18,dark,true);
    for(const x of [-52.56,-50.88])part('Lateral del vano posterior',.13,2.55,1.12,x,1.275,21.65,blue,true);
    part('Marco superior acceso azul',1.82,.11,.18,-51.72,2.50,20.90,blue);
    // Upper roof over the back only; open sky remains above the tree and courtyard.
    part('Losa superior y voladizo posterior',8.14,.24,2.55,-51.38,5.66,19.97,concreteLight);
    part('Canto superior de concreto',8.17,.47,.22,-51.38,5.82,18.70,concrete);
    part('Columna central blanca',.29,5.54,.29,-50.15,2.77,18.80,white,true);
    part('Columna lateral del pórtico',.28,5.54,.28,-54.8,2.77,18.8,concrete,true);
    for(const x of [-53.9,-51.5,-49.15])part('Luminaria bajo losa',.35,.025,.20,x,5.525,19.45,white);
    // Horizontal clerestory bands and dark mullions; placed in front of actual walls.
    function band(name,x,z,y,w,h){part(name+' marco',w,h+.09,.065,x,y,z,dark);part(name+' vidrio',w-.08,h,.025,x,y,z-.048,glass);for(let u=-w/2+.20;u<w/2;u+=.43)part('Montante ventana alta',.034,h,.035,x+u,y,z-.068,dark);}
    band('Ventanal horizontal superior',-51.35,20.91,5.03,7.55,.47);
    band('Ventanal inferior izquierdo',-49.1,20.91,2.20,3.15,.33);
    band('Ventanal inferior derecho',-54.05,20.91,2.20,2.65,.33);
    part('Vierteaguas rojizo superior',7.7,.075,.12,-51.36,4.73,20.79,brown);
    // Existing R14 tree is replaced by a single tree in the actual open center.
    // El árbol se conserva en el patio; se añade follaje natural a su copa.
    const treeGroup=tree(-48.62,10.65,.60,false,true,6.15);treeGroup.name='Árbol central del patio R15';
    // El alcorque ahora es la jardinera azul R16 en la boca del patio.
    // Additional low foliage and irregular bark branching are visual only.
    for(let i=0;i<7;i++){const o=new THREE.Mesh(leafGeo,green);o.name='Follaje bajo del árbol';o.scale.set(.52,.38,.52);o.position.set(X(-48.62)+Math.cos(i*2.4)*.62,3.95+(i%3)*.28,Z(10.65)+Math.sin(i*2.4)*.52);o.castShadow=true;root.add(o);}
    // Two flights: 18 risers × 0.17 m = 3.06 m. Tread 0.29 m, 1.55 m clear width.
    // The height map is the existing exterior stairs surface, not solid obstacles per tread.
    const stairX=-54.22,stairW=1.55,step=.29,rise=.17,z0=11.15,mid=z0+9*step,second=mid+1.12,end=second+9*step,top=18*rise;
    function flight(label,from,low){for(let i=0;i<9;i++){const h=low+(i+1)*rise;part(label+' · peldaño '+(i+1),stairW,h,step,stairX,h/2,from+(i+.5)*step,yellow);part('Nariz de peldaño',stairW,.026,.045,stairX,h+.009,from+i*step+.025,brown);}
      surfaces.push({stairs:true,x:X(stairX),z:Z(from+9*step/2),rot:Math.PI,w:X(stairW),run:Z(9*step),low,high:low+9*rise});}
    function deck(name,a,b,y){part(name,stairW,y,b-a,stairX,y/2,(a+b)/2,concreteLight);surfaces.push({x0:X(stairX-stairW/2),x1:X(stairX+stairW/2),z0:Z(a),z1:Z(b),y});}
    flight('Tramo inferior',z0,0);deck('Descanso intermedio',mid,second,9*rise);flight('Tramo superior',second,9*rise);deck('Descanso superior',end,19.35,top);
    // Profile of blue sidewall follows steps and landings, with continuous reddish coping.
    const edge=stairX+stairW/2+.11,wallHeight=.82;
    const parapetPoints=[[z0,0],[mid,9*rise],[second,9*rise],[end,top],[19.35,top]];
    for(let i=0;i<parapetPoints.length-1;i++){const [a,ya]=parapetPoints[i],[b,yb]=parapetPoints[i+1];const g=new THREE.Mesh(slopeBlock(X(.20),Z(b-a),yb+wallHeight,ya+wallHeight,0,0),blue);g.name='Parapeto azul escalonado';const [lx,lz]=at(edge,(a+b)/2);g.position.set(lx,0,lz);g.castShadow=g.receiveShadow=true;patio.add(g);line([edge,ya+wallHeight,a],[edge,yb+wallHeight,b],.063,brown);
      collisions.push({x0:X(edge-.10),x1:X(edge+.10),z0:Z(a),z1:Z(b)});}
    // Wall-side handrail and a closed upper landing guard (no invented connection to another floor).
    const railX=-55.14;
    for(let i=0;i<parapetPoints.length-1;i++){const [a,ya]=parapetPoints[i],[b,yb]=parapetPoints[i+1];line([railX,ya+1.0,a],[railX,yb+1.0,b],.035);line([railX,ya+.78,a],[railX,ya+1,a],.027);}
    part('Protección final del descanso superior',stairW,.96,.12,stairX,top+.48,19.38,blue,true);
    part('Remate de la protección superior',stairW,.075,.17,stairX,top+1,19.38,brown);
    // Upper door represented as closed; photo gives no information about the room beyond.
    part('Puerta superior cerrada',1.03,2.15,.12,-54.2,4.15,20.85,dark);
    part('Marco superior azul',1.15,.10,.14,-54.2,5.25,20.82,blue);
    // Notices and benches at human scale, clear of the stair entry and tree.
    part('Banco murete izquierdo',.57,.46,5.15,-47.87,.23,17.0,concrete,true);
    part('Coronación rojiza del banco',.63,.085,5.18,-47.87,.505,17.0,brown);
    part('Banco de fondo',2.75,.46,.60,-49.16,.23,20.44,concrete,true);
    part('Asiento de fondo',2.79,.085,.64,-49.16,.505,20.44,brown);
    part('Marco de comunicados',1.64,1.02,.08,-49.4,1.52,20.75,white);
    sign('Cartelera COMUNICADOS','COMUNICADOS\nHORARIOS · AVISOS',1.48,.88,-49.4,1.52,20.69,'#31577d');
    for(let i=0;i<6;i++)part('Hoja de comunicado',.17,.18,.012,-49.98+i*.21,1.31,20.676,white);
    part('Tablero azul bajo escalera',.075,1.18,1.63,-53.22,1.50,15.12,blue);
    for(let i=0;i<8;i++)part('Aviso en tablero azul',.02,.31,.24,-53.17,1.28+Math.floor(i/4)*.44,14.53+(i%4)*.37,white);
    // Five labelled waste bins, safely beside stair parapet, not on walking route.
    const bins=['#2459af','#deded7','#9fa4a5','#785343','#353a3d'];
    for(let i=0;i<5;i++){const z=12.9+i*.46,m=mat(bins[i],.72);part('Contenedor reciclaje '+(i+1),.43,.73,.40,-52.77,.365,z,m,true);part('Tapa contenedor',.46,.12,.43,-52.77,.79,z,m);part('Etiqueta reciclaje',.016,.21,.23,-52.54,.45,z,white);}
    sign('Señal de salida del patio','SALIDA',.65,.34,-54.85,3.7,20.69,'#2c8054');
    for(const z of [12.1,18.1]){part('Canaleta de pavimento',4.1,.008,.038,-50.6,.012,z,dark);}
  }
  // R16 · frente completo de cafetería según fotografía; no altera pirámide ni los recorridos restantes.
  {
    const zone=group('Plaza cafetería · reconstrucción R16');zone.userData.photoReference='CAFETERIA-R13';zone.userData.visualRevision='PLAZA-R16';
    const blue=mat('#00469b',.89),stone=mat('#898276',.97),trim=mat('#783e35',.83),metal=mat('#777f83',.83,.35),frame=mat('#252a2e',.68,.35),red=mat('#b52630',.64,.25),yellow=mat('#d2aa4d',.88),soil=mat('#71654d',.96),leaf=mat('#496b37',.94),bark=mat('#71604d',.98);
    stone.userData.senatiSurface='concrete';blue.userData.senatiSurface='concrete';metal.userData.senatiSurface='metal';bark.userData.senatiSurface='bark';
    function part(n,w,h,d,x,y,z,m,solid=false){const o=box(zone,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=n;return o;}
    function mark(n,x,z,meta){const o=new THREE.Group();o.name=n;o.position.set(X(x),0,Z(z));o.userData.campusAction=meta;zone.add(o);return o;}
    // Close the view beyond the open side corridor, not the circulation in front of it.
    // R17 elimina solamente el tapón ficticio R16: paso libre a la salida posterior.
    part('Remate de cubierta del pasaje',1.05,.18,2.24,-55.10,2.81,7.55,metal);
    // The side of the staircase seen from the plaza: continuous beige volume, blue diagonal base.
    const profile=new THREE.Shape();profile.moveTo(Z(0),0);profile.lineTo(Z(2.10),0);profile.lineTo(Z(2.10),.70);profile.lineTo(0,2.42);profile.closePath();
    const skirt=new THREE.Mesh(new THREE.ExtrudeGeometry(profile,{depth:X(.12),bevelEnabled:false}),blue);skirt.name='Zócalo azul diagonal junto a cafetería';skirt.rotation.y=Math.PI/2;skirt.position.set(X(-54.36),0,Z(11.12));zone.add(skirt);
    // Blue planter beside the school, outside the two tested access routes.
    part('Jardinera azul frontal',.88,.58,1.52,-48.62,.29,10.65,blue,true);
    part('Tierra jardinera azul',.68,.035,1.32,-48.62,.60,10.65,soil);
    // Reuse the R15 tree rather than duplicate it: richer silhouette of the existing crown.
    const treeRoot=root.getObjectByName('Árbol central del patio R15');
    const moving=[];const dummy=new THREE.Object3D();
    const foliageGeo=new THREE.IcosahedronGeometry(1,1),flowerMat=mat('#bc683f',.88);
    function clustered(parent,n,center,radius,m,flower=false){const inst=new THREE.InstancedMesh(foliageGeo,m,n);inst.name=flower?'Flores anaranjadas':'Follaje irregular instanciado';for(let i=0;i<n;i++){const a=i*2.399963,rr=radius*Math.sqrt((i+.5)/n);dummy.position.set(center[0]+Math.cos(a)*rr,center[1]+Math.sin(i*3.1)*radius*.42,center[2]+Math.sin(a)*rr);const s=(flower?.09:.31)*(1+(i%5)*.12);dummy.scale.set(s*1.4,s,s*1.15);dummy.rotation.set(i*.13,a,i*.07);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);}inst.instanceMatrix.needsUpdate=true;inst.castShadow=!flower;inst.receiveShadow=true;inst.computeBoundingSphere();parent.add(inst);return inst;}
    if(treeRoot){const crown=new THREE.Group();crown.name='Copa natural R16';treeRoot.add(crown);clustered(crown,62,[0,5.55,0],1.65,leaf);clustered(crown,26,[0,6.15,.12],1.55,flowerMat,true);moving.push(crown);treeRoot.traverse(o=>{if(o.isMesh&&o.material===M.trunk)o.material=bark;});}
    // Right planter, beyond the terrace; two palms have different heights and geometry.
    part('Jardinera de palmeras',3.30,.48,4.0,-49.15,.24,-10.72,stone,true);
    part('Tierra de jardinera de palmeras',3.07,.055,3.75,-49.15,.505,-10.72,soil);
    part('Borde de jardinera de palmeras',.14,.09,4.0,-47.45,.52,-10.72,trim);
    function palm(x,z,h){const g=new THREE.Group();g.name='Palmera de hojas tridimensionales';g.position.set(X(x),.53,Z(z));zone.add(g);
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.25,h,10,10),bark);trunk.position.y=h/2;trunk.castShadow=true;g.add(trunk);
      const rings=new THREE.InstancedMesh(new THREE.TorusGeometry(.19,.025,4,10),bark,Math.floor(h/.32));for(let i=0;i<rings.count;i++){dummy.position.set(0,.25+i*.32,0);dummy.rotation.set(Math.PI/2,0,0);dummy.scale.setScalar(1.12-i/rings.count*.27);dummy.updateMatrix();rings.setMatrixAt(i,dummy.matrix);}rings.instanceMatrix.needsUpdate=true;g.add(rings);
      const canopy=new THREE.Group();canopy.position.y=h;g.add(canopy);moving.push(canopy);
      for(let i=0;i<12;i++){const a=i*Math.PI/6,reach=1.55+(i%3)*.24,verts=[],idx=[];for(let j=0;j<=8;j++){const t=j/8,rad=reach*t,yy=.65*Math.sin(Math.PI*t)-.75*t*t,w=.27*Math.sin(Math.PI*t)+.018;for(const side of [-1,0,1])verts.push(Math.cos(a)*rad+Math.sin(a)*side*w,yy+(side===0?.065:0),Math.sin(a)*rad-Math.cos(a)*side*w);if(j<8){const k=j*3;idx.push(k,k+3,k+1,k+1,k+3,k+4,k+1,k+4,k+2,k+2,k+4,k+5);}}
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();const o=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:i%3===0?'#657942':'#3f6b35',roughness:.94,side:THREE.DoubleSide}));o.castShadow=true;canopy.add(o);}
    }
    palm(-49.9,-11.60,7.8);palm(-48.70,-9.55,6.65);
    clustered(zone,42,[X(-48.55),2.1,Z(-10.8)],.89,leaf);
    // Posterior blue building behind terrace: separate depth from cafeteria, constrained to existing campus bounds.
    part('Edificio azul posterior terraza',1.35,4.55,6.0,-55.965,2.275,-6.55,blue,true);
    part('Zócalo beige edificio posterior',.36,1.15,6.0,-55.42,.575,-6.55,stone);
    part('Remate superior edificio posterior',.65,.20,6.15,-55.36,4.59,-6.55,blue);
    for(const z of [-8.45,-6.85,-5.25]){part('Marco negro ventana posterior',.09,.90,.88,-55.24,3.25,z,frame);part('Cristal ventana posterior',.035,.76,.72,-55.18,3.25,z,M.glass);part('Montante ventana posterior',.06,.78,.04,-55.15,3.25,z,frame);}
    for(let j=0;j<14;j++){const z=-9.40+j*.43;beam(zone,[X(-55.37),4.69,Z(z)],[X(-55.37),5.05,Z(z+.21)],.014,metal);beam(zone,[X(-55.37),5.05,Z(z+.21)],[X(-55.37),4.69,Z(z+.43)],.014,metal);}
    // Dense right tree has a grounded trunk and multiple branching volumes; sparse tree behind the umbrellas.
    const rightTree=new THREE.Group();rightTree.name='Árbol denso extremo derecho R17';rightTree.position.set(X(-49.55),.53,Z(-12.10));rightTree.userData.photoReference='CAFETERIA-R13';zone.add(rightTree);
    beam(rightTree,[0,0,0],[.14,4.5,.08],.17,bark);for(let j=0;j<7;j++){const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a);beam(rightTree,[.10,2.0+j*.27,0],[dx*1.1,4.4+j*.20,dz*.85],.065,bark);clustered(rightTree,23,[dx*.85,4.5+j*.20,dz*.70],.75,leaf);}
    const bare=new THREE.Group();bare.name='Árbol posterior de ramas finas';bare.position.set(X(-54.4),0,Z(-8.70));bare.userData.photoReference='CAFETERIA-R13';zone.add(bare);beam(bare,[0,0,0],[.18,3.75,0],.10,bark);
    for(let j=0;j<11;j++){const a=j*2.399963,dx=Math.cos(a),dz=Math.sin(a),y=2.15+j*.12;beam(bare,[.1,y,0],[dx*.95,y+1.2,dz*.82],.035,bark);for(let k=0;k<3;k++)beam(bare,[dx*.67,y+.82,dz*.57],[dx*(1.1+k*.12)+dz*.24,y+1.25+k*.15,dz*(1.0+k*.08)-dx*.24],.015,bark);}
    // Industrial longitudinal roof behind the existing grey container, no invented interior.
    surface('Plataforma industrial junto a cafetería',-53.48,-14.65,4.80,11.0,0,'road');
    part('Cerramiento posterior industrial',.20,3.40,10.60,-55.15,1.70,-14.75,stone,true);
    const roof=part('Cubierta industrial inclinada',3.25,.15,10.70,-53.57,4.04,-14.75,metal);roof.rotation.z=.09;
    for(const z of [-19.8,-16.45,-13.1,-9.75]){part('Columna metálica industrial',.17,3.80,.17,-52.05,1.90,z,frame,true);part('Viga transversal industrial',3.14,.16,.17,-53.50,3.76,z,frame);}
    part('Viga longitudinal industrial',.18,.27,10.55,-52.05,3.74,-14.75,frame);
    // Actual ribbed front of existing support container, relative to its fixed mesh dimensions.
    const corr=new THREE.InstancedMesh(boxGeo,metal,18);corr.name='Nervaduras de cerramiento metálico';for(let i=0;i<18;i++){dummy.position.set(X(-49)+2.78,1.40,Z(-15)-1.25+i*.147);dummy.scale.set(.065,2.57,.035);dummy.rotation.set(0,0,0);dummy.updateMatrix();corr.setMatrixAt(i,dummy.matrix);}corr.instanceMatrix.needsUpdate=true;corr.receiveShadow=true;zone.add(corr);
    const notice=board(zone,'SEGURIDAD INDUSTRIAL\nUSAR EPP\nACCESO AUTORIZADO',.94,.72,X(-49)+2.83,2.32,Z(-15), '#345c80',Math.PI/2);notice.name='Cartel de seguridad industrial';
    mark('Información de seguridad industrial',-45.65,-15,{kind:'info',title:'Seguridad industrial',body:'En los talleres, utiliza el equipo de protección indicado y sigue las instrucciones del responsable. Simulación educativa.',range:1.4,priority:-2});
    // Seating adjacent to container, separated from the circulation strip.
    part('Banca de descanso industrial',.55,.45,2.50,-45.7,.225,-17.20,stone,true);part('Asiento banca industrial',.58,.08,2.53,-45.7,.49,-17.20,trim);
    for(const z of [-17.95,-17.20,-16.45])mark('Asiento descanso industrial',-45.7,z,{kind:'bench',title:'Sentarse · banca exterior',seatTop:.53,yaw:-Math.PI/2,range:1.35});
    // Small raised walkway with open gaps for level approaches; keep security disks and route unchanged.
    surface('Vereda elevada cafetería R16',-44.9,-.5,1.0,8.7,.13,'road');
    for(const [z,len] of [[-3.65,2.2],[2.70,2.25]])part('Bordillo amarillo de vereda',.12,.13,len,-44.38,.065,z,yellow);
    // Hydrant is a volumetric landmark on the plaza, never inside a safety disk.
    const hydrant=new THREE.Group();hydrant.name='Hidrante rojo cafetería';hydrant.position.set(X(-44.75),0,Z(4.10));zone.add(hydrant);
    for(const [r1,r2,h,y] of [[.23,.25,.12,.06],[.12,.14,.95,.59],[.18,.15,.16,1.12]]){const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,16),red);o.position.y=y;o.castShadow=true;hydrant.add(o);}
    for(const s of [-1,1]){const o=new THREE.Mesh(new THREE.CylinderGeometry(.10,.10,.18,12),red);o.rotation.z=Math.PI/2;o.position.set(s*.19,.82,0);hydrant.add(o);}
    collisions.push({x0:X(-44.75)-.24,x1:X(-44.75)+.24,z0:Z(4.1)-.24,z1:Z(4.1)+.24});
    mark('Hidrante · información',-44.2,4.1,{kind:'info',title:'Hidrante contra incendios',body:'Equipo de emergencia. No manipular sin autorización y capacitación.',range:1.25});
    // Keep the two existing discs in their original positions; match the specified palette and text.
    for(const g of root.children.filter(o=>o.name==='Zona de seguridad circular')){const disk=g.children.find(o=>o.geometry?.type==='CircleGeometry'),ring=g.children.find(o=>o.geometry?.type==='RingGeometry');if(disk)disk.material=mat('#679b89',.94);if(ring)ring.material=yellow;const label=g.children.find(o=>o.geometry?.type==='PlaneGeometry');if(label){g.remove(label);label.geometry.dispose();label.material.map?.dispose();label.material.dispose();const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d');ctx.clearRect(0,0,1024,512);ctx.fillStyle='#f0f0e8';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 156px Arial';ctx.fillText('ZONA',512,156,940);ctx.fillText('SEGURA',512,345,940);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const paint=new THREE.Mesh(new THREE.PlaneGeometry(5.45,2.72),new THREE.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.1,depthWrite:false}));paint.name='Pintura ZONA SEGURA';paint.position.y=.012;paint.rotation.x=-Math.PI/2;paint.rotateZ(Math.PI/2);g.add(paint);}}
    // Courtyard information, recycling activity and seating anchors.
    for(let i=0;i<5;i++)mark('Reciclaje '+i,-52.25,12.9+i*.46,{kind:'recycle',title:'Separar residuos',range:1.0,priority:-2});
    mark('Panel de comunicados',-49.4,19.45,{kind:'info',title:'Comunicados de Administración Industrial',body:'Consulta los avisos y horarios en los canales oficiales de tu escuela. Panel de simulación.',range:1.35,priority:-2});
    for(const z of [15.5,17,18.5])mark('Banco patio',-47.87,z,{kind:'bench',title:'Sentarse · banco del patio',seatTop:.55,yaw:Math.PI/2,range:1.4});
    // Simple 3D geographic relief, not a photographic backdrop. Outside walkable bounds.
    const ridge=group('Relieve lejano de Lima R16',X(-187),-1.3,0);ridge.userData.visualOnly=true;
    for(let layer=0;layer<2;layer++){const v=[],indices=[],n=90;for(let i=0;i<=n;i++){const z=-160+i*320/n,y=12+5*Math.sin(i*.17+layer)+2.5*Math.cos(i*.34)+1.4*Math.sin(i*.69);v.push(-layer*26,0,Z(z),-layer*26-X(6+5*Math.sin(i*.45)),Math.max(4,y+layer*6),Z(z));if(i<n){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(indices);g.computeVertexNormals();const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:layer?'#a6a8ae':'#92969e',roughness:1,side:THREE.DoubleSide}));ridge.add(o);}
    // Two lightweight local NPCs: cashier behind counter and a walking student on clear plaza strip.
    const skin=mat('#ba8e6b',.85),shirt=mat('#145395',.87),pants=mat('#26323d',.89),hair=mat('#3a3029',.94);
    function npc(n,x,z,yaw){const g=new THREE.Group();g.name=n;g.position.set(X(x),0,Z(z));g.rotation.y=yaw;zone.add(g);
      const torso=box(g,.39,.52,.24,0,1.12,0,shirt);const head=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),skin);head.position.y=1.52;g.add(head);const cap=new THREE.Mesh(new THREE.SphereGeometry(.172,12,8,0,Math.PI*2,0,Math.PI*.52),hair);cap.position.y=1.55;g.add(cap);const limbs=[];
      for(const side of [-1,1]){const arm=new THREE.Group();arm.position.set(side*.25,1.34,0);g.add(arm);box(arm,.12,.43,.13,0,-.21,0,skin);const leg=new THREE.Group();leg.position.set(side*.105,.86,0);g.add(leg);box(leg,.17,.72,.19,0,-.36,0,pants);box(leg,.18,.11,.25,0,-.75,.03,frame);limbs.push(arm,leg);}g.traverse(o=>{if(o.isGroup)o.userData.photoReference='CAFETERIA-R13';});return {g,limbs};}
    const cashier=npc('NPC atención de cafetería',-55.75,1.38,Math.PI),student=npc('NPC estudiante del patio',-45.3,.1,0);
    root.userData.tickCafeR16=(time,player)=>{root.getObjectByName('Cafetería y caseta técnica')?.userData.updateDoors?.(time,player);const t=time*.001;for(let i=0;i<moving.length;i++){moving[i].rotation.z=.022*Math.sin(t*1.15+i);moving[i].rotation.x=.013*Math.cos(t*.92+i);}cashier.limbs[0].rotation.x=-.2-.18*Math.sin(t*2);cashier.limbs[2].rotation.x=-.22-.14*Math.cos(t*2.2);const phase=t*.42;student.g.position.z=Z(.4+1.65*Math.sin(phase));student.g.rotation.y=Math.cos(phase)>0?0:Math.PI;const swing=.45*Math.sin(t*7);student.limbs[0].rotation.x=swing;student.limbs[1].rotation.x=-swing;student.limbs[2].rotation.x=-swing;student.limbs[3].rotation.x=swing;};
  }
  // END CAFETERIA PHOTO UPDATE
  buildCafeRearAnnex({root,X,Z,group,box,beam,surface,mat,board});
  const tech=group('Caseta con puertas grises y avisos',X(-28.7),0,Z(16.2));box(tech,4.3,2.8,3.1,0,1.4,0,M.white);box(tech,4.5,.16,3.3,0,2.9,0,M.white);for(const zz of [-.8,.8]){box(tech,.04,2.25,1.3,-2.17,1.16,zz,M.stone);board(tech,'⚠\nRIESGO ELÉCTRICO',.9,.55,-2.20,1.9,zz,'#9b7625',-Math.PI/2);}
  // BEGIN ETI PHOTO UPDATE
  // R19 · Looking toward -Z: left = -X, right = +X. Dimensions estimated in base campus metres.
  const etiZone=group('ETI y patio de circulación R19');etiZone.userData.photoReference='CAFETERIA-R13';etiZone.userData.visualRevision='ETI-R19';etiZone.userData.accessRevision='ETI-ACCESS-R19.3';
  {
    const steel=mat('#737d80',.84,.34),dark=mat('#292f34',.82,.25),white=mat('#d9d9d3',.94),blue=mat('#16447b',.90),beige=mat('#898276',.96),red=mat('#a32d38',.83),rubber=mat('#292b2c',.96),cardboard=mat('#a98054',.96),green=mat('#3f6136',.95),yellow=mat('#d2aa4d',.92);
    for(const m of [white,beige,blue])m.userData.senatiSurface='concrete';steel.userData.senatiSurface='metal';
    const dummy=new THREE.Object3D();
    function part(n,w,h,d,x,y,z,m,solid=false){const o=box(etiZone,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=n;return o;}
    function action(n,x,z,body){const g=new THREE.Group();g.name=n;g.position.set(X(x),0,Z(z));g.userData.campusAction={kind:'info',title:n,body,range:1.45,priority:-2};etiZone.add(g);return g;}
    function bars(name,list,m,parent=etiZone){const mesh=new THREE.InstancedMesh(boxGeo,m,list.length);mesh.name=name;for(let i=0;i<list.length;i++){const [x,y,z,w,h,d]=list[i];dummy.position.set(X(x),y,Z(z));dummy.scale.set(X(w),h,Z(d));dummy.rotation.set(0,0,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);}mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;}
    // Rebuild the existing container in place and stack a second unit, as photographed.
    const container=group('Contenedor gris de apoyo',X(-49),0,Z(-15));container.userData.photoReference='CAFETERIA-R13';
    function unit(y,n){const g=new THREE.Group();g.name=n;g.userData.photoReference='CAFETERIA-R13';container.add(g);
      box(g,X(5.5),2.65,Z(2.7),0,y+1.325,0,steel,y===0);
      for(const z of [-1.37,1.37]){const ribs=[];for(let i=0;i<28;i++)ribs.push([-2.61+i*.193,y+1.33,z,.055,2.39,.085]);bars('Corrugado longitudinal de acero',ribs,steel,g);}
      for(const x of [-2.77,2.77])for(const z of [-1.31,1.31])box(g,X(.12),2.69,Z(.13),X(x),y+1.325,Z(z),dark);
      for(const z of [-1.37,1.37])for(const h of [.09,2.55])box(g,X(5.60),.15,Z(.12),0,y+h,Z(z),dark);
      for(const z of [-.67,.67]){box(g,X(.06),2.35,Z(1.23),X(2.78),y+1.33,Z(z),steel);for(const h of [.28,2.35])box(g,X(.10),.16,Z(.21),X(2.83),y+h,Z(z),dark);for(const dz of [-.36,.36])box(g,X(.09),2.09,Z(.045),X(2.85),y+1.32,Z(z+dz),M.steel);box(g,X(.12),.07,Z(.28),X(2.91),y+1.14,Z(z),dark);}
      for(const x of [-2.55,2.55])for(const z of [-1.15,1.15])box(g,X(.35),.15,Z(.35),X(x),y+.075,Z(z),dark);
      return g;
    }
    unit(0,'Contenedor inferior R19');unit(2.65,'Contenedor superior R19');
    // Existing R16 safety sign remains at the exposed end of the lower container.
    // ETI building: front -18.9, back -28.2; two levels, no invented upper classroom layout.
    const eti=group('Escuela de Tecnologías de la Información',X(-46.3),0,Z(-23.5));eti.userData.photoReference='CAFETERIA-R13';eti.userData.visualRevision='ETI-R19';
    function ep(n,w,h,d,x,y,z,m,solid=false){const o=box(eti,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=n;return o;}
    surface('Planta baja ETI y acceso',-46.3,-23.5,5.7,9.5,0,'road');
    surface('Galería peatonal y estacionamiento ETI',-43.25,-23.85,2.5,8.6,0,'road');
    ep('Muro frontal ETI soporte del banner',5.65,6.18,.25,0,3.09,4.62,blue,true);
    ep('Muro posterior ETI',5.65,6.18,.24,0,3.09,-4.62,white,true);
    ep('Muro izquierdo ETI',.25,6.18,9.05,-2.72,3.09,0,white,true);
    ep('Losa entre niveles ETI',5.67,.23,9.32,0,3.10,0,white);
    ep('Fachada superior blanca ETI',.20,2.84,9.25,2.73,4.63,0,white);
    // Ground floor recessed by 0.75 m, right side entrance is a real gap.
    for(const [z,d] of [[-3.25,2.65],[1.95,5.05]])ep('Muro retranqueado planta inferior',.20,2.88,d,1.95,1.44,z,beige,true);
    for(const z of [-4.42,0,4.39])ep('Pilar inferior ETI',.25,3.0,.25,2.65,1.5,z,white,true);
    ep('Dintel acceso ETI',.30,.40,1.48,1.95,2.68,-1.25,blue);
    const glazing=new THREE.MeshPhysicalMaterial({color:'#526c76',roughness:.27,transparent:true,opacity:.75,depthWrite:false});
    for(let j=0;j<7;j++){const z=-3.75+j*1.25;ep('Marco ventana superior ETI '+(j+1),.065,1.55,1.12,2.86,4.73,z,dark);ep('Vidrio ventana superior ETI',.035,1.40,.96,2.905,4.73,z,glazing);ep('Montante ventana ETI',.06,1.42,.05,2.94,4.73,z,dark);}
    ep('Jardinera longitudinal ETI',.57,.40,8.85,2.96,3.61,0,white);
    ep('Tierra de jardinera ETI',.43,.045,8.70,2.99,3.83,0,cardboard);
    const foliage=new THREE.InstancedMesh(leafGeo,green,60);foliage.name='Vegetación jardinera segundo nivel';for(let i=0;i<60;i++){dummy.position.set(X(2.98)+(i%2-.5)*.13,3.95+(i%3)*.05,Z(-4.22+i*.143));dummy.scale.set(.17,.22,.15);dummy.rotation.set(i*.27,i*.41,0);dummy.updateMatrix();foliage.setMatrixAt(i,dummy.matrix);}foliage.instanceMatrix.needsUpdate=true;foliage.computeBoundingSphere();eti.add(foliage);
    const roof=ep('Cubierta metálica inclinada ETI',6.12,.17,9.78,0,6.29,0,blue);roof.rotation.z=-.065;
    const roofEdge=ep('Alero sobresaliente ETI',6.16,.16,.35,0,6.29,4.84,dark);roofEdge.rotation.z=-.065;
    // Isolated high-res institutional banner. Text limited to legible identity; small copy represented as unreadable graphic strokes.
    const c=document.createElement('canvas');c.width=1024;c.height=1280;const ctx=c.getContext('2d');ctx.fillStyle='#071c3b';ctx.fillRect(0,0,1024,1280);
    ctx.fillStyle='#092a56';ctx.fillRect(0,0,1024,800);for(let j=0;j<9;j++){const x=32+j*113;ctx.fillStyle=j%2?'#123d6c':'#0a2449';ctx.fillRect(x,45,86,650);for(let k=0;k<19;k++){ctx.fillStyle=(k+j)%4===0?'#45b8ed':'#1a5589';ctx.fillRect(x+8,70+k*30,65,4);ctx.fillStyle='#7ed0f4';ctx.fillRect(x+13,75+k*30,5,5);}}
    ctx.fillStyle='#e5edf5';ctx.textAlign='left';ctx.font='bold 58px Arial';ctx.fillText('ETI',735,90,230);ctx.font='bold 44px Arial';ctx.fillText('SENATI',735,145,255);
    ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3,x=678+38*Math.cos(a),y=91+38*Math.sin(a);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.strokeStyle='#12355c';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(695,76);ctx.lineTo(667,76);ctx.lineTo(660,90);ctx.lineTo(695,96);ctx.lineTo(688,108);ctx.lineTo(662,108);ctx.stroke();
    ctx.fillStyle='#06152b';ctx.fillRect(0,520,1024,285);ctx.fillStyle='#f2f4f4';ctx.font='bold 62px Arial';for(const [j,t] of ['ESCUELA DE','TECNOLOGÍAS DE','LA INFORMACIÓN'].entries())ctx.fillText(t,50,598+j*72,930);
    ctx.fillStyle='#07529a';ctx.fillRect(0,805,1024,305);ctx.fillStyle='#93b9d8';for(let j=0;j<10;j++)for(let col=0;col<2;col++)ctx.fillRect(54+col*492,844+j*22,250+((j*71)%150),3);
    ctx.fillStyle='#e7e9e6';ctx.fillRect(0,1110,1024,170);ctx.fillStyle='#8d9ca9';for(let j=0;j<5;j++)ctx.fillRect(70+j*192,1180,85,8);
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const poster=new THREE.Mesh(new THREE.PlaneGeometry(X(5.40),5.94),new THREE.MeshBasicMaterial({map:tex}));poster.name='Banner institucional ETI R19';poster.position.set(0,3.10,Z(4.76));eti.add(poster);
    action('Información Escuela de Tecnologías de la Información',-43.0,-19.1,'Escuela de Tecnologías de la Información (ETI) · SENATI. Consulta la oferta académica vigente en los canales oficiales. El banner reproduce únicamente el texto identificable en la referencia.');
    action('Acceso planta baja ETI',-43.0,-24.75,'Acceso al espacio de recepción recreado. Las aulas superiores no se modelan sin fotografías adicionales.');
    // R19.3: the photo shows a vehicle access. The previous stairs overlapped the solid
    // plaza ending at Z=-23, while the multiplayer client used a second, hardcoded height.
    // Build a single sloped deck beginning exactly at the plaza edge, with no middle handrail.
    // Both geometry and heightAt use identical scaled extents. Side guards block lateral falls.
    const access={x:-39,z:-25,w:5.5,run:4,low:-1.15,high:0};
    const accessRamp=group('Rampa continua de acceso industrial R19.3',X(access.x),0,Z(access.z));accessRamp.userData.photoReference='CAFETERIA-R13';accessRamp.userData.accessRevision='ETI-ACCESS-R19.3';accessRamp.rotation.y=Math.PI;
    const aw=X(access.w),ar=Z(access.run);
    const deck=new THREE.Mesh(slopeBlock(aw,ar,access.low,access.high,-1.30,-1.30),beige);deck.name='Pavimento transitable de acceso ETI';deck.receiveShadow=true;accessRamp.add(deck);
    surfaces.push({ramp:true,x:X(access.x),z:Z(access.z),rot:Math.PI,w:aw,run:ar,low:access.low,high:access.high});
    for(const side of [-1,1]){const edge=side*(aw/2+.07);
      const guard=new THREE.Mesh(slopeBlock(.14,ar,access.low+.16,access.high+.16,-1.30,-1.30),beige);guard.name='Bordillo lateral rampa ETI';guard.position.x=edge;guard.receiveShadow=true;accessRamp.add(guard);
      rail(accessRamp,[edge,access.low,ar/2],[edge,access.high,-ar/2]);
      const gx=X(access.x)-edge;collisions.push({x0:gx-.075,x1:gx+.075,z0:Z(-27),z1:Z(-23)});
    }
    // Rebuild the three existing fence groups, not duplicate them.
    function grid(g,w){const list=[];for(let x=0;x<=w+.001;x+=.25)list.push([x,1.2,0,.035,2.38,.035]);for(let y=.15;y<2.4;y+=.27)list.push([w/2,y,0,w,.028,.035]);bars('Malla negra cuadriculada',list,dark,g);box(g,X(w),.075,.065,X(w/2),2.43,0,dark);box(g,X(w),.075,.065,X(w/2),.08,0,dark);}
    const fixed=group('Reja junto a los contenedores',X(-43.55),0,Z(-20.5));fixed.userData.photoReference='CAFETERIA-R13';grid(fixed,1.35);box(fixed,X(1.35),.10,Z(.10),X(.675),.08,0,dark,true);
    for(const x of [-42.05,-35.95])part('Columna de portón central',.16,2.65,.16,x,1.325,-20.5,dark,true);
    const gateL=group('Portón abierto de paso al taller',X(-42.05),0,Z(-20.5)),gateR=group('Portón abierto de paso al taller',X(-35.95),0,Z(-20.5));for(const g of [gateL,gateR]){g.userData.photoReference='CAFETERIA-R13';grid(g,2.85);}
    gateL.rotation.y=Math.PI/2;gateR.rotation.y=Math.PI/2;
    for(const x of [-42.05,-35.95])collisions.push({x0:X(x)-.05,x1:X(x)+.05,z0:Z(-23.35),z1:Z(-20.5)});
    // Both leaves park longitudinally along the sides; the 6.1 m centre route is permanently unobstructed.
    // A panel explains access; no automatic closing on remote players or protocol change.
    action('Portón de acceso industrial',-41.0,-19.4,'Portón mantenido abierto para el recorrido. Circula por la zona central y respeta la señalización. En el campus real, el acceso a talleres depende del personal autorizado.');
    // Additional small safety zone observed beyond the two original discs; paint lies directly on plaza.
    const disk=group('Zona de seguridad ETI R19',X(-43.0),.023,Z(-17.0));disk.userData.photoReference='CAFETERIA-R13';const fill=new THREE.Mesh(new THREE.CircleGeometry(Math.min(X(1.13),Z(1.13)),48),mat('#679b89',.94));fill.rotation.x=-Math.PI/2;disk.add(fill);
    const radius=Math.min(X(1.13),Z(1.13)),ring=new THREE.Mesh(new THREE.RingGeometry(radius-.08,radius+.025,48),yellow);ring.rotation.x=-Math.PI/2;ring.position.y=.003;disk.add(ring);
    const dc=document.createElement('canvas');dc.width=512;dc.height=256;const dt=dc.getContext('2d');dt.clearRect(0,0,512,256);dt.font='bold 80px Arial';dt.textAlign='center';dt.textBaseline='middle';dt.fillStyle='#f4f2e8';dt.fillText('ZONA',256,79,480);dt.fillText('SEGURA',256,176,480);const dp=new THREE.CanvasTexture(dc);dp.colorSpace=THREE.SRGBColorSpace;const dm=new THREE.Mesh(new THREE.PlaneGeometry(radius*1.65,radius*.85),new THREE.MeshBasicMaterial({map:dp,transparent:true,alphaTest:.1,depthWrite:false}));dm.rotation.x=-Math.PI/2;dm.rotation.z=Math.PI;dm.position.y=.007;disk.add(dm);
    // Truck on right loading strip, off the existing -39 centre route and original safety circles.
    function cargoTruck(name,x,z,color,len,y=0){const g=group(name,X(x),y,Z(z));g.userData.photoReference='CAFETERIA-R13';const paint=mat(color,.65,.18),tireGeo=new THREE.CylinderGeometry(.36,.36,.19,16);
      box(g,1.90,.28,len,0,.62,0,dark,true);box(g,1.83,1.50,1.55,0,1.49,-len/2+.79,paint);box(g,1.56,.62,.035,0,1.79,-len/2-.002,M.glass);for(const s of [-1,1]){box(g,.035,.57,1.05,s*.926,1.80,-len/2+.78,M.glass);for(const zz of [-len/2+.82,len/2-.92]){const wheel=new THREE.Mesh(tireGeo,rubber);wheel.rotation.z=Math.PI/2;wheel.position.set(s*.94,.36,zz);g.add(wheel);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.205,12),steel);hub.rotation.z=Math.PI/2;hub.position.copy(wheel.position);g.add(hub);}box(g,.31,.18,.05,s*.66,.69,len/2+.02,red);}
      const deck=len-1.64;box(g,1.90,.15,deck,0,.91,.76,paint);for(const s of [-1,1])for(let j=0;j<5;j++)box(g,.045,.055,deck,s*.92,1.20+j*.32,.76,paint);for(const s of [-1,1])for(const zz of [-.70,.75,len/2-.10])box(g,.065,1.72,.065,s*.93,1.75,zz,steel);
      for(let j=0;j<6;j++)box(g,1.88,.06,.065,0,1.12+j*.29,len/2-.055,paint);for(const xx of [-.93,0,.93])box(g,.065,1.74,.07,xx,1.74,len/2-.07,steel);
      box(g,1.98,.12,.14,0,.48,len/2+.09,dark);return g;}
    cargoTruck('Camión blanco de carga con rejillas',-34.1,-18.1,'#d4d3cb',5.5);
    // Blue vehicle parked behind left side of gate, on ETI platform, away from the lane.
    cargoTruck('Vehículo azul detrás del portón',-43.0,-26.65,'#315674',2.65);
    const trolley=group('Carretilla de carga R19',X(-32.40),0,Z(-18.2));trolley.userData.photoReference='CAFETERIA-R13';box(trolley,.82,.095,1.15,0,.19,0,dark,true);for(const s of [-1,1])for(const z of [-.43,.43]){const o=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.08,10),rubber);o.rotation.z=Math.PI/2;o.position.set(s*.35,.11,z);trolley.add(o);}beam(trolley,[.34,.24,.50],[.34,1.05,.50],.032,steel);beam(trolley,[-.34,.24,.50],[-.34,1.05,.50],.032,steel);beam(trolley,[-.34,1.05,.50],[.34,1.05,.50],.032,steel);
    for(let j=0;j<3;j++)for(let i=0;i<2;i++){box(trolley,.35,.32,.52,(i-.5)*.37,.40+j*.32,-.04,cardboard);box(trolley,.045,.012,.52,(i-.5)*.37,.565+j*.32,-.04,beige);}
    action('Zona de carga y descarga',-35.65,-16.3,'Zona de carga recreada. Mantén libre el carril central y evita el área de maniobra. Vehículos estacionados de ambientación, no conducibles.');
    // Right side: reuse existing tree and bench. Detail the pavement at its edge without altering the pyramid wall.
    surface('Vereda de carga ETI R19',-31.8,-18.65,1.65,7.15,.12,'brick');
    for(const z of [-15.45,-21.6])part('Bordillo amarillo vereda ETI',.12,.12,1.2,-32.67,.06,z,yellow);
    const grate=[];for(let i=0;i<18;i++)grate.push([-32.65,.017,-14.40+i*.08,.38,.02,.035]);bars('Rejilla de drenaje ETI',grate,dark);
    const treeRight=root.children.find(g=>g.name==='Árbol de tronco blanqueado'&&Math.abs(g.position.x-X(-30))<.2&&Math.abs(g.position.z-Z(-13))<.2);
    if(treeRight){const crown=new THREE.Group();crown.name='Copa irregular ETI';crown.userData.photoReference='CAFETERIA-R13';treeRight.add(crown);const leaves=new THREE.InstancedMesh(leafGeo,green,85);for(let j=0;j<85;j++){const a=j*2.399963,rr=1.6*Math.sqrt((j+.5)/85);dummy.position.set(Math.cos(a)*rr,4.0+Math.sin(j*2.1)*.72,Math.sin(a)*rr);dummy.scale.set(.31+(j%4)*.055,.29,.36);dummy.rotation.set(j*.18,a,0);dummy.updateMatrix();leaves.setMatrixAt(j,dummy.matrix);}leaves.instanceMatrix.needsUpdate=true;leaves.computeBoundingSphere();leaves.castShadow=true;crown.add(leaves);treeRight.userData.etiCrown=crown;}
    const rightPalm=tree(-30.0,-14.8,.02,true,false,7.2);rightPalm.name='Palmera alta junto a ETI R19';rightPalm.userData.photoReference='CAFETERIA-R13';
    const farola=group('Farola doble patio ETI',X(-36.0),0,Z(-22.0));farola.userData.photoReference='CAFETERIA-R13';beam(farola,[0,0,0],[0,5.7,0],.055,steel);for(const s of [-1,1]){beam(farola,[0,5.3,0],[s*.95,5.85,0],.038,steel);box(farola,.30,.085,.16,s*.95,5.85,0,white);}
    // Cables are at height, outside collision; no fictitious closures.
    for(let i=0;i<3;i++)beam(etiZone,[X(-50),5.8+i*.45,Z(-24.5)],[X(-28),5.6+i*.45,Z(-24.5)],.009,dark);
    // Maintenance NPC with an independent rig; local pacing in a clear strip beside the load.
    const worker=group('NPC mantenimiento ETI R19',X(-35.35),0,Z(-15.65));worker.userData.photoReference='CAFETERIA-R13';const orange=mat('#e56d22',.89),skin=mat('#aa795b',.9),reflect=mat('#e9d99a',.85);
    box(worker,.39,.52,.24,0,1.08,0,orange);box(worker,.41,.075,.25,0,1.04,0,reflect);for(const x of [-.11,.11])box(worker,.065,.49,.252,x,1.08,0,reflect);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),skin);head.position.y=1.49;worker.add(head);
    const legs=[];for(const s of [-1,1]){const leg=new THREE.Group();leg.userData.photoReference='CAFETERIA-R13';leg.position.set(s*.105,.83,0);worker.add(leg);box(leg,.17,.70,.18,0,-.35,0,dark);box(leg,.18,.11,.25,0,-.75,.04,rubber);legs.push(leg);box(worker,.13,.44,.14,s*.27,1.08,0,skin);}
    const prior=root.userData.tickCafeR16;root.userData.tickCafeR16=(time,player)=>{prior?.(time,player);const t=time*.001;worker.position.z=Z(-15.1+.65*Math.sin(t*.7));worker.rotation.y=Math.cos(t*.7)>0?0:Math.PI;legs[0].rotation.x=.28*Math.sin(t*6);legs[1].rotation.x=-legs[0].rotation.x;if(treeRight?.userData.etiCrown)treeRight.userData.etiCrown.rotation.z=.012*Math.sin(t*1.1);};
  }
  // END ETI PHOTO UPDATE
  // Pabellón longitudinal: acristalamiento oscuro, cuatro portones enrollables azules.
  const workshop=group('Taller longitudinal de vidrio y portones azules',0,-1.15,Z(-37));
  box(workshop,X(83),.9,Z(11),0,.45,0,M.white,true);box(workshop,X(83),4.9,Z(10.5),0,3.35,0,M.glass);box(workshop,X(85),.45,Z(12),0,6.0,0,M.stone);
  for(let x=-40;x<=40;x+=4)box(workshop,.10,5.2,.13,X(x),3.1,Z(5.3),M.black);
  for(const x of [-31,-20,12,27]){
    box(workshop,6,4.7,.14,X(x),3.0,Z(5.35),M.blue);
    for(let y=.9;y<5.3;y+=.14)box(workshop,5.94,.019,.04,X(x),y,Z(5.44),M.black);
    board(workshop,'TALLER',2.6,.45,X(x),5.6,Z(5.45));
  }
  for(const x of [-32,-5,31]){vehicle(x,-26.2,'#e5e7df',Math.PI/2,true);cone(x-3,-23.4);cone(x+3,-23.4);}
  fence('Vallado móvil naranja',-35.5,-26.0,1.8,Math.PI/2);{const g=root.getObjectByName('Vallado móvil naranja');g.position.y=-1.15;collisions.push({x0:X(-35.5)-.07,x1:X(-35.5)+.07,z0:Z(-26)-.90,z1:Z(-26)+.90});}for(const x of [-35.25,-34.85,-34.45,-34.05])cone(x,-27.85);
  // Jardines que recorren ambos lados largos del edificio.
  // Sin jardineras junto a las caras largas: la base inclinada del edificio ocupa esa franja.
  // Las palmeras, árboles y agaves pasan a un jardín al otro lado de la calle.
  for(const [a,b] of [[-8,0],[0,4],[6.6,11]])planter((a+b)/2,34.2,b-a,3.4,-1.0);
  for(const x of [-5,2,9]){tree(x,34.2,-1,x===2,x===-5);agave(x+3.2,34.2,-.95);}
  const fire=group('Gabinete rojo e hidrante',X(17),-1.15,Z(-28.1));box(fire,.7,1.45,.28,0,1.0,0,M.red,true);board(fire,'EXTINTOR\nINCENDIOS',.52,.7,0,1.25,.15,'#a72d26');for(const xx of [-.26,.26])box(fire,.05,.35,.06,xx,.18,0,M.red);
  beam(root,[X(24),0,Z(-18.8)],[X(24),3,Z(-18.8)],.075,M.red);beam(root,[X(24),.4,Z(-18.8)],[X(25),.4,Z(-18.8)],.075,M.red);
  // Canaletas y tapas de registro a lo largo de los viales.
  for(const z of [-28.1]){box(root,X(82),.02,.2,0,-1.132,Z(z),M.black);for(let x=-40;x<=40;x+=1)box(root,.05,.025,.23,X(x),-1.12,Z(z),M.steel);}
  for(const x of [-25,-8,10,26,40])for(const z of [-25.3,26.4])box(root,.75,.012,.75,X(x),-1.132,Z(z),M.stone);
  // Estacionamiento del extremo 6 y cruces peatonales.
  for(let i=0;i<10;i++){const z=-27+i*5.8;box(root,7,.012,.08,X(49),-1.135,Z(z),M.white);vehicle(49,z+2.7,['#d9dfdf','#333b42','#9b9b91','#e8e9e0'][i%4],-Math.PI/2,false,i===4);}
  for(let i=0;i<7;i++)box(root,5,.012,.45,X(39),-1.13,Z(-17+i*.8),M.white);
  for(let i=0;i<12;i++){const stripe=box(root,4,.012,.08,X(38),-1.13,Z(3+i*1.2),M.yellow);stripe.rotation.y=-.6;}
  for(const z of [-8,10]){const g=group('Zona de seguridad del estacionamiento',X(42),-1.13,Z(z));const o=new THREE.Mesh(new THREE.CircleGeometry(3.3,48),mat('#83b3a2'));o.rotation.x=-Math.PI/2;g.add(o);const text=board(g,'ZONA DE\nSEGURIDAD',4.5,1.8,0,.01,0,'#83b3a2');text.rotation.x=-Math.PI/2;}
  // V17: la plaza se sitúa con las coordenadas reales de la nueva fachada.
  const rearAtrium=rear?buildRearAtrio(rear,{sx,sz,root,M,surface,box,rail,stairs,ramp,tree,planter,bench,collisions}):null;
  if(!rear){
  // Accesos del extremo 6–7: escaleras y rampa de dos tramos con descanso conectado.
  stairs('Escalinata gris del extremo 6',33,-20,5.3,3.8,-1.15,0,Math.PI);
  stairs('Escalinata gris del extremo 7',33,20.5,5.3,3.8,-1.15,0);
  ramp('Rampa accesible · tramo inferior',38.5,8,2.3,13,-1.15,-.58,0);
  ramp('Rampa accesible · tramo superior',35.6,8,2.3,13,-.58,0,Math.PI);
  surface('Descanso de retorno de rampa',37.05,1.0,5.3,2,-.58,'brick');
  surface('Descanso superior junto al edificio',31.4,15.1,6.2,3.0,0,'brick');
  surface('Descanso inferior de rampa',38.5,16.0,3.0,3.0,-1.15,'brick');
  planter(36,-15.5,4,6,0);tree(36,-17,0,true);tree(36,-14,0,false,true); // V16: fuera del frente de la entrada de vidrio
  for(const z of [-8,-3])bench(35.4,z,Math.PI/2); // V16: más al este, porque el cuerpo trasero ahora sobresale 8 m
  const monument=group('Monolito rojizo con pedestal azul',X(36),0,Z(-1));box(monument,.9,.45,.9,0,.22,0,M.blue,true);box(monument,.65,2.05,.65,0,1.47,0,mat('#bc7259'));for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.17,.025,5,12),M.trunk);m.position.set(0,.82+i*.43,.333);monument.add(m);}
  }
  // Tramo final: cubierta de sombra, mantenimiento de jardines y bolsas verdes del video.
  const shade=group('Toldo azul del jardín exterior',X(37),-1.15,Z(39));box(shade,15,.12,6,0,3,0,mat('#478e9f'));for(const xx of [-7,0,7])for(const zz of [-2.8,2.8]){beam(shade,[xx,0,zz],[xx,3,zz],.055,M.black);box(shade,.4,.25,.4,xx,.12,zz,M.yellow);}
  for(const x of [16,24,33])tree(x,34,-1,false);for(const x of [17,23,30])agave(x,34,-.95);
  const gardening=group('Mantenimiento de jardines · bolsas y carretilla');
  for(let i=0;i<13;i++){const bag=new THREE.Mesh(leafGeo,M.bag);bag.scale.set(.35+(i%3)*.05,.32,.30);bag.position.set(X(15+i*1.38),-.65,Z(32.4+(i%2)*2.7));gardening.add(bag);const tie=new THREE.Mesh(new THREE.ConeGeometry(.10,.15,5),M.bag);tie.position.copy(bag.position).add(new THREE.Vector3(0,.35,0));gardening.add(tie);}
  const cart=group('Carretilla de jardinería',X(17),-1.05,Z(29));box(cart,1.3,.15,.85,0,.35,0,M.trunk);for(const xx of [-.5,.5]){beam(cart,[xx,.1,0],[xx,1.0,-.7],.028,M.black);const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.08,10),M.black);wheel.rotation.z=Math.PI/2;wheel.position.set(xx,.16,.3);cart.add(wheel);}for(let i=0;i<3;i++)box(cart,.25,.4,.25,-.4+i*.38,.64,0,[M.red,M.yellow,M.green][i]);
  // Equipamiento menor en ambos frentes.
  for(const x of [-25,-7,15,31]){pole(x,-28);}pole(42,-20,true);pole(-44,22,true);
  for(const z of [-14,12]){const g=group('Papelera exterior',X(-32),0,Z(z));box(g,.48,.82,.48,0,.41,0,M.black);}
  const sign=group('Señal de salida y punto de reunión',X(37),-1.15,Z(-25));beam(sign,[0,0,0],[0,3,0],.045);board(sign,'SALIDA →',1.8,.65,0,2.6,0,'#28734f');
  // Edificios colindantes vistos al fondo, sin añadir interiores ajenos al encargo.
  // BEGIN ETI REAR PHOTO UPDATE
  const neighbor=group('Pabellón colindante blanco y rojo',0,-1.15,Z(-53));neighbor.userData.photoReference='CAFETERIA-R13';
  {const cladding=mat('#d2d3d1',.87,.16),cap=mat('#51595c',.90),red=mat('#a63039',.87),opening=mat('#303b42',.9);cladding.userData.senatiSurface='metal';
   box(neighbor,X(100),8.6,Z(5),0,4.30,0,cladding);
   box(neighbor,X(100.2),.55,Z(5.2),0,8.52,0,cap);
   const ribs=new THREE.InstancedMesh(boxGeo,cap,29),d=new THREE.Object3D();for(let i=0;i<29;i++){d.position.set(0,.40+i*.28,Z(2.525));d.scale.set(X(100),.025,.04);d.updateMatrix();ribs.setMatrixAt(i,d.matrix);}ribs.instanceMatrix.needsUpdate=true;neighbor.add(ribs);
   for(let i=0;i<24;i++){const x=-46+i*4,y=3.8+((i*7)%5)*.82;box(neighbor,X(2.8),.92,.045,X(x),y,Z(2.57),i%4===3?cap:red);}
   for(let x=-46;x<49;x+=8){box(neighbor,X(4.4),2.75,.055,X(x),1.50,Z(2.58),opening);box(neighbor,X(4.65),.15,.12,X(x),2.94,Z(2.64),cap);}
  }
  // END ETI REAR PHOTO UPDATE
  // BEGIN SIDE ACADEMIC PHOTO UPDATE
  // Replace the single white placeholder with two connected volumes on its original side.
  const south=group('Pabellón colindante del inicio');south.userData.photoReference='CAFETERIA-R13';south.userData.visualRevision='ACADEMIC-R21';
  {
    const white=mat('#e1e2dc',.94),beige=mat('#91877a',.96),blue=mat('#16447e',.9),dark=mat('#303b3f',.87),metal=mat('#788589',.65,.35),black=mat('#383e41',.92),soil=mat('#8a7c63',.96),green=mat('#496b3f',.94),cactus=mat('#4b785b',.93),yellow=mat('#cba64f',.92),stone=mat('#b3ada0',.97);
    for(const m of [white,beige,blue,stone])m.userData.senatiSurface='concrete';metal.userData.senatiSurface='metal';
    function part(parent,n,w,h,d,x,y,z,m,solid=false){const o=box(parent,X(w),h,Z(d),X(x),y,Z(z),m,solid);o.name=n;return o;}
    const floor=-.72,wallTop=5.5;
    function academic(name,a,b,front,back,wall,doorX){
      const g=new THREE.Group();g.name=name;g.userData.photoReference='CAFETERIA-R13';south.add(g);const center=(a+b)/2,w=b-a,depth=back-front;
      // Only ground-floor reception recess is accessible; upper geometry does not fabricate classrooms.
      const floorDeck=surface(name+' · suelo de recepción',center,front+.80,w,1.6,floor,'tile');
      part(g,'Muro posterior académico',w,6.15,.25,center,2.35,back,wall,true);
      part(g,'Muro lateral académico',.23,6.15,depth,a,2.35,(front+back)/2,wall,true);part(g,'Muro lateral académico',.23,6.15,depth,b,2.35,(front+back)/2,wall,true);
      part(g,'Límite posterior de recepción',w,2.70,.22,center,floor+1.35,front+1.60,dark,true);
      for(const [l,h] of [[a,doorX-.74],[doorX+.74,b]]){const len=h-l;part(g,'Paño inferior académico',len,2.68,.24,(l+h)/2,floor+1.34,front,wall,true);part(g,'Zócalo oscuro',len,.34,.055,(l+h)/2,floor+.17,front-.15,black);}
      // Real unobstructed doorway with three-sided frame, no painted door over a solid wall.
      part(g,'Dintel entrada académica',1.48,.36,.25,doorX,floor+2.51,front,blue);for(const x of [doorX-.72,doorX+.72])part(g,'Marco entrada académica',.09,2.30,.10,x,floor+1.15,front-.12,metal);
      part(g,'Franja azul entre niveles',w+.06,.29,.31,center,2.08,front-.045,blue);
      part(g,'Volumen superior académico',w,2.86,depth,center,3.77,(front+back)/2,wall);
      const roof=part(g,'Cubierta metálica inclinada académica',w+.38,.16,depth+.55,center,5.35,(front+back)/2,black);roof.rotation.x=.028;
      part(g,'Alero oscuro frontal',w+.40,.16,.43,center,5.47,front-.14,dark);
      function window(x,y,ww,hh){part(g,'Marco ventana académica',ww+.10,hh+.10,.08,x,y,front-.15,metal);part(g,'Vidrio oscuro académico',ww,hh,.035,x,y,front-.207,M.glass);for(const u of [-ww/4,ww/4])part(g,'Montante de ventana',.05,hh,.055,x+u,y,front-.24,metal);}
      if(wall===white){for(let x=a+1.8;x<b-1;x+=3.0){window(x,3.75,2.55,1.26);if(Math.abs(x-doorX)>2.2)window(x,.84,2.55,1.28);}}
      else{window(a+2.15,3.14,1.65,3.28);part(g,'Sección vertical azul de edificio beige',.94,4.8,.30,a+.7,1.68,front-.04,blue);for(let x=a+4.25;x<b-1.2;x+=2.9){if(Math.abs(x-doorX)>2.1)window(x,.85,2.48,1.25);}
      const canopy=part(g,'Marquesina metálica corrugada',w-3,.11,1.00,center+.85,1.77,front-.54,metal);canopy.rotation.x=-.12;for(let x=a+2.0;x<b-.2;x+=.25){const rib=part(g,'Nervadura marquesina',.04,.045,1.02,x,1.83,front-.54,dark);rib.rotation.x=-.12;}}
      // Landing and approach ramp share exact lower and upper heights; no slab covers the incline.
      surface(name+' · descanso de acceso',doorX,front-.13,1.8,.56,floor,'tile');
      const run=front-.41-36.8;if(run>0)ramp('Rampa de acceso · '+name,doorX,36.8+run/2,X(1.65),Z(run),-.96,floor,Math.PI,-1.28);
      const marker=new THREE.Group();marker.name='Información · '+name;marker.position.set(X(doorX),floor,Z(front+.40));marker.userData.campusAction={kind:'info',title:name,body:'Acceso de recepción recreado a partir de fotografías. Las aulas no visibles no se han reconstruido.',range:1.25,priority:-2};g.add(marker);
      return g;
    }
    // Keep the previous frontage range approximately -30..18; break depth as in the photos.
    // R23 · reuse the white academic building, align its front with the existing R20 gallery.
    {
      const med=new THREE.Group();med.name='Edificio académico blanco R21';med.userData.photoReference='CAFETERIA-R13';med.userData.visualRevision='MEDICAL-R23';south.add(med);
      const C={left:-26.2,right:-8,front:32.12,back:49.8,passX:-28.0,passW:3.1,low:-1.15,landing:-.65,roof:2.12};
      med.userData.dimensions=C;
      const pale=mat('#e4e4df',.94),navy=mat('#173766',.93),silver=mat('#b9baba',.48,.57),glass=new THREE.MeshPhysicalMaterial({color:'#798b90',roughness:.35,metalness:.08,transparent:true,opacity:.70}),red=mat('#9f3036',.88,.15),floorMat=mat('#b6b6ae',.88),grassMat=mat('#527a3b',.95);
      pale.userData.senatiSurface='concrete';navy.userData.senatiSurface='concrete';silver.userData.senatiSurface='metal';
      const P=(n,w,h,d,x,y,z,m,solid=false)=>part(med,n,w,h,d,x,y,z,m,solid);
      const L=(a,b,r=.025,m=silver)=>beam(med,[X(a[0]),a[1],Z(a[2])],[X(b[0]),b[1],Z(b[2])],r,m);
      const mark=(n,x,y,z,a)=>{const g=new THREE.Group();g.name=n;g.position.set(X(x),y,Z(z));g.userData.campusAction=a;med.add(g);return g;};
      const {left:a,right:b,front:z,back,low,landing:fy,roof}=C,mid=(a+b)/2;
      // True frame openings: build wall piers, sill and lintel around glazing, not glass on an opaque wall.
      function facadeBand(y0,y1,winLo,winHi,starts,end,side=false){
        const depth=.23,coord=side?a:z;
        const panel=(n,l,h,bot,top,m,solid=false,offset=0)=>{if(h-l<.001||top-bot<.001)return;return side?P(n,depth,top-bot,h-l,coord+offset,(bot+top)/2,(l+h)/2,m,solid):P(n,h-l,top-bot,depth,(l+h)/2,(bot+top)/2,coord+offset,m,solid);};
        // No collision on elevated sections: navigation is a 2D ground footprint.
        panel('Antepecho blanco médico',starts[0][0],end,y0,winLo,pale,!side&&y0<0);
        panel('Dintel blanco médico',starts[0][0],end,winHi,y1,pale,false);
        for(let i=0;i<starts.length;i++){const [l,h]=starts[i];if(i>0)panel('Pilar blanco entre ventanas',starts[i-1][1],l,winLo,winHi,pale,y0<0);
          const frame=(u,v,lo,hi,m,off=0)=>panel('Marco / cristal Servicio Médico',u,v,lo,hi,m,false,off);
          frame(l,h,winLo,winLo+.055,silver,-.035);frame(l,h,winHi-.055,winHi,silver,-.035);
          for(const x of [l,h,(l+h)/2,l+(h-l)*.25,l+(h-l)*.75])frame(x-.027,x+.027,winLo,winHi,silver,-.035);
          frame(l,h,winHi-.25,winHi-.20,silver,-.035);
          frame(l+.035,h-.035,winLo+.05,winHi-.05,glass,.025);
          if(y0<0&&!side)P('Colisión de ventanal médico',h-l,.04,.18,(l+h)/2,fy-.03,z,pale,true);
        }
        panel('Pilar extremo blanco',starts.at(-1)[1],end,winLo,winHi,pale,y0<0);
      }
      // Front elevation divided into repeated openings. Extra door at far left maintains the existing ramp access.
      const door=-9.25, win=[[-25.45,-23.0],[-22.65,-20.2],[-19.85,-17.4],[-17.05,-14.6],[-14.25,-11.8]];
      P('Muro azul institucional médico',.78,2.78,.28,-25.85,fy+1.39,z-.045,blue,true);
      facadeBand(fy,2.02,.42,1.42,win,-10.95);
      P('Pilar junto a puerta secundaria',.55,2.65,.25,-10.67,fy+1.325,z,pale,true);
      P('Pilar extremo acceso secundario',.42,2.65,.25,-8.18,fy+1.325,z,pale,true);
      P('Dintel puerta secundaria',2.05,.38,.25,door,fy+2.46,z,pale);
      for(const x of [door-.85,door+.85])P('Marco puerta secundaria',.075,2.25,.10,x,fy+1.125,z-.13,silver);
      P('Zócalo negro médico',15.1,.20,.10,-18.65,fy+.10,z-.18,black);
      P('Franja azul entre niveles médico',b-a+.12,.30,.46,mid,2.08,z-.14,blue);
      const upper=[[-26.08,-23.35],[-22.98,-20.25],[-19.88,-17.15],[-16.78,-14.05],[-13.68,-10.95],[-10.58,-8.12]];
      facadeBand(2.23,5.28,3.04,4.60,upper,b);
      P('Losa entre niveles',b-a,.18,back-z,mid,2.18,(back+z)/2,pale);
      P('Muro lateral este médico',.23,5.94,back-z,b,(5.28+fy)/2,(back+z)/2,pale,true);
      P('Muro posterior médico',b-a,5.94,.24,mid,(5.28+fy)/2,back,pale,true);
      // Side facing covered passage: open side door and framed upper windows.
      for(const [l,h] of [[z,34.45],[35.95,back]])P('Muro lateral médico con vano real',.24,2.68,h-l,a,fy+1.34,(l+h)/2,pale,true);
      P('Dintel puerta lateral Servicio Médico',.24,.45,1.50,a,fy+2.44,35.20,pale);
      for(const zz of [34.45,35.95])P('Marco puerta lateral médico',.09,2.20,.07,a-.12,fy+1.10,zz,silver);
      facadeBand(2.23,5.28,3.10,4.55,[[32.24,34.6],[35.0,37.5],[38.0,40.6]],back,true);
      const roofObj=P('Cubierta metálica azul Servicio Médico',b-a+.45,.15,back-z+.48,mid,5.34,(back+z)/2,navy);roofObj.rotation.x=.012;
      P('Alero superior oscuro médico',b-a+.45,.13,.35,mid,5.34,z-.20,navy);
      // Visible stepped rear roof retained within the former R21 footprint.
      P('Volumen técnico posterior médico',5.8,1.04,4.2,-17.9,5.66,46.7,pale);
      P('Cubierta técnica posterior médico',6.02,.13,4.45,-17.9,6.24,46.7,navy);
      P('Aire acondicionado exterior médico',.82,.56,.29,-19.65,1.73,z-.22,pale);
      const fan=new THREE.Mesh(new THREE.CylinderGeometry(.20,.20,.035,20),dark);fan.rotation.x=Math.PI/2;fan.position.set(X(-19.65),1.73,Z(z-.39));med.add(fan);
      // Existing SENATI emblem copied from the already modeled administration facade, not a new symbol.
      const original=root.getObjectByName('Isotipo SENATI en relieve'),face=root.getObjectByName('Marca azul del isotipo');
      for(const [obj,zz] of [[original,z-.21],[face,z-.255]])if(obj){const copy=obj.clone();copy.name='Isotipo SENATI Servicio Médico';copy.rotation.set(0,Math.PI,0);copy.scale.set(.40,.40,.40);copy.position.set(X(-25.85),1.72,Z(zz));med.add(copy);}
      // Solid letters from a small raster glyph grid. Canvas is only used to derive text outlines, not the building.
      function raisedText(label,w,h,x,y,zz){
        const cn=document.createElement('canvas');cn.width=160;cn.height=40;const ct=cn.getContext('2d');ct.clearRect(0,0,160,40);ct.fillStyle='#fff';ct.font='bold 27px Arial';ct.textAlign='center';ct.textBaseline='middle';ct.fillText(label,80,20,154);const data=ct.getImageData?.(0,0,160,40)?.data;
        if(!data){const fake=box(med,X(w),h,.022,X(x),y,Z(zz),silver);fake.name=label;return;}
        const spans=[];for(let row=0;row<40;row++){let start=-1;for(let col=0;col<=160;col++){const on=col<160&&data[(row*160+col)*4+3]>125;if(on&&start<0)start=col;if(!on&&start>=0){spans.push([start,col,row]);start=-1;}}}
        if(!spans.length)return;const mesh=new THREE.InstancedMesh(boxGeo,silver,spans.length),d=new THREE.Object3D();mesh.name='Letras metálicas 3D · '+label;
        for(let i=0;i<spans.length;i++){const [l,r,row]=spans[i];d.position.set(X(x+(80-(l+r)/2)*w/160),y+(20-row-.5)*h/40,Z(zz));d.scale.set(X((r-l)*w/160),h/40,.035);d.updateMatrix();mesh.setMatrixAt(i,d.matrix);}mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.castShadow=true;med.add(mesh);
      }
      raisedText('SENATI',.64,.21,-25.85,1.31,z-.23);raisedText('Servicio',.70,.23,-25.85,.86,z-.23);raisedText('Médico',.65,.23,-25.85,.60,z-.23);
      // The existing R20 slab and rails remain, with a single extension across the passage.
      const passL=-29.55,passR=-26.33,passW=passR-passL,px=(passL+passR)/2;
      P('Losa de unión terraza existente',passW,.24,5.9,px,roof-.12,34.95,floorMat);
      P('Viga azul continua del pasadizo',passW,.48,.33,px,roof-.34,32.10,blue);
      P('Muro blanco lateral del pasadizo',.22,2.45,7.55,passL,fy+1.225,36.15,pale,true);
      P('Zócalo oscuro del pasadizo',.07,.16,7.55,passL+.14,fy+.08,36.15,black);
      for(const zz of [33.4,35.4,37.0])P('Luminaria interior Servicio Médico',.72,.045,.18,px,1.85,zz,pale);
      for(const zz of [32.03,37.87]){for(const y of [.26,.57,1.02])L([-29.65,roof+y,zz],[a,roof+y,zz]);for(const x of [-28.9,-27.5,a])L([x,roof,zz],[x,roof+1.03,zz]);}
      surface('Pasadizo cubierto Servicio Médico R23',px,36.1,passW-.24,8.82,fy,'tile');
      // Three actual treads, rising toward +Z. Height sampler reads the same stair geometry.
      const stair=group('Escalera Servicio Médico R23',X(px),0,Z(31.05));stair.userData.photoReference='CAFETERIA-R13';stair.rotation.y=Math.PI;
      const run=Z(1.30),w=X(2.75),rise=(fy-low)/3;
      for(let i=0;i<3;i++){const h=(i+1)*rise;const tread=box(stair,w,h,run/3,0,low+h/2,run/2-(i+.5)*run/3,floorMat);tread.name='Peldaño médico '+(i+1);const nose=box(stair,w,.095,.024,0,low+h-.047,run/2-i*run/3-.008,yellow);nose.name='Contrahuella ocre médico';}
      surfaces.push({stairs:true,stepCount:3,x:X(px),z:Z(31.05),rot:Math.PI,w,run,low,high:fy});
      for(const s of [-1,1]){const e=s*(w/2+.10),wall=new THREE.Mesh(slopeBlock(.18,run,low+.56,fy+.56,low-.08,low-.08),blue);wall.name='Murete azul macizo Servicio Médico';wall.position.x=e;wall.castShadow=wall.receiveShadow=true;stair.add(wall);const gx=X(px)-e;collisions.push({x0:gx-.09,x1:gx+.09,z0:Z(30.40),z1:Z(31.70)});}
      surface('Camino adoquinado Servicio Médico R23',px,29.92,2.80,.96,low,'brick');
      // Rear exit has a gentle descent back to the existing exterior terrain, not a suspended floor.
      const rearRamp=new THREE.Mesh(slopeBlock(X(2.60),Z(1.90),low,fy,low-.12,low-.12),floorMat);rearRamp.name='Rampa posterior del pasadizo R23';rearRamp.position.set(X(px),0,Z(41.45));med.add(rearRamp);
      surfaces.push({ramp:true,x:X(px),z:Z(41.45),rot:0,w:X(2.60),run:Z(1.90),low,high:fy});
      // Alternate ramp retains accessible entry to the existing white building.
      const rampX=-9.25;surface('Acceso alternativo médico',rampX,29.0,1.75,2.8,low,'concrete');
      ramp('Rampa de acceso · Edificio académico blanco R21',rampX,30.70,X(1.55),Z(2.20),low,fy,Math.PI,-1.28);
      surface('Descanso entrada alternativa médica',rampX,32.0,1.68,.44,fy,'tile');
      surface('Interior provisional Servicio Médico',mid,37.20,b-a-.35,10.15,fy,'tile');
      surface('Umbral lateral Servicio Médico',a,35.20,.90,1.46,fy,'tile');
      // Furnished waiting room and small consultation bay, accessible through the side door.
      P('Tabique consultorio provisional',.16,2.65,3.0,-19.9,fy+1.325,37.9,pale,true);
      P('Tabique posterior recepción médica',b-a-.35,2.65,.20,mid,fy+1.325,42.0,pale,true);
      P('Mostrador médico',1.55,1.02,.55,-23.1,fy+.51,37.75,blue,true);P('Cubierta mostrador',1.65,.08,.68,-23.1,fy+1.06,37.75,pale);
      P('Camilla provisional',.75,.68,1.88,-17.7,fy+.34,38.6,silver,true);P('Colchón camilla',.78,.15,1.90,-17.7,fy+.755,38.6,pale);
      P('Escritorio consultorio',1.3,.76,.64,-15.6,fy+.38,39.3,floorMat,true);P('Armario médico',.8,1.85,.42,-13.5,fy+.925,41.65,pale,true);
      for(const x of [-24.7,-23.9,-23.1]){P('Asiento de sala de espera',.48,.11,.49,x,fy+.45,33.1,navy,true);P('Respaldo sala de espera',.48,.48,.08,x,fy+.72,32.87,navy);for(const u of [-.17,.17])P('Pata asiento',.055,.40,.055,x+u,fy+.20,33.1,silver);mark('Asiento médico '+x,x,fy,33.1,{kind:'chair',title:'Sentarse · Servicio Médico',seatTop:fy+.50,yaw:0,range:1.4,priority:1});}
      const nurse=new THREE.Group();nurse.name='NPC atención Servicio Médico';nurse.userData.photoReference='CAFETERIA-R13';nurse.position.set(X(-23.1),fy,Z(38.35));med.add(nurse);box(nurse,.38,.55,.23,0,1.10,0,pale);const head=new THREE.Mesh(new THREE.SphereGeometry(.15,12,8),mat('#b68e71',.9));head.position.y=1.51;nurse.add(head);for(const s of [-1,1]){box(nurse,.15,.74,.18,s*.10,.40,0,navy);box(nurse,.12,.47,.14,s*.26,1.06,0,pale);}
      mark('Información Servicio Médico',-23.1,fy,37.0,{kind:'info',title:'Servicio Médico · orientación',body:'Recepción virtual. En una emergencia real, avisa al personal del campus o a los servicios de emergencia. El interior es una propuesta del videojuego.',range:1.6,priority:2});
      mark('Edificio académico blanco R21',rampX,fy,32.5,{kind:'info',title:'Edificio académico blanco R21',body:'Servicio Médico · acceso alternativo y recepción virtual.',range:1.25,priority:-2});
      // Gardens stay out of the stair approach and existing R20 lower routes.
      for(const [l,h] of [[-25.9,-10.5],[-32.15,-30.0]]){surface('Jardín Servicio Médico R23',(l+h)/2,31.20,h-l,1.16,-1.00,'grass');for(const x of [l,h])P('Bordillo jardín médico',.085,.15,1.20,x,-1.075,31.20,yellow);for(let x=l+.15;x<h;x+=1.45){P('Poste blanco jardín médico',.037,.44,.037,x,-.78,30.62,pale);}L([l+.12,-.66,30.62],[h-.12,-.66,30.62],.009,pale);L([l+.12,-.82,30.62],[h-.12,-.82,30.62],.009,pale);}
      const conifer=group('Árbol cónico Servicio Médico R23',X(-20.3),-1.0,Z(31.22));conifer.userData.photoReference='CAFETERIA-R13';beam(conifer,[0,0,0],[0,4.25,0],.095,M.trunk);
      const foliage=new THREE.InstancedMesh(leafGeo,grassMat,125),dummy=new THREE.Object3D();for(let i=0;i<125;i++){const t=(i+.5)/125,angle=i*2.399963,rad=(.62*(1-t)+.09)*(.35+.65*((i*19)%31)/31);dummy.position.set(Math.cos(angle)*rad,.35+t*3.85,Math.sin(angle)*rad);const q=.24*(1-t)+.08;dummy.scale.set(q*1.4,q*1.55,q*1.25);dummy.rotation.set(0,angle,i*.11);dummy.updateMatrix();foliage.setMatrixAt(i,dummy.matrix);}foliage.instanceMatrix.needsUpdate=true;foliage.computeBoundingSphere();foliage.castShadow=true;conifer.add(foliage);collisions.push({x0:X(-20.3)-.12,x1:X(-20.3)+.12,z0:Z(31.22)-.12,z1:Z(31.22)+.12});
      const fireX=-31.3,fireZ=31.35;P('Base gabinete contra incendios médico',.88,.19,.67,fireX,-.99,fireZ,floorMat,true);P('Gabinete rojo Servicio Médico',.79,.96,.24,fireX,-.13,fireZ,red,true);for(const x of [fireX-.33,fireX+.33])P('Soporte gabinete rojo',.065,.54,.065,x,-.625,fireZ,red);L([fireX-.52,-.91,fireZ],[fireX-.52,.70,fireZ],.04,red);L([fireX-.63,.65,fireZ],[fireX-.41,.65,fireZ],.046,red);mark('Gabinete médico información',fireX,-1.15,fireZ-.55,{kind:'info',title:'Gabinete contra incendios',body:'Equipo de protección. No manipular sin capacitación ni autorización.',range:1.4});
      const panelX=-30.40,panelZ=30.0;for(const x of [panelX-.34,panelX+.34])P('Soporte panel orientación',.045,1.40,.045,x,-.45,panelZ,silver);P('Panel orientación médico',.74,1.00,.07,panelX,-.24,panelZ,pale,true);P('Cubierta blanca panel orientación',.90,.075,.23,panelX,.30,panelZ,pale);
      const map=board(med,'SENATI\nORIENTACIÓN\n↑ SERVICIO MÉDICO',X(.70),.90,X(panelX),-.24,Z(panelZ-.05),'#174a98',Math.PI);map.name='Panel institucional de orientación R23';
      mark('Panel mapa Servicio Médico',panelX,-1.15,panelZ-.55,{kind:'info',title:'Orientación · Servicio Médico',body:'Estás junto al corredor inferior y la vía lateral. Servicio Médico: sube las tres gradas. Corredor académico: continúa a la derecha. Consulta el minimapa del campus.',range:1.55,priority:1});
    }
    academic('Edificio académico beige R21',-6.8,18.0,39.70,49.8,beige,5.3);
    surface('Vereda longitudinal académica R21',4.9,36.15,26.6,1.30,-.96,'brick');
    for(const x of [5.3])surface('Senda de acceso a edificio R21',x,33.65,1.72,3.70,-.96,'concrete');
    // Arid garden on the existing upper patio, beside the stair/ramp rather than on their path.
    const arid=group('Jardín árido junto a la pirámide R21');arid.userData.photoReference='CAFETERIA-R13';
    const gx=-27.55,gz=21.0,gw=2.65,gd=1.25;
    part(arid,'Jardinera árida de piedra',gw,.12,gd,gx,.06,gz,stone,true);
    part(arid,'Tierra jardín árido',gw-.12,.025,gd-.12,gx,.127,gz,soil);
    for(const z of [gz-gd/2,gz+gd/2])part(arid,'Borde amarillo jardín árido',gw,.15,.10,gx,.075,z,yellow);
    for(const x of [gx-gw/2,gx+gw/2])part(arid,'Borde amarillo jardín árido',.10,.15,gd,x,.075,gz,yellow);
    const dummy=new THREE.Object3D(),pebbles=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),stone,170);pebbles.name='Piedras ornamentales instanciadas';
    for(let i=0;i<170;i++){const x=gx-gw*.45+gw*.9*((i*71)%173)/173,z=gz-gd*.40+gd*.8*((i*43)%179)/179;dummy.position.set(X(x),.16,Z(z));dummy.scale.set(.035+(i%4)*.013,.025+(i%3)*.008,.04+(i%5)*.009);dummy.rotation.set(i*.42,i*.87,0);dummy.updateMatrix();pebbles.setMatrixAt(i,dummy.matrix);}pebbles.instanceMatrix.needsUpdate=true;pebbles.computeBoundingSphere();arid.add(pebbles);
    function stalk(x,z,h){const g=new THREE.Group();g.name='Cactus columnar';g.position.set(X(x),.15,Z(z));g.userData.photoReference='CAFETERIA-R13';arid.add(g);const geo=new THREE.CylinderGeometry(.067,.088,h,9);const trunk=new THREE.Mesh(geo,cactus);trunk.position.y=h/2;trunk.castShadow=true;g.add(trunk);for(const side of [-1,1]){const y=h*(side<0?.38:.58),dx=side*.16;beam(g,[0,y,0],[dx,y+.04,0],.048,cactus);beam(g,[dx,y+.04,0],[dx,y+.33,0],.048,cactus);}}
    stalk(gx-.80,gz+.12,1.22);stalk(gx+.18,gz-.30,1.55);stalk(gx+.94,gz+.16,1.03);
    for(const [x,z] of [[gx-.30,gz+.28],[gx+.55,gz+.27]]){const g=new THREE.Group();g.name='Agave jardín árido';g.position.set(X(x),.15,Z(z));g.userData.photoReference='CAFETERIA-R13';arid.add(g);for(let j=0;j<9;j++){const a=j*2.399963;const v=[-.06,0,0,.06,0,0,.065,.22,.23,0,.60,.43,-.065,.22,.23],geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex([0,1,2,0,2,4,4,2,3]);geo.computeVertexNormals();const leaf=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:'#3f6654',roughness:.93,side:THREE.DoubleSide}));leaf.rotation.y=a;g.add(leaf);}}
    const pot=new THREE.Mesh(new THREE.CylinderGeometry(.18,.13,.27,12),white);pot.position.set(X(gx-.18),.28,Z(gz-.32));arid.add(pot);
    // Curved reddish poles: same five original fixtures, moved to the side of the pyramid.
    const lamps=[],lampMat=new THREE.MeshStandardMaterial({color:'#dfddd0',roughness:.58,emissive:'#ffdeaa',emissiveIntensity:0});
    for(const x of [-15,-3,9,21,31]){const z=x===31?31.85:23.03,y=x===31?-1.15:-.96;const g=group('Poste rojo con luminaria',X(x),y,Z(z));g.userData.photoReference='CAFETERIA-R13';
      const poleMat=mat('#874438',.89,.12);const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0,4.0,0),new THREE.Vector3(0,4.85,.16),new THREE.Vector3(0,5.35,.85),new THREE.Vector3(0,5.48,1.30)]);
      const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,22,.047,7,false),poleMat);mesh.castShadow=true;g.add(mesh);box(g,.24,.14,.24,0,.07,0,metal);box(g,.20,.105,.38,0,5.45,1.34,black);box(g,.16,.025,.29,0,5.39,1.34,lampMat);lamps.push(g);}
    // Add shape variation to existing academic vegetation, not duplicate its trunks.
    const crowns=[];for(const x of [-26,-12,2]){const candidates=root.children.filter(o=>/Árbol de tronco blanqueado|Palmera de tronco blanqueado/.test(o.name));const g=candidates.find(o=>Math.abs(o.position.x-X(x))<.1&&Math.abs(o.position.z-Z(34.2))<.1);if(!g||g.name.includes('Palmera'))continue;const crown=new THREE.Group();crown.userData.photoReference='CAFETERIA-R13';crown.position.y=4.0;g.add(crown);crowns.push(crown);const leaves=new THREE.InstancedMesh(leafGeo,green,42);for(let i=0;i<42;i++){const a=i*2.399963,r=1.45*Math.sqrt((i+.5)/42);dummy.position.set(Math.cos(a)*r,.15+Math.sin(i*2.1)*.33,Math.sin(a)*r);dummy.scale.set(.44,.22,.38);dummy.rotation.set(i*.1,a,0);dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);}leaves.instanceMatrix.needsUpdate=true;leaves.computeBoundingSphere();leaves.castShadow=true;crown.add(leaves);}
    for(const [x,z] of [[7.4,34.2]]){const g=group('Árbol cónico académico R21',X(x),-1.0,Z(z));g.userData.photoReference='CAFETERIA-R13';beam(g,[0,0,0],[0,3.9,0],.10,M.trunk);for(let i=0;i<6;i++){const o=new THREE.Mesh(new THREE.ConeGeometry(.67-i*.078,1.10,9),green);o.position.y=1.1+i*.54;o.castShadow=true;g.add(o);}}
    // Long-range background relief lies beyond the walkable eastern end, low on horizon.
    const ridge=group('Relieve distante vía lateral R21',X(195),-1.30,0);ridge.userData.visualOnly=true;const v=[],indices=[];for(let i=0;i<=72;i++){const z=-100+i*200/72,h=11+4.8*Math.sin(i*.16)+2.4*Math.cos(i*.35)+1.1*Math.sin(i*.81);v.push(0,0,Z(z),X(6+2*Math.sin(i*.3)),Math.max(4,h),Z(z));if(i<72){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}}const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(v,3));rg.setIndex(indices);rg.computeVertexNormals();ridge.add(new THREE.Mesh(rg,new THREE.MeshStandardMaterial({color:'#96979a',roughness:1,side:THREE.DoubleSide})));
    // Pedestrian NPC on the lower walkway, outside both entrance paths.
    const npc=group('NPC vía académica R21',X(-4.5),-.96,Z(36.15));npc.userData.photoReference='CAFETERIA-R13';box(npc,.38,.52,.24,0,1.1,0,blue);const head=new THREE.Mesh(new THREE.SphereGeometry(.16,12,8),mat('#b98b6e',.9));head.position.y=1.51;npc.add(head);
    const legs=[];for(const s of [-1,1]){const l=new THREE.Group();l.userData.photoReference='CAFETERIA-R13';l.position.set(s*.105,.85,0);npc.add(l);box(l,.17,.70,.19,0,-.35,0,dark);box(l,.18,.11,.25,0,-.75,.03,black);legs.push(l);}
    // Continuous night factor from existing atmospheric sky; no global climate changes.
    let sky=null,lastScan=-Infinity;sideRoad.userData.animate=(time)=>{const t=time*.001;if(!sky&&time-lastScan>1000){let scene=root;while(scene.parent)scene=scene.parent;sky=scene.getObjectByName('Cielo atmosférico · solo visual');lastScan=time;}lampMat.emissiveIntensity=(sky?.material?.uniforms?.night?.value||0)*1.8;npc.position.x=X(-4.5+2.3*Math.sin(t*.38));npc.rotation.y=Math.cos(t*.38)>0?Math.PI/2:-Math.PI/2;legs[0].rotation.x=.29*Math.sin(t*6);legs[1].rotation.x=-legs[0].rotation.x;for(let i=0;i<crowns.length;i++)crowns[i].rotation.z=.013*Math.sin(t*1.1+i);};
  }
  // END SIDE ACADEMIC PHOTO UPDATE

  // BEGIN SOUTH COURTYARD ANIMATION
  {const prior=root.userData.tickCafeR16;root.userData.tickCafeR16=(time,player)=>{prior?.(time,player);southCourt.userData.animate?.(time);};
    // Reutilizar la caseta blanca existente; añadir cubierta de dos aguas y ducto, sin otra edificación.
    const aux=root.getObjectByName('Caseta con puertas grises y avisos');if(aux){aux.userData.photoReference='CAFETERIA-R13';aux.userData.stairRevision='ESCALINATA-R35';const roofMat=mat('#e1e3dd',.87),ductMat=mat('#bfc6c8',.39,.55);roofMat.userData.senatiAuthored=true;const half=Z(1.70),rise=.28;for(const side of [-1,1]){const roof=box(aux,X(4.65),.085,Math.hypot(half,rise),0,3.12,side*half/2,roofMat);roof.rotation.x=side*Math.atan2(rise,half);roof.name='Cubierta inclinada caseta R34';}const shape=new THREE.Shape();shape.moveTo(-half,0);shape.lineTo(half,0);shape.lineTo(0,rise);shape.closePath();for(const side of [-1,1]){const end=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.045,bevelEnabled:false}),roofMat);end.rotation.y=Math.PI/2;end.position.set(side*X(2.16),2.98,0);aux.add(end);}const vent=box(aux,.40,.42,.36,X(.75),3.55,Z(-.35),ductMat);vent.name='Conducto de ventilación R34';box(aux,.52,.075,.46,X(.75),3.79,Z(-.35),ductMat);}
    const school=root.getObjectByName('Escuela de Administración Industrial');if(school){const facade=school.getObjectByName('Muro azul principal trapezoidal');if(facade){facade.material.color.set('#174a98');facade.material.userData.senatiAuthored=true;}school.userData.stairRevision='ESCALINATA-R35';}
  }
  // END SOUTH COURTYARD ANIMATION
  // BEGIN SIDE ROAD ANIMATION
  {const prior=root.userData.tickCafeR16;root.userData.tickCafeR16=(time,player)=>{prior?.(time,player);sideRoad.userData.animate?.(time);};}
  // END SIDE ROAD ANIMATION
  // BEGIN SPORTS SECTOR R22
  buildSportsSector({root,X,Z,group,box,beam,surface,mat,board,collisions,leafGeo,boxGeo,M});
  const bounds={left:X(-102),right:X(65),back:Z(-44),front:Z(59.5)};
  // END SPORTS SECTOR R22
  const route=[{n:1,x:X(stairsX),z:Z(29),time:'00:00'},{n:2,x:X(stairsX),z:Z(21),time:'00:24'},{n:3,x:X(-39),z:Z(8),time:'00:51'},{n:4,x:X(-39),z:Z(-8),time:'01:12'},{n:5,x:X(0),z:Z(-25),time:'02:03'},{n:6,x:X(42),z:Z(-21),time:'03:18'},{n:7,x:X(33),z:Z(29),time:'04:54'}];
  function localAt(s,x,z){const dx=x-s.x,dz=z-s.z;return {x:Math.cos(s.rot)*dx-Math.sin(s.rot)*dz,z:Math.sin(s.rot)*dx+Math.cos(s.rot)*dz};}
  function heightAt(x,z){
    // Ramps/stairs have precedence over adjacent flat decks.
    for(const s of surfaces.filter(s=>s.ramp||s.stairs)){const p=localAt(s,x,z);if(Math.abs(p.x)<=s.w/2+.025&&Math.abs(p.z)<=s.run/2+.025){const t=clamp((s.run/2-p.z)/s.run,0,1);return s.low+(s.high-s.low)*(s.stepCount?Math.max(0,Math.min(s.stepCount,Math.ceil(t*s.stepCount-1e-8)))/s.stepCount:t);}}
    let y=-1.15;for(const s of surfaces){if(s.ramp||s.stairs)continue;if(x>=s.x0&&x<=s.x1&&z>=s.z0&&z<=s.z1)y=Math.max(y,s.y);}return y;
  }
  function canWalk(from,to,radius=.18){
    const {x,z}=to;
    if(x<bounds.left+radius||x>bounds.right-radius||z<bounds.back+radius||z>bounds.front-radius)return false;
    const original=x>=X(-56)+radius&&x<=X(65)-radius&&z>=Z(-44)+radius&&z<=Z(43)-radius;
    const sports=x<=X(-49)+radius&&x>=X(-102)+radius&&z>=Z(9)+radius&&z<=Z(59.5)-radius;
    // Ampliación de cafetería y plazoleta posterior conectada al bloque académico.
    const cafeExtension=x>=X(-59.55)+radius&&x<=X(-55.5)&&z>=Z(-1.93)+radius&&z<=Z(6.03)-radius;
    const cafeRear=x>=X(-77.55)+radius&&x<=X(-55.5)-radius&&z>=Z(-5.45)+radius&&z<=Z(9.55)-radius;
    if(!original&&!sports&&!cafeExtension&&!cafeRear)return false;
    if(collisions.some(b=>x>b.x0-radius&&x<b.x1+radius&&z>b.z0-radius&&z<b.z1+radius))return false;
    return Math.abs(heightAt(x,z)-heightAt(from.x,from.z))<=.30;
  }
  // Instancias para el mobiliario estático repetido: evita miles de draw calls.
  const batches=new Map();root.updateWorldMatrix(true,true);
  const inv=root.matrixWorld.clone().invert();
  root.traverse(o=>{
    if(!o.isMesh||!o.geometry.parameters||o.material.map||Array.isArray(o.material)||o.parent?.userData.photoReference==='CAFETERIA-R13')return;
    const key=JSON.stringify(o.geometry.parameters)+'/'+o.geometry.type+'/'+o.material.uuid;
    if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o);
  });
  for(const meshes of batches.values()){
    if(meshes.length<3)continue;
    const first=meshes[0],batch=new THREE.InstancedMesh(first.geometry,first.material,meshes.length);
    batch.name='Mobiliario exterior repetido';batch.castShadow=meshes.some(o=>o.castShadow);batch.receiveShadow=true;
    meshes.forEach((o,i)=>{batch.setMatrixAt(i,inv.clone().multiply(o.matrixWorld));o.removeFromParent();});
    batch.instanceMatrix.needsUpdate=true;root.add(batch);
  }
  return {root,bounds,route,collisions,heightAt,canWalk,inventory,rearAtrium};
}
