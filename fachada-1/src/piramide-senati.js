/**
 * Dirección Nacional SENATI – recreación exterior e interior ESQUEMÁTICO.
 * La envolvente exterior sigue las fotos y los recorridos aportados por el usuario.
 * NO representa planos arquitectónicos ni estructuras certificadas.
 * Las medidas están elegidas para una maqueta de demostración.
 */
import * as THREE from 'three';
import { buildCampusExterior } from './exterior-campus.js';
import {createPolishedFloorTexture} from './calidad-grafica.js';
import {EV52_ROOMS, EV52_DOORS, EV52_ELEVATORS, EV52_BATHROOMS, EV52_GROUND, EV52_STAIRWELLS, EV52_WALL_SEGMENTS, pyramidScale} from './ev52-layout.js';

const standard = (c,r=.77,met=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:met});
function box(parent,w,h,d,x,y,z,material,casts=true){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(Math.max(.005,w),Math.max(.005,h),Math.max(.005,d)),material);
  mesh.position.set(x,y,z);mesh.castShadow=casts;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function beam(parent,a,b,r,material){
  const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r*.87,r,delta.length(),10),material);
  mesh.position.copy(start).add(end).multiplyScalar(.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
  mesh.castShadow=true;parent.add(mesh);return mesh;
}
function sideVolume(parent, name, xMin, xMax, profile, material) {
  const shape = new THREE.Shape();
  profile.forEach(([z, y], i) => i ? shape.lineTo(-z, y) : shape.moveTo(-z, y));
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {depth:xMax-xMin, bevelEnabled:false});
  geometry.rotateY(Math.PI / 2);
  geometry.translate(xMin, 0, 0);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function drawSenatiMark(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.fillStyle = '#fff';
  // Contorno de la marca visible en la fotografía de referencia del proyecto.
  const outline = [[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],
    [-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],
    [-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],
    [-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],
    [-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];
  ctx.beginPath();
  outline.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function concreteGrain() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f0efec';
  ctx.fillRect(0,0,128,128);
  let seed = 812;
  const next = () => {
    seed = (Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
  for (let grain=0;grain<2100;grain++) {
    ctx.fillStyle = grain%3===0?'#ffffff60':'#60564c23';
    ctx.fillRect(next()*128,next()*128,1+next()*2,1+next()*2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3,3);
  return texture;
}

function signPanel(parent, {width, height, x, y, z, rotation=0, color, lines=[]}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = Math.min(1600, Math.max(140, Math.round(1600*height/width)));
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  if (color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.textBaseline = 'middle';
  if (lines.length) {
    const brandSize = h * .135;
    drawSenatiMark(ctx, w*.14, h*.16, brandSize);
    ctx.fillStyle = 'white';
    ctx.font = `800 ${brandSize}px Arial`;
    ctx.textAlign = 'left';
    ctx.fillText('SENATI', w*.23, h*.16, w*.68);
    ctx.font = `600 ${h*.087}px Arial`;
    lines.forEach((line,i) => ctx.fillText(line,w*.095,h*(.35+.109*i),w*.83));
  } else {
    drawSenatiMark(ctx, w*.25, h*.5, h*.70);
    ctx.fillStyle = 'white';
    ctx.font = `900 ${h*.92}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('SENATI',w*.56,h*.51,w*.61);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({map:texture,transparent:!color,depthWrite:Boolean(color)});
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(width,height),material);
  panel.position.set(x,y,z);
  panel.rotation.y = rotation;
  parent.add(panel);
  return panel;
}

function buildPyramidExterior({shell,envelope,structure,roof,width,depth,levelHeight,levels,front,back,walkBounds,facadeColor,signColor}) {
  const X = value => value * width / 56;
  const Z = value => value * depth / 38;
  const height = levelHeight * levels;
  const facadeWidth = width * (27.8 / 34);
  const centerX = X(1.15);
  const mainLeft = centerX - facadeWidth / 2;
  const mainRight = centerX + facadeWidth / 2;
  const concrete = standard(facadeColor,.91);
  const spandrel = standard(new THREE.Color(facadeColor).lerp(new THREE.Color('#d5d0c7'),.30),.87);
  concrete.map = spandrel.map = concreteGrain();
  const shadow = standard('#242c2e',.94);
  const trim = standard('#a8aba9',.56,.25);
  const aluminum = standard('#d4d9da',.40,.38);
  const white = standard('#e5e7e7',.74);
  const blue = standard(signColor,.65);
  const darkBlue = standard(new THREE.Color(signColor).multiplyScalar(.64),.70);
  const windowTones = ['#2d434d','#455860','#5b727b','#27333a'].map(color=>standard(color,.29,.13));
  const entryGlass = new THREE.MeshPhysicalMaterial({color:'#90aeb9',roughness:.18,metalness:.04,transparent:true,opacity:.49,depthWrite:false,side:THREE.DoubleSide});
  const frost = new THREE.MeshStandardMaterial({color:'#dce3e6',roughness:.57,transparent:true,opacity:.79});
  const obstacles = [];

  // Los ventanales de ambos lados largos se apoyan en franjas de concreto.
  // La envolvente retrocede en altura y los apoyos siguen esa inclinación.
  const outerFace = (side,y) => (side>0?front:back) + side*Z(.14+1.15*(1-y/height));
  box(envelope,facadeWidth,.48,depth-2.4,centerX,-.15,0,spandrel);
  for (const side of [1,-1]) {
    const wallSide = new THREE.Group();
    wallSide.name = side>0?'Fachada larga del jardín frontal':'Fachada larga del pasaje de talleres';
    shell.add(wallSide);
    const bays = 15;
    const bayWidth = facadeWidth / bays;
    for (let floor = 0; floor < levels; floor++) {
      const base = floor * levelHeight;
      const lowerBandY = base + levelHeight*.18;
      const windowY = base + levelHeight*.575;
      const windowHeight = levelHeight*.39;
      const upperBandY = base + levelHeight*.90;
      const windowZ = outerFace(side,windowY) - side*.12;
      box(wallSide,facadeWidth,levelHeight*.36,.38,centerX,lowerBandY,outerFace(side,lowerBandY),spandrel);
      box(wallSide,facadeWidth,levelHeight*.44+.04,.18,centerX,base+levelHeight*.58,windowZ-side*.10,shadow,false);
      box(wallSide,facadeWidth,levelHeight*.20,.35,centerX,upperBandY,outerFace(side,upperBandY),concrete);
      for (let bay=0;bay<bays;bay++) {
        const x = mainLeft + bayWidth*(bay+.5);
        const glazing = windowTones[(floor*3+bay*7+(side>0?0:2))%windowTones.length];
        box(wallSide,bayWidth-.085,windowHeight-.075,.055,x,windowY,windowZ+side*.035,glazing,false);
        box(wallSide,.045,windowHeight,.11,x+bayWidth/2-.025,windowY,windowZ+side*.08,trim,false);
        box(wallSide,bayWidth-.04,.055,.11,x,windowY+windowHeight*.26,windowZ+side*.08,trim,false);
        if ((bay+floor)%3===0) box(wallSide,.038,windowHeight*.74,.085,x,windowY-windowHeight*.11,windowZ+side*.075,trim,false);
      }
      for (const y of [windowY-windowHeight/2,windowY+windowHeight/2]) {
        box(wallSide,facadeWidth,.075,.23,centerX,y,windowZ+side*.06,trim,false);
      }
    }
    for (let rib=0;rib<=5;rib++) {
      const x = mainLeft + facadeWidth * rib / 5;
      const bottomZ = outerFace(side,0) + side*.36;
      const topZ = outerFace(side,height) + side*.24;
      const bottom = [bottomZ-.48,bottomZ+.48];
      const top = [topZ-.25,topZ+.25];
      sideVolume(structure,'Contrafuerte de concreto inclinado',x-X(.38),x+X(.38),
        [[bottom[0],0],[bottom[1],0],[top[1],height+.10],[top[0],height+.10]],concrete);
    }
    // Condensadoras visibles en el recorrido, colocadas en los tramos de ventanas.
    for (const [bay,floor] of [[1,1],[4,2],[8,1],[12,3]]) {
      if (floor>=levels) continue;
      const x = mainLeft+bayWidth*(bay+.33);
      const y = levelHeight*(floor+.55);
      const z = outerFace(side,y)+side*.29;
      box(wallSide,.88,.49,.35,x,y,z,white);
      const grille = new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.024,14),shadow);
      grille.rotation.x = Math.PI/2;
      grille.position.set(x-.13,y,z+side*.184);
      wallSide.add(grille);
      for (let line=0;line<4;line++) box(wallSide,.19,.018,.026,x+.22,y-.12+.08*line,z+side*.184,trim,false);
    }
    const roofZ = outerFace(side,height)+side*.13;
    const signWidth = facadeWidth*.97;
    const signHeight = Math.min(4.25,levelHeight*1.1);
    const signY = height+signHeight/2+.17;
    box(shell,signWidth,signHeight,.28,centerX,signY,roofZ,blue);
    signPanel(shell,{width:signWidth-.16,height:signHeight-.14,x:centerX,y:signY,z:roofZ+side*.151,
      rotation:side>0?0:Math.PI,color:signColor});
    for (let post=0;post<10;post++) {
      const x = centerX+(post/9-.5)*signWidth*.94;
      box(shell,.09,.27,.13,x,height+.14,roofZ,shadow);
      beam(shell,[x,height+.08,roofZ-side*1.2],[x,signY+.18,roofZ-side*.15],.028,shadow);
    }
    obstacles.push({x0:mainLeft,x1:mainRight,z0:Math.min(side>0?front:back,outerFace(side,0)),z1:Math.max(side>0?front:back,outerFace(side,0))});
  }

  // El extremo de la plaza tiene dos masas de concreto y un cuerpo central retirado.
  const entryX = walkBounds.left;
  const westX = Math.min(entryX-X(.85),mainLeft-X(.12)); // Paños frontales unidos a los laterales, sin bloque saliente.
  const recessStart = Z(-3.25);
  const recessEnd = Z(10.6);
  const westSpan = recessEnd-recessStart;
  const westCenter = (recessStart+recessEnd)/2;
  const doorZ = Z(-.75);
  const halfWidth = Math.min(1.32,westSpan*.113);
  const doorHeight = Math.min(2.51,levelHeight*.83);
  const canopyY = levelHeight*1.29;
  const glassTop = canopyY-.29;
  const glassWidth = halfWidth*2+Math.min(.85,westSpan*.067);
  const glassStart = doorZ-glassWidth/2;
  const glassEnd = doorZ+glassWidth/2;
  const wallBack = outerFace(-1,0),wallFront = outerFace(1,0);
  const frontConcrete = standard(new THREE.Color(facadeColor).multiplyScalar(.79),.94);
  frontConcrete.map = concrete.map;
  const frontBlue = standard(new THREE.Color(signColor).multiplyScalar(.58),.72);
  const rearWing = [[wallBack,0],[recessStart,0],[recessStart,height+.21],[Math.min(recessStart-Z(2),outerFace(-1,height)-Z(.16)),height+.21]];
  const frontWing = [[recessEnd,0],[wallFront,0],[Math.max(recessEnd+Z(1.8),outerFace(1,height-levelHeight*.82)+Z(.16)),height-levelHeight*.82],[recessEnd,height-levelHeight*.82]];
  sideVolume(envelope,'Muro lateral de concreto junto a la entrada',westX,entryX+.10,rearWing,frontConcrete);
  sideVolume(envelope,'Volumen inclinado a la derecha de la entrada',westX,entryX+.10,frontWing,frontConcrete);
  obstacles.push({x0:westX,x1:entryX,z0:wallBack,z1:recessStart},{x0:westX,x1:entryX,z0:recessEnd,z1:wallFront});

  const fascia = new THREE.Group();
  fascia.name = 'Entrada principal · plaza lateral';
  fascia.position.set(entryX,0,doorZ);
  fascia.rotation.y = -Math.PI/2;
  shell.add(fascia);
  // Las dos hojas abren hacia la plaza. Las divisiones de aluminio continúan en el paño superior.
  const portal = new THREE.Group();
  portal.name = 'Puerta principal de vidrio de dos hojas';
  fascia.add(portal);
  const leaves = [];
  for (const side of [-1,1]) {
    const leaf = new THREE.Group();
    leaf.name = side<0?'Hoja izquierda':'Hoja derecha';
    leaf.position.x = side*halfWidth;
    portal.add(leaf);
    leaves.push(leaf);
    const center = -side*(halfWidth-.027)/2;
    const width = halfWidth-.035;
    box(leaf,width-.075,doorHeight-.11,.043,center,doorHeight/2,0,entryGlass,false);
    for (const edge of [-1,1]) box(leaf,.047,doorHeight,.071,center+edge*width/2,doorHeight/2,0,aluminum,false);
    for (const y of [.035,doorHeight-.025]) box(leaf,width,.054,.071,center,y,0,aluminum,false);
    box(leaf,width-.087,.29,.015,center,1.08,.027,frost,false);
    const handleX = -side*(halfWidth-.16);
    beam(leaf,[handleX,.93,.075],[handleX,1.30,.075],.018,aluminum);
    for (const y of [.96,1.27]) box(leaf,.028,.025,.063,handleX,y,.05,aluminum,false);
  }
  function setDoorOpen(open) {
    leaves[0].rotation.y = open ? -Math.PI*.49 : 0;
    leaves[1].rotation.y = open ? Math.PI*.49 : 0;
  }
  const margin = glassWidth/2-halfWidth;
  for (const side of [-1,1]) {
    box(portal,margin-.035,doorHeight,.049,side*(halfWidth+margin/2),doorHeight/2,0,entryGlass,false);
    box(portal,.063,glassTop,.094,side*glassWidth/2,glassTop/2,0,aluminum,false);
    box(portal,.061,doorHeight,.097,side*(halfWidth+.04),doorHeight/2,0,aluminum,false);
  }
  const transomHeight = glassTop-doorHeight;
  box(portal,glassWidth,transomHeight,.06,0,doorHeight+transomHeight/2,0,entryGlass,false);
  for (let col=1;col<4;col++) box(portal,.052,transomHeight,.10,-glassWidth/2+glassWidth*col/4,doorHeight+transomHeight/2,.01,aluminum,false);
  for (let row=0;row<=3;row++) box(portal,glassWidth,.055,.10,0,doorHeight+transomHeight*row/3,.01,aluminum,false);
  const entrySignHeight = Math.min(.53,transomHeight*.29);
  box(portal,2*halfWidth,entrySignHeight,.075,0,doorHeight+entrySignHeight/2+.09,.058,darkBlue);
  signPanel(portal,{width:2*halfWidth-.045,height:entrySignHeight-.03,x:0,y:doorHeight+entrySignHeight/2+.09,z:.099,color:signColor});

  const blueStart = glassEnd+.045;
  const blueSpan = recessEnd-blueStart;
  const slitCenter = blueStart+blueSpan*.53;
  const slitWidth = Math.min(.75,blueSpan*.13);
  const groundWallHeight = canopyY-.22;
  const slitBottom = groundWallHeight*.56;
  const ground = new THREE.Group();
  ground.name = 'Muro azul y directorio de escuelas';
  shell.add(ground);
  box(ground,.23,groundWallHeight,slitCenter-slitWidth/2-blueStart,entryX-.12,groundWallHeight/2,(blueStart+slitCenter-slitWidth/2)/2,frontBlue);
  box(ground,.23,groundWallHeight,recessEnd-slitCenter-slitWidth/2,entryX-.12,groundWallHeight/2,(recessEnd+slitCenter+slitWidth/2)/2,frontBlue);
  box(ground,.23,slitBottom,slitWidth,entryX-.12,slitBottom/2,slitCenter,frontBlue);
  box(ground,.09,groundWallHeight-slitBottom,slitWidth,entryX+.02,(slitBottom+groundWallHeight)/2,slitCenter,shadow);
  box(ground,.28,groundWallHeight,glassStart-recessStart,entryX-.04,groundWallHeight/2,(glassStart+recessStart)/2,concrete);
  const directoryWidth = (slitCenter-slitWidth/2-blueStart)*.91;
  signPanel(ground,{width:directoryWidth,height:groundWallHeight*.69,x:entryX-.242,
    y:groundWallHeight*.60,z:blueStart+directoryWidth*.54,rotation:-Math.PI/2,
    lines:['› Escuela de Tecnologías','  de la Información','› Escuela de Confecciones','› Centro de Tecnologías']});

  const recessDepth = entryX-westX;
  const balcony = new THREE.Group();
  balcony.name = 'Vuelos, barandas y paños azules del lateral';
  envelope.add(balcony);
  const ledgeY = [canopyY,levelHeight*1.72,levelHeight*3.52,levelHeight*4.48];
  for (const y of ledgeY) {
    if (y>=height-.55) continue;
    if (y===canopyY || y>levelHeight*2.5) {
      box(balcony,recessDepth+.12,.30,westSpan,westX+(recessDepth-.12)/2,y,westCenter,frontConcrete);
      box(balcony,recessDepth+.12,.055,westSpan,westX+(recessDepth-.12)/2,y-.18,westCenter,white);
      continue;
    }
    box(balcony,recessDepth+.12,.45,westSpan,westX+(recessDepth-.12)/2,y,westCenter,concrete);
    box(balcony,recessDepth+.12,.06,westSpan,westX+(recessDepth-.12)/2,y-.255,westCenter,white);
    box(balcony,.31,.55,westSpan,westX+.08,y+.49,westCenter,concrete);
    const railingX = westX+.08;
    for (const railY of [y+.84,y+1.05]) beam(balcony,[railingX,railY,recessStart+.12],[railingX,railY,recessEnd-.12],.024,aluminum);
    for (let post=0;post<=8;post++) {
      const z = recessStart+.12+(westSpan-.24)*post/8;
      beam(balcony,[railingX,y+.75,z],[railingX,y+1.08,z],.027,aluminum);
    }
  }
  const upperPanelBottom = levelHeight*1.72+.39;
  const upperPanelTop = Math.min(height-.55,levelHeight*3.52-.33);
  if (upperPanelTop>upperPanelBottom) {
    const middleGap = Math.min(.70,westSpan*.064);
    const panelWidth = (westSpan-middleGap)/2;
    for (const side of [-1,1]) box(balcony,.30,upperPanelTop-upperPanelBottom,panelWidth,entryX-.22,
      (upperPanelTop+upperPanelBottom)/2,westCenter+side*(middleGap+panelWidth)/2,frontBlue);
    box(balcony,.09,upperPanelTop-upperPanelBottom,middleGap,entryX+.03,(upperPanelTop+upperPanelBottom)/2,westCenter,shadow);
  }
  box(balcony,.24,height-upperPanelTop,westSpan,entryX+.06,(height+upperPanelTop)/2,westCenter,concrete);
  for (const y of [levelHeight*4.02,levelHeight*4.94]) {
    if (y>=height-.65) continue;
    const count = 10;
    const paneWidth = westSpan/count;
    for (let i=0;i<count;i++) {
      const z = recessStart+(i+.5)*paneWidth;
      box(balcony, .085,1.02,paneWidth-.032,entryX-.25,y,z,windowTones[i%windowTones.length],false);
      box(balcony, .12,1.06,.035,entryX-.29,y,z+paneWidth/2,aluminum,false);
    }
  }
  const cantileverHeight = Math.min(3.4,levelHeight*.9);
  const cantileverY = height-cantileverHeight/2+.12;
  // El cuerpo blanco y sus huecos se construyen en el bloque de fachada fotográfica.


  (function addReferenceFacade(group, walls, put, rod, mat, panel, mark, sx, sz, H, lh, west, entry, left, right, rear, fore, rearProfile, frontProfile, cement, metal, light, brandColor) {
    // Envolvente arquitectónica basada en la fotografía de la Dirección Nacional.
    // El acceso, los núcleos, las plantas, los límites y las colisiones no se trasladan.
    const detail = new group.constructor();
    detail.name = 'Fachada SENATI · volúmenes de la referencia';
    walls.add(detail);
    const blue = mat(brandColor,.48,.12);
    const blueShade = mat('#173d72',.53,.12);
    const ivory = mat('#f4f4ef',.72);
    const stone = mat('#aaa89e',.92);
    const glass = mat('#263640',.24,.23);
    const frame = mat('#42484a',.56,.28);
    const joint = mat('#89877e',.94);
    const span = right-left;
    const center = (left+right)/2;
    const recess = entry-west;
    const face = west-.48;
    const capH = Math.min(3.4,lh*.9);
    const capY = H-capH/2+.12;
    const slotH = capH*.43;
    const slotY = capY-.07;
    const slotW = span*.86;
    const band = (capH-slotH)/2;
    // Cuerpo blanco volado: marco macizo y huecos verticales con profundidad real.
    put(detail,recess+.48,band,span-.11,west+(recess-.48)/2,capY+capH/2-band/2,center,ivory);
    put(detail,recess+.48,band,span-.11,west+(recess-.48)/2,capY-capH/2+band/2,center,ivory);
    const edgeW = (span-.11-slotW)/2;
    for(const s of [-1,1]) {
      put(detail,recess+.48,slotH,edgeW,west+(recess-.48)/2,capY,center+s*(slotW+edgeW)/2,ivory);
    }
    put(detail,.10,slotH,slotW,west-.15,capY,center,glass,false);
    const count=10;
    for(let i=0;i<=count;i++) {
      const zz=center-slotW/2+slotW*i/count;
      put(detail,.36,slotH,.16,west-.28,capY,zz,ivory);
    }
    // Torre azul vertical del lado izquierdo del volumen blanco.
    const towerW=sz(2.8),towerZ=left-towerW*.53,towerH=H+lh*.37;
    put(detail,.32,towerH,towerW,west-.04,towerH/2,towerZ,blue);
    put(detail,.12,towerH,sz(.16),west-.22,towerH/2,towerZ+towerW/2-sz(.08),blueShade,false);
    for(let y=lh;y<towerH-.2;y+=lh)
      put(detail,.012,.025,towerW-.03,west-.207,y,towerZ,blueShade,false);
    // Ala blanca estrecha y ventanas oscuras apiladas, al costado de la torre.
    const whiteZ=towerZ-towerW/2-sz(1.15),whiteW=sz(2.30);
    put(detail,.12,H,whiteW,west-.064,H/2,whiteZ,ivory);
    for(let y=lh*.53;y<H-.45;y+=lh) {
      put(detail,.045,lh*.39,whiteW*.58,west-.148,y,whiteZ,glass,false);
      put(detail,.09,.055,whiteW*.64,west-.16,y-lh*.21,whiteZ,frame,false);
    }
    // Paño de concreto del lado derecho, con marca vertical como en la foto.
    const wingTop=frontProfile[2][1];
    const wingOuter=frontProfile[2][0];
    const wingWidth=Math.min(fore,wingOuter)-right;
    const logoWidth=Math.min(sz(5.3),wingWidth*.90);
    const logoZ=right+wingWidth*.49;
    const logoY=Math.min(H*.56,wingTop-lh*1.20);
    if(logoWidth>sz(1.2) && logoY>lh*1.5) {
      const plaqueH=Math.min(lh*1.65,logoWidth*1.10);
      put(detail,.10,plaqueH+.25,logoWidth+.10,west-.055,logoY,logoZ,stone);
      const sign=panel(detail,{width:logoWidth,height:plaqueH,x:west-.125,y:logoY,z:logoZ,rotation:-Math.PI/2});
      const canvas=sign.material.map.image,ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
      ctx.clearRect(0,0,w,h);
      mark(ctx,w*.5,h*.33,Math.min(w*.67,h*.62));
      ctx.fillStyle='#ffffff';ctx.font='900 '+Math.min(h*.23,w*.21)+'px Arial';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('SENATI',w*.5,h*.78,w*.94);
      sign.material.map.needsUpdate=true;
      sign.name='Emblema y nombre SENATI de la fachada';
    }
    // Juntas discretas en los dos paños de concreto, siguiendo su inclinación.
    for(const profile of [rearProfile,frontProfile]) {
      const isRear=profile===rearProfile;
      const low=isRear?profile[0][0]:profile[1][0];
      const high=isRear?profile[3][0]:profile[2][0];
      const edge=isRear?left:right,top=profile[2][1];
      for(let yy=lh*.47;yy<top-.18;yy+=lh*.50) {
        const slope=low+(high-low)*yy/top,run=Math.abs(edge-slope);
        if(run>.20)put(detail,.012,.025,run-.10,west-.008,yy,(edge+slope)/2,joint,false);
      }
    }
    // Acceso acristalado existente: remate azul elevado, sin invadir el vano peatonal.
    const canopyY=lh*1.29;
    const canopyZ=sz(-.75);
    const canopyW=Math.min(span*.53,sz(6.8));
    put(detail,recess+.36,.34,canopyW,west+(recess-.36)/2,canopyY,canopyZ,blue);
    put(detail,.12,.075,canopyW,west-.40,canopyY-.20,canopyZ,ivory,false);
    // Letrero superior azul continuo con el lema de la referencia.
    const crownW=Math.max(span,fore-rear-sz(3.0));
    const crownZ=(fore+rear)/2;
    const crownH=Math.min(4.15,lh*1.06);
    const crownY=H+crownH/2+.12;
    put(detail,.32,crownH,crownW,west+.24,crownY,crownZ,blue);
    const crown=panel(detail,{width:crownW-.10,height:crownH-.08,x:west+.065,y:crownY,z:crownZ,rotation:-Math.PI/2,color:brandColor});
    const c=crown.material.map.image,ctx=c.getContext('2d'),w=c.width,h=c.height;
    ctx.fillStyle=brandColor;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='italic 700 '+Math.round(h*.32)+'px Arial';
    ctx.fillText('El futuro está',w*.5,h*.30,w*.82);
    ctx.fillText('en nuestras manos',w*.5,h*.70,w*.88);
    crown.material.map.needsUpdate=true;crown.name='Lema institucional · coronación azul';
    for(let i=0;i<8;i++){
      const zz=crownZ-crownW/2+crownW*(i+.5)/8;
      rod(detail,[west+.18,H+.35,zz],[west-.75,H+1.05,zz],.025,frame);
      put(detail,.24,.10,.19,west-.75,H+1.07,zz,metal,false);
    }
  })(shell,envelope,box,beam,standard,signPanel,drawSenatiMark,X,Z,height,levelHeight,westX,entryX,recessStart,recessEnd,wallBack,wallFront,rearWing,frontWing,frontConcrete,aluminum,white,signColor);

  // El extremo opuesto conserva el remate azul vertical y las ventanas estrechas.
  box(envelope,.43,height,front-back,mainRight+.11,height/2,(front+back)/2,concrete);
  box(envelope,1.21,height,2.65,mainRight+.67,height/2,front-1.20,darkBlue);
  for (let floor=1;floor<levels;floor++) {
    const y = levelHeight*(floor+.39);
    box(shell,.096,.83,2.2,mainRight+1.3,y,front-1.20,windowTones[floor%4],false);
    box(shell,.28,.23,2.64,mainRight+1.26,y+.59,front-1.20,white);
  }
  const roofLeft=entryX-.06, roofRight=mainRight+1.35;
  box(roof,roofRight-roofLeft,.45,front-back+.35,(roofLeft+roofRight)/2,height+.15,(front+back)/2,spandrel);

  return {
    entry:{side:'left',x:entryX,z:doorZ,halfWidth,frontZ:front,approach:{x:westX-X(6.6),z:doorZ,yaw:-Math.PI/2}},
    entranceLayout:{westX,recessStart,recessEnd,blueStart,doorX:entryX,doorZ,halfWidth},
    rightBoundary: mainRight+1.3,
    obstacles,
    setDoorOpen,
  };
}

function useMode({shell,envelope,roof,interior,mode='exterior',roofVisible=false}){
  for(const group of [shell,envelope]) group.traverse(o=>{if(o.isMesh&&o.userData.originalMaterial){o.material=mode==='transparente'?o.userData.ghostMaterial:o.userData.originalMaterial;}});
  shell.visible=mode!=='estructura';
  envelope.visible=mode!=='estructura';
  interior.visible=mode!=='exterior';
  // El último piso tiene cubierta modelada; la opción Mostrar/Ocultar techo controla su visibilidad.
  roof.visible=Boolean(roofVisible)&&mode!=='estructura';
}

function scaleGroundV13(plan,X,Z){
 const room=r=>({...r,x0:X(r.x0),x1:X(r.x1),z0:Z(r.z0),z1:Z(r.z1)});
 const core=r=>({...r,x:X(r.x),xMin:X(r.xMin),xMax:X(r.xMax),zTop:Z(r.zTop),zBottom:Z(r.zBottom),...(r.accessZ===undefined?{}:{z:Z(r.z),accessZ:Z(r.accessZ)})});
 return {rooms:plan.rooms.map(room),bathrooms:plan.bathrooms.map(room),walls:plan.walls.map(room),doors:plan.doors.map(d=>({...d,x:X(d.x),z:Z(d.z)})),stairs:plan.stairs.map(core),elevators:plan.elevators.map(core),skylight:room(plan.skylight),patio:room(plan.patio)};
}
export function buildPiramideSENATI(parent,{width=56,depth=38,levelHeight=3.8,levels=6,mode='exterior',roofVisible=false,facadeColor='#afa59b',signColor='#1251cb'}={}){
  const root=new THREE.Group();root.name='Dirección Nacional SENATI · V10: geometría a escala humana';parent.add(root);
  // V10: no estirar la escena, ya que Three.js también estira puertas, escaleras,
  // ventanales y carteles. Recalculamos las coordenadas físicas en metros.
  const {x:scaleX,z:scaleZ}=pyramidScale(width,depth);
  root.scale.set(1,1,1);
  const X=v=>v*scaleX, Z=v=>v*scaleZ;
  const ground=scaleGroundV13(EV52_GROUND,X,Z);
  const rooms=EV52_ROOMS.map(r=>({...r,x0:X(r.x0),x1:X(r.x1),z0:Z(r.z0),z1:Z(r.z1)}));
  const doors=EV52_DOORS.map(d=>({...d,x:X(d.x),z:Z(d.z)}));
  const wallSegments=EV52_WALL_SEGMENTS.map(s=>({axis:s.axis,x0:X(s.x0),x1:X(s.x1),z0:Z(s.z0),z1:Z(s.z1)}));
  const stairsLayout=EV52_STAIRWELLS.map(st=>({...st,x:X(st.x),xMin:X(st.xMin),xMax:X(st.xMax),zTop:Z(st.zTop),zBottom:Z(st.zBottom)}));
  const liftLayouts=EV52_ELEVATORS.map(l=>({...l,x:X(l.x),xMin:X(l.xMin),xMax:X(l.xMax),z:Z(l.z),zTop:Z(l.zTop),zBottom:Z(l.zBottom),accessZ:Z(l.accessZ)}));
  const liftLayout=liftLayouts[0];
  const bathrooms=EV52_BATHROOMS.map(r=>({...r,x0:X(r.x0),x1:X(r.x1),z0:Z(r.z0),z1:Z(r.z1)}));
  const shell=new THREE.Group();shell.name='Fachada';root.add(shell);
  const structure=new THREE.Group();structure.name='Soportes inclinados visibles';root.add(structure);
  const envelope=new THREE.Group();envelope.name='Muros envolventes';root.add(envelope);
  const interior=new THREE.Group();interior.name='Losas esquemáticas (no verificadas)';root.add(interior);
  const roof=new THREE.Group();roof.name='Azotea';root.add(roof);
  const environment=new THREE.Group();environment.name='Acceso y entorno referencial';root.add(environment);

  const blue=standard(signColor,.48);
  const glass=new THREE.MeshPhysicalMaterial({color:0x84bdd4,roughness:.16,metalness:.08,transparent:true,opacity:.63,depthWrite:false,side:THREE.DoubleSide});
  const H=levelHeight*levels;
  const floorBounds={left:X(-13.02*56/34),right:X(14.48*56/34),back:Z(-8.70*38/20),front:Z(8.70*38/20)};
  const front=Math.max(depth/2-2.2,floorBounds.front+.20);
  const back=Math.min(-depth/2+1.16,floorBounds.back-.20);
  const exterior=buildPyramidExterior({shell,envelope,structure,roof,width,depth,levelHeight,levels,
    front,back,walkBounds:floorBounds,facadeColor,signColor});

  // V10: un mismo replanteo para los seis pisos; pasillos despejados, núcleos sin
  // tabiques que los crucen, y superficies de paso en dimensiones proporcionales.
  const slab=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.82,map:createPolishedFloorTexture()}),railing=standard(0x506573,.58,.26);
  const stairMat=standard(0xe4e8eb,.63),roomWall=standard(0xf2f0ea,.88);
  const boardSurface=standard(0xf8fafb,.43),deskWood=standard(0x946c4a,.77);
  const mark=standard(0x477da7,.73),elevatorMetal=standard(0x53677b,.34,.62);
  const stairGroup=new THREE.Group();stairGroup.name='Dos escaleras · comunicación vertical';interior.add(stairGroup);
  const elevatorGroup=new THREE.Group();elevatorGroup.name='Ascensor didáctico · cabina y puertas';interior.add(elevatorGroup);
  const classroomDoors=[],floorWallBoxes=Array.from({length:levels},()=>[]);
  const wallThickness=.12,wallHeight=levelHeight-.17;
  const holes=[...stairsLayout.map(st=>({x0:st.xMin,x1:st.xMax,z0:st.zTop,z1:st.zBottom})),
    ...liftLayouts.map(l=>({x0:l.xMin,x1:l.xMax,z0:l.zTop,z1:l.zBottom}))];
  // Cortar las losas, sin cubrir accidentalmente los huecos del elevador y escaleras.
  function makeSlab(y,withHoles){
    const slabHoles=withHoles?(Math.abs(y-levelHeight)<.001?[...holes,...ground.stairs.map(st=>({x0:st.xMin,x1:st.xMax,z0:st.zTop,z1:st.zBottom}))]:holes):[];
    const xs=[floorBounds.left,floorBounds.right,...(withHoles?slabHoles.flatMap(h=>[h.x0,h.x1]):[])].sort((a,b)=>a-b);
    const zs=[floorBounds.back,floorBounds.front,...(withHoles?slabHoles.flatMap(h=>[h.z0,h.z1]):[])].sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){
      const x0=xs[i],x1=xs[i+1],z0=zs[j],z1=zs[j+1],cx=(x0+x1)/2,cz=(z0+z1)/2;
      if(withHoles&&slabHoles.some(h=>cx>h.x0&&cx<h.x1&&cz>h.z0&&cz<h.z1))continue;
      if(x1-x0<.01||z1-z0<.01)continue;
      box(interior,x1-x0,.15,z1-z0,cx,y,(z0+z1)/2,slab,false);
    }
  }
  const wallX=(g,x,z0,z1,y,h=wallHeight)=>{
    if(z1-z0>.04)box(g,wallThickness,h,z1-z0,x,y+h/2,(z0+z1)/2,roomWall,false);
  };
  const wallZ=(g,z,x0,x1,y,h=wallHeight)=>{
    if(x1-x0>.04)box(g,x1-x0,h,wallThickness,(x0+x1)/2,y+h/2,z,roomWall,false);
  };
  function signCanvas(label,color='#24527a'){
    const c=document.createElement('canvas');c.width=1024;c.height=192;
    const g=c.getContext('2d');g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
    g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold 79px Arial';g.fillText(label,512,96,996);
    const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide});
  }
  function placeFloorLabel(g,label,x,z,w=2.7,color='#24527a',y=.06){
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,.36),signCanvas(label,color));
    m.rotation.x=-Math.PI/2;m.position.set(x,y,z);g.add(m);
  }
  function addDoor(g,door,f,base){
    // Puerta de 1.40 × 2.40 m, independientemente de ancho y fondo globales.
    const half=.72*scaleX,leafWidth=2*half-.04;
    const pivot=new THREE.Group();pivot.position.set(door.x-half+.02,base,door.z);g.add(pivot);
    box(pivot,leafWidth,2.40,.052,leafWidth/2,1.22,0,door.kind==='bathroom'?roomWall:glass,false);
    box(pivot,.04,2.40,.07,leafWidth-.02,1.22,0,elevatorMetal,false);
    classroomDoors.push({floor:f,id:door.id,label:door.label,
      x:door.x,z:door.z,side:'z',pivot,rotation:(door.roomSide==='upper'?1:-1)*Math.PI*.47,open:false,
      halfWidth:half});
    wallZ(g,door.z,door.x-half,door.x+half,base+2.44,Math.max(.05,wallHeight-2.44));
  }
function groundDetailsV13(g,plan,boxes,put,mat,label){
 const auditorium=plan.rooms.find(r=>r.kind==='auditorium'),seat=mat('#244f88',.75),stage=mat('#a58b6d',.8),dark=mat('#39434a',.7),floor=mat('#d6e4e0',.85);
 if(auditorium){const r=auditorium,cx=(r.x0+r.x1)/2;for(const frac of [.24,.46,.68])for(const pos of [-.28,-.11,.11,.28]){const x=cx+pos*(r.x1-r.x0),z=r.z0+frac*(r.z1-r.z0);put(g,.45,.10,.43,x,.48,z,seat,false);put(g,.45,.45,.08,x,.75,z+.19,seat,false);put(g,.08,.44,.08,x,.24,z,dark,false);boxes.push({x0:x-.225,x1:x+.225,z0:z-.215,z1:z+.23})}put(g,(r.x1-r.x0)*.70,.18,.65,cx,.165,r.z0+.45,stage,false);boxes.push({x0:cx-(r.x1-r.x0)*.35,x1:cx+(r.x1-r.x0)*.35,z0:r.z0+.125,z1:r.z0+.775})}
 const p=plan.patio;put(g,p.x1-p.x0,.014,p.z1-p.z0,(p.x0+p.x1)/2,.083,(p.z0+p.z1)/2,floor,false);label(g,'PATIO',(p.x0+p.x1)/2,(p.z0+p.z1)/2,1.8,'#427366',.102);
 const a=plan.skylight;label(g,'ZONA DEL TRAGALUZ',(a.x0+a.x1)/2,(a.z0+a.z1)/2,4.8,'#246a61',.102);
}
function protectGroundOpeningV13(g,stairs,boxes,base,put,mat){
 const rail=mat('#506573',.58,.26);
 function barrier(w,d,x,z){put(g,w,1.05,d,x,base+.6,z,rail,false);boxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2})}
 for(const st of stairs){for(const x of [st.xMin-.07,st.xMax+.07])barrier(.10,st.zBottom-st.zTop,x,(st.zTop+st.zBottom)/2);barrier(st.xMax-st.xMin+.2,.10,st.x,st.zBottom+.07);}
}
  function furnishServices(g,rooms,stairs,floorBoxes,base,levelH,put,mat,label){
 const ceramic=mat('#f7f8f4',.34),tile=mat('#b8d7db',.67),partition=mat('#e0e7e8',.81),steel=mat('#7a8994',.45,.35);
 function solid(w,h,d,x,y,z,material){put(g,w,h,d,x,base+y,z,material,false);floorBoxes.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2})}
 for(const r of rooms){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2,w=r.x1-r.x0,d=r.z1-r.z0,dir=r.side==='upper'?-1:1,far=dir<0?r.z0:r.z1;put(g,w-.16,.018,d-.16,cx,base+.09,cz,tile,false);label(g,r.label,cx,cz,Math.min(w-.3,3.2),'#17677b',base+.113);const toiletZ=far-dir*.83;for(const dx of [-w*.24,w*.24]){const x=cx+dx;solid(.48,.39,.66,x,.25,toiletZ,ceramic);solid(.48,.44,.22,x,.65,toiletZ+dir*.25,ceramic);put(g,.44,.045,.46,x,base+.48,toiletZ-dir*.05,ceramic,false)}solid(.10,2.02,Math.min(2,d*.27),cx,1.02,far-dir*Math.min(1,d*.135),partition);for(const z of [cz-.55,cz+.55]){const xx=r.x0+.43;solid(.64,.10,.78,xx,.82,z,ceramic);solid(.28,.65,.26,xx,.41,z,ceramic);put(g,.045,.19,.045,xx-.16,base+.96,z,steel,false)}put(g,.035,.8,1.65,r.x0+.07,base+1.49,cz,steel,false)}
 for(const st of stairs){for(const x of [st.xMin-.075,st.xMax+.075])solid(.12,levelH-.17,st.zBottom-st.zTop,x,(levelH-.17)/2,(st.zTop+st.zBottom)/2,partition);label(g,st.name,st.x,st.zBottom+.85,3.25,'#20684b',base+.101);label(g,'ESCALERA / SALIDA',st.x,st.zTop-.85,3.1,'#20684b',base+.101)}
}
  for(let f=0;f<levels;f++){
    const base=f*levelHeight;
    makeSlab(base,f!==0);
    const floor=new THREE.Group();floor.name=`Planta ${f+1} · salas, pasillos, dos escaleras y ascensor`;interior.add(floor);
    const floorRooms=f===0?ground.rooms:rooms, floorBaths=f===0?ground.bathrooms:bathrooms, floorStairs=f===0?ground.stairs:stairsLayout, floorLifts=f===0?ground.elevators:liftLayouts;
    for(const s of (f===0?ground.walls:wallSegments)){
      if(s.axis==='z')wallZ(floor,s.z0,s.x0,s.x1,base);
      else wallX(floor,s.x0,s.z0,s.z1,base);
      floorWallBoxes[f].push({
        x0:Math.min(s.x0,s.x1)-.11,x1:Math.max(s.x0,s.x1)+.11,
        z0:Math.min(s.z0,s.z1)-.11,z1:Math.max(s.z0,s.z1)+.11
      });
    }
    // El ascensor conserva su caja cerrada: no es atravesable caminando.
    for(const lf of floorLifts)floorWallBoxes[f].push(
      {x0:lf.xMin-.12,x1:lf.xMin+.12,z0:lf.zTop-.12,z1:lf.zBottom+.12},
      {x0:lf.xMax-.12,x1:lf.xMax+.12,z0:lf.zTop-.12,z1:lf.zBottom+.12},
      {x0:lf.xMin-.12,x1:lf.xMax+.12,z0:lf.zTop-.12,z1:lf.zTop+.12},
      {x0:lf.xMin-.12,x1:lf.xMax+.12,z0:lf.zBottom-.12,z1:lf.zBottom+.12}
    );
    for(const door of (f===0?ground.doors:doors))addDoor(floor,door,f,base);
    furnishServices(floor,floorBaths,floorStairs,floorWallBoxes[f],base,levelHeight,box,standard,placeFloorLabel);
    for(const r of floorRooms){
      const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
      placeFloorLabel(floor,`${f+1} · ${r.label}`,cx,cz,Math.min(2.8,r.x1-r.x0-.20),'#2e5680',base+.09);
      if(r.pcs){
        const tx=cx+(r.side==='lower'?-1.7*scaleX:0),tz=r.z0+.75;
        box(floor,Math.min(1.60,r.x1-r.x0-.22),.80,.07,tx,base+1.69,r.z0+.18,boardSurface,false);
        box(floor,1.05,.08,.56,tx,base+.78,tz,deskWood);
        for(const leg of [-.44,.44])box(floor,.07,.74,.45,tx+leg,base+.39,tz,deskWood,false);
        floorWallBoxes[f].push({x0:tx-.525,x1:tx+.525,z0:tz-.28,z1:tz+.28});
      }
    }
    // Franja continua de circulación: ~3,23 m en la escala 56 × 38.
    if(f===0)groundDetailsV13(floor,ground,floorWallBoxes[f],box,standard,placeFloorLabel);
    else {
    if(f!==1)box(floor,X(17.9*56/34),.018,Z(1.70*38/20),X(.40*56/34),base+.088,Z(-2.36*38/20),standard(0xb4d7ce,.95),false);
    placeFloorLabel(floor,'PASADIZO · 3,2 m APROX.',0,Z(-2.36*38/20),4.60,'#246a61',base+.108);
    placeFloorLabel(floor,f===0?'VESTÍBULO CENTRAL':'VESTÍBULO · PISO '+(f+1),0,.15,4.10,'#246a61',base+.055);
    }
    if(f===1)protectGroundOpeningV13(floor,ground.stairs,floorWallBoxes[f],base,box,standard);
    for(const lift of floorLifts){
      placeFloorLabel(floor,lift.id.toUpperCase(),lift.x,lift.accessZ+.20,1.85,'#126f7a',base+.075);
      const label=new THREE.Mesh(new THREE.PlaneGeometry(1.65,.40),signCanvas(lift.id.toUpperCase()+' · '+(f+1),'#125b71'));
      label.position.set(lift.x,base+2.90,lift.zBottom+.08);floor.add(label);
    }
  }
  // Las dos escaleras tienen peldaños con alturas coherentes con cada nivel.
  for(const [st,start,end] of [...ground.stairs.map(st=>[st,0,Math.min(1,levels-1)]),...stairsLayout.map(st=>[st,1,levels-1])]){
    const steps=21,stepZ=(st.zBottom-st.zTop)/steps;
    for(let f=start;f<end;f++)for(let i=0;i<steps;i++){
      const rise=(i+1)*levelHeight/steps,z=st.zBottom-(i+.5)*stepZ;
      box(stairGroup,st.xMax-st.xMin-.16,.13,stepZ+.02,st.x,f*levelHeight+rise-.06,z,stairMat,false);
      if(i%4===0)for(const xx of [st.xMin+.10,st.xMax-.10])
        beam(stairGroup,[xx,f*levelHeight+rise+.06,z],[xx,f*levelHeight+rise+1.03,z],.019,railing);
    }
    for(let f=start;f<end;f++)for(const xx of [st.xMin+.10,st.xMax-.10])
      beam(stairGroup,[xx,f*levelHeight+1.11,st.zBottom],[xx,(f+1)*levelHeight+1.11,st.zTop],.030,railing);
  }
  // Ascensor visible en las seis plantas; el recorrido permite escoger el piso
  // desde el área de acceso mediante la tecla E. No se simula una cabina real en movimiento.
  for(const [lift,start,end] of [...ground.elevators.map(l=>[l,0,1]),...liftLayouts.map(l=>[l,1,levels])]){
  if(end<=start)continue;
  const shaftHeight=(end-start)*levelHeight,shaftY=(start+end)*levelHeight/2;
  for(const x of [lift.xMin,lift.xMax])
    box(elevatorGroup,.11,shaftHeight,lift.zBottom-lift.zTop,x,shaftY,(lift.zBottom+lift.zTop)/2,elevatorMetal,false);
  box(elevatorGroup,lift.xMax-lift.xMin,shaftHeight,.11,lift.x,shaftY,lift.zTop,elevatorMetal,false);
  for(let f=start;f<end;f++){
    const base=f*levelHeight;
    for(const x of [lift.x-.5,lift.x+.5])
      box(elevatorGroup,.96,2.48,.07,x,base+1.28,lift.zBottom,glass,false);
    box(elevatorGroup,lift.xMax-lift.xMin,.12,.08,lift.x,base+2.57,lift.zBottom,elevatorMetal,false);
    box(elevatorGroup,.14,.38,.10,lift.xMax+.12,base+1.35,lift.zBottom+.22,blue,false);
  }
  }
  function setClassroomDoorOpen(floor,id,opened){
    const door=classroomDoors.find(o=>o.floor===floor&&o.id===id);
    if(!door)return false;
    door.open=Boolean(opened);door.pivot.rotation.y=door.open?door.rotation:0;return true;
  }
  const staircases=stairsLayout;
  const elevator=liftLayout;
  const corridorBounds={left:X(-8.70*56/34),right:X(8.45*56/34),back:Z(-3.15*38/20),front:Z(2.30*38/20)};

  const campus=buildCampusExterior(environment,{width,depth,signColor,
    entrance:exterior.entranceLayout,buildingObstacles:exterior.obstacles});
  // Materiales translúcidos propios de la envolvente para vista 'transparente'.
  // Se preserva el material base y así el modo exterior no pierde calidad.
  for(const layer of [shell,envelope]) layer.traverse(o=>{
    if(o.isMesh && o.material){
      if(o.position.y>H+.45)return; // El cartel SENATI permanece nítido incluso con la fachada transparente.
      o.userData.originalMaterial=o.material;
      const ghost=o.material.clone();ghost.transparent=true;ghost.opacity=.20;ghost.depthWrite=false;
      o.userData.ghostMaterial=ghost;
    }
  });
  useMode({shell,envelope,roof,interior,mode,roofVisible});
  return {root,roof,shell,envelope,interior,structure,environment,campus,
    footprint:{left:floorBounds.left,right:exterior.rightBoundary,back,front},classroomDoors,setClassroomDoorOpen,
    classroomBounds:corridorBounds,scaleX,scaleZ,width,depth,
    setDoorOpen:exterior.setDoorOpen,entry:exterior.entry,stairs:staircases[1],staircases,elevator,elevators:liftLayouts,rooms,bathrooms,ground,roomsByFloor:f=>f===0?ground.rooms:rooms,stairsByFloor:f=>f===0?ground.stairs:f===1?[...ground.stairs,...stairsLayout]:stairsLayout,elevatorsByFloor:f=>f===0?ground.elevators:liftLayouts,
    firstFloorWalls:floorWallBoxes[0],floorWallBoxes,firstFloorIsEV52:true,
    walkBounds:{left:floorBounds.left,right:floorBounds.right,back:floorBounds.back,front:floorBounds.front},
    setMode(nextMode,nextRoof){useMode({shell,envelope,roof,interior,mode:nextMode,roofVisible:nextRoof});}};
}

