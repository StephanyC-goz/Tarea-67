/**
 * Dirección Nacional SENATI – recreación exterior e interior ESQUEMÁTICO.
 * La envolvente exterior sigue las fotos y los recorridos aportados por el usuario.
 * NO representa planos arquitectónicos ni estructuras certificadas.
 * Las medidas están elegidas para una maqueta de demostración.
 */
import {buildAtrio} from './senati-atrio.js';
import * as THREE from 'three';
import { buildCampusExterior } from './exterior-campus.js';
import {createPolishedFloorTexture} from './calidad-grafica.js';
import {EV52_ROOMS, EV52_DOORS, EV52_ELEVATORS, EV52_BATHROOMS, EV52_GROUND, EV52_STAIRWELLS, EV52_WALL_SEGMENTS, pyramidScale, DEFAULT_PYRAMID_WIDTH, DEFAULT_PYRAMID_DEPTH, DEFAULT_LEVEL_HEIGHT} from './ev52-layout.js';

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

  // V15: la torre es ESCALONADA. Cada piso queda un poco más pequeño que el de abajo (en ancho y en largo):
  // el piso inferior sobresale más que el siguiente, como una pirámide de terrazas.
  // Los pisos son bloques verticales; losa (fascia) y antepecho sobresalen del plano de ventanas.
  const LEAN = Z(6.2);                    // retroceso total de cada lado entre la base y la azotea
  const STEP = LEAN / levels;             // retroceso lateral por piso (≈1,3 m)
  const XSTEP = 0.6;                      // retroceso del extremo este por piso
  const outerFace = (side,y) => (side>0?front:back) + side*(Z(.14)+LEAN*(1-y/height));
  const wallFace = (side,f) => outerFace(side,f*levelHeight) - side*STEP*.40;   // plano de ventanas del piso f
  const fasciaFace = (side,f) => wallFace(side,f) + side*.45;                   // borde de la losa del piso f
  const xEnd = f => mainRight - f*XSTEP;                                        // extremo este del piso f
  box(envelope,facadeWidth,.48,depth-2.4,centerX,-.18,0,spandrel); // queda bajo el piso interior
  for (const side of [1,-1]) {
    const wallSide = new THREE.Group();
    wallSide.name = side>0?'Fachada larga del jardín frontal':'Fachada larga del pasaje de talleres';
    shell.add(wallSide);
    const bays = 15;
    for (let floor = 0; floor < levels; floor++) {
      const base = floor * levelHeight;
      const W = wallFace(side,floor);
      const R = xEnd(floor), fw = R - mainLeft, cx = (mainLeft+R)/2, bayWidth = fw/bays;
      const windowY = base + levelHeight*.52;
      const windowHeight = levelHeight*.42;
      // cuerpo oscuro del piso (fondo de las ventanas) y antepecho / losa que sobresalen
      box(wallSide,fw,levelHeight,.50,cx,base+levelHeight/2,W-side*.25,shadow);
      box(wallSide,fw,levelHeight*.30,.34,cx,base+levelHeight*.15,W+side*.13,spandrel);
      box(wallSide,fw,levelHeight*.26,.62,cx,base+levelHeight*.87,W+side*.14,concrete);
      // pequeña terraza visible: la cara superior de la losa del piso inferior queda a la vista
      for (let bay=0;bay<bays;bay++) {
        const x = mainLeft + bayWidth*(bay+.5);
        const glazing = windowTones[(floor*3+bay*7+(side>0?0:2))%windowTones.length];
        box(wallSide,bayWidth-.085,windowHeight,.05,x,windowY,W+side*.03,glazing,false);
        box(wallSide,.045,windowHeight,.11,x+bayWidth/2-.025,windowY,W+side*.07,trim,false);
        box(wallSide,bayWidth-.04,.055,.11,x,windowY+windowHeight*.26,W+side*.07,trim,false);
        if ((bay+floor)%3===0) box(wallSide,.038,windowHeight*.74,.085,x,windowY-windowHeight*.11,W+side*.065,trim,false);
        for (const sub of [.33,.66]) box(wallSide,.03,windowHeight,.05,x-bayWidth/2+bayWidth*sub,windowY,W+side*.06,shadow,false);
      }
      for (const y of [windowY-windowHeight/2,windowY+windowHeight/2]) box(wallSide,fw,.075,.2,cx,y,W+side*.06,trim,false);
      // Contrafuertes: un tramo por piso, cada uno retrocede con su piso (se leen como escalones).
      for (let rib=0;rib<=5;rib++) {
        const x = mainLeft + fw * rib / 5;
        const bz = W+side*.27, tz = W+side*.30;
        sideVolume(structure,'Contrafuerte escalonado',x-X(.38),x+X(.38),
          [[bz-.48,base],[bz+.48,base],[tz+.25,base+levelHeight*.74],[tz-.25,base+levelHeight*.74]],concrete);
      }
      // Condensadoras APOYADAS sobre el antepecho, dentro del hueco de la ventana (como en la fotografía).
      for (const [bay,fl] of [[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]) {
        if (fl!==floor) continue;
        const x = mainLeft+bayWidth*(bay+.5);
        const y = base+levelHeight*.30+.25;
        box(wallSide,.88,.49,.36,x,y,W+side*.11,white);
        const grille = new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.024,14),shadow);
        grille.rotation.x = Math.PI/2;
        grille.position.set(x-.13,y,W+side*.30);
        wallSide.add(grille);
        for (let line=0;line<4;line++) box(wallSide,.19,.018,.026,x+.22,y-.12+.08*line,W+side*.30,trim,false);
      }
    }
    const roofZ = wallFace(side,levels-1)+side*.10;
    const topEnd = xEnd(levels-1);
    const signWidth = (topEnd-mainLeft)*.97, signCx = (mainLeft+topEnd)/2;
    const signHeight = Math.min(5.6,levelHeight*1.45);
    const signY = height+signHeight/2+.17;
    box(shell,signWidth,signHeight,.28,signCx,signY,roofZ,blue);
    signPanel(shell,{width:signWidth-.16,height:signHeight-.14,x:signCx,y:signY,z:roofZ+side*.151,
      rotation:side>0?0:Math.PI,color:signColor});
    for (let post=0;post<10;post++) {
      const x = signCx+(post/9-.5)*signWidth*.94;
      box(shell,.09,.27,.13,x,height+.14,roofZ,shadow);
      beam(shell,[x,height+.08,roofZ-side*1.2],[x,signY+.18,roofZ-side*.15],.028,shadow);
    }
    const truss = standard('#7d848a',.62,.3);
    for (const x of [signCx-signWidth/2+.08,signCx+signWidth/2-.08]) {
      const foot = roofZ-side*Z(3.6), face = roofZ-side*.16;
      sideVolume(shell,'Armazón lateral del letrero',x-.05,x+.05,
        [[foot,height+.2],[face,height+.2],[face,signY+signHeight/2]],truss);
      for (const k of [.33,.66]) beam(shell,[x,height+.2,foot+(face-foot)*k],
        [x,height+.2+(signHeight+.1)*k,foot+(face-foot)*k],.055,shadow);
    }
    const baseFace = fasciaFace(side,0)+side*.30;
    obstacles.push({x0:mainLeft,x1:mainRight,z0:Math.min(side>0?front:back,baseFace),z1:Math.max(side>0?front:back,baseFace)});
  }

  // El extremo de la plaza tiene dos masas de concreto y un cuerpo central retirado.
  const entryX = walkBounds.left;
  const westX = Math.min(entryX-X(4),mainLeft-X(.12)); // Los paños sobresalen: la puerta y el muro azul quedan hundidos.
  const recessStart = Z(-3.25);
  const recessEnd = Z(10.6);
  const westSpan = recessEnd-recessStart;
  const westCenter = (recessStart+recessEnd)/2;
  const doorZ = Z(-.75);
  const halfWidth = Math.min(1.32,westSpan*.113);
  const doorHeight = Math.min(3.2,levelHeight*.67);
  const canopyY = levelHeight*1.29;
  const glassTop = canopyY-.29;
  const glassWidth = halfWidth*2+Math.min(.85,westSpan*.067);
  const glassStart = doorZ-glassWidth/2;
  const glassEnd = doorZ+glassWidth/2;
  const wallBack = outerFace(-1,0),wallFront = outerFace(1,0);
  const frontConcrete = standard(new THREE.Color(facadeColor).multiplyScalar(.79),.94);
  frontConcrete.map = concrete.map;
  frontConcrete.color.set(facadeColor).multiplyScalar(.92);
  const frontBlue = standard(new THREE.Color(signColor).multiplyScalar(.58),.72);
  // Las dos alas laterales de la entrada se mantienen como el original: muro continuo, de la base a la azotea.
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
  // Las puertas principales se mantienen siempre abiertas.
  function setDoorOpen() {
    leaves[0].rotation.y = -Math.PI*.49;
    leaves[1].rotation.y = Math.PI*.49;
  }
  setDoorOpen();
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
  {
    const w = 2*halfWidth-.045, h = entrySignHeight-.03;
    const sign = signPanel(portal,{width:w,height:h,x:0,y:doorHeight+entrySignHeight/2+.09,z:.099,color:signColor});
    const canvas = sign.material.map.image, ctx = canvas.getContext('2d'), cw = canvas.width, ch = cw*h/w;
    ctx.save(); ctx.scale(1,canvas.height/ch);
    ctx.fillStyle = signColor; ctx.fillRect(0,0,cw,ch);
    drawSenatiMark(ctx,cw*.17,ch*.5,ch*.68);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `800 ${ch*.62}px Arial`;
    ctx.fillText('SENATI',cw*.34,ch*.53,cw*.58);
    ctx.restore();
    sign.material.map.needsUpdate = true;
  }

  const blueStart = glassEnd+.045;
  const blueSpan = recessEnd-blueStart;
  // V14 (foto real): la hendidura oscura del muro inferior queda justo debajo de la de los paños superiores,
  // en el centro del tramo azul, y es más ancha que antes.
  const slitCenter = blueStart+blueSpan*.5;
  const slitWidth = Math.min(1.05,blueSpan*.085);
  const groundWallHeight = canopyY-.22;
  const slitBottom = groundWallHeight*.60;
  const ground = new THREE.Group();
  ground.name = 'Muro azul y directorio de escuelas';
  shell.add(ground);
  const blueX = entryX - Math.min(X(2.3), entryX-westX-1);
  const blueDepth = entryX+.10-blueX, blueMid = blueX+blueDepth/2;
  box(ground,blueDepth,groundWallHeight,slitCenter-slitWidth/2-blueStart,blueMid,groundWallHeight/2,(blueStart+slitCenter-slitWidth/2)/2,frontBlue);
  box(ground,blueDepth,groundWallHeight,recessEnd-slitCenter-slitWidth/2,blueMid,groundWallHeight/2,(recessEnd+slitCenter+slitWidth/2)/2,frontBlue);
  box(ground,blueDepth,slitBottom,slitWidth,blueMid,slitBottom/2,slitCenter,frontBlue);
  box(ground,.09,groundWallHeight-slitBottom,slitWidth,blueX+.55,(slitBottom+groundWallHeight)/2,slitCenter,shadow);
  obstacles.push({x0:blueX,x1:entryX,z0:blueStart,z1:recessEnd});
  box(ground,.28,groundWallHeight,glassStart-recessStart,entryX-.04,groundWallHeight/2,(glassStart+recessStart)/2,concrete);
  const directoryWidth = (slitCenter-slitWidth/2-blueStart)*.91;
  signPanel(ground,{width:directoryWidth,height:groundWallHeight*.69,x:blueX-.014,
    y:groundWallHeight*.60,z:blueStart+directoryWidth*.54,rotation:-Math.PI/2,
    lines:['› Escuela de Tecnologías','  de la Información','› Escuela de Confecciones','› Centro de Idiomas']});

  const recessDepth = entryX-westX;
  const balcony = new THREE.Group();
  balcony.name = 'Vuelos, barandas y paños azules del lateral';
  envelope.add(balcony);
  const ledgeY = [canopyY,levelHeight*1.72,levelHeight*3.52];
  for (const y of ledgeY) {
    if (y>=height-.55) continue;
    if (y===canopyY) continue;
    if (y>levelHeight*2.5) {
      const run = recessDepth-.9;
      box(balcony,run,.30,westSpan,entryX+.1-run/2,y,westCenter,frontConcrete);
      box(balcony,run,.055,westSpan,entryX+.1-run/2,y-.18,westCenter,frontBlue); // cielo raso azul, como en la foto desde el piso
      continue;
    }
    // Banda maciza entre la planta baja y el balcón: sin huecos a la vista.
    const bandBottom = canopyY-.22, bandTop = y-.20, frontX = westX+.30;
    box(balcony,entryX+.10-frontX,bandTop-bandBottom,westSpan,(entryX+.10+frontX)/2,(bandTop+bandBottom)/2,westCenter,concrete);
    box(balcony,entryX+.10-frontX,.07,westSpan,(entryX+.10+frontX)/2,bandBottom-.03,westCenter,white);
    const railingX = frontX+.08;
    for (const railY of [bandTop+.32,bandTop+.55]) beam(balcony,[railingX,railY,recessStart+.12],[railingX,railY,recessEnd-.12],.024,aluminum);
    for (let post=0;post<=16;post++) {
      const z = recessStart+.12+(westSpan-.24)*post/16;
      beam(balcony,[railingX,bandTop,z],[railingX,bandTop+.58,z],.027,aluminum);
    }
  }
  const upperPanelBottom = levelHeight*1.72-.20;
  const upperPanelTop = Math.min(height-.55,levelHeight*3.52-.33);
  if (upperPanelTop>upperPanelBottom) {
    // V14 (foto real): los paños azules empiezan donde empieza el muro azul inferior (a la derecha de la puerta)
    // y llegan hasta el muro de la derecha; la hendidura oscura coincide con la del muro inferior.
    const panelH = upperPanelTop-upperPanelBottom, panelY = (upperPanelTop+upperPanelBottom)/2;
    const leftWidth = slitCenter-slitWidth/2-blueStart, rightWidth = recessEnd-(slitCenter+slitWidth/2);
    box(balcony,.30,panelH,leftWidth,entryX-.22,panelY,blueStart+leftWidth/2,frontBlue);
    box(balcony,.30,panelH,rightWidth,entryX-.22,panelY,recessEnd-rightWidth/2,frontBlue);
    box(balcony,.09,panelH,slitWidth,entryX+.03,panelY,slitCenter,shadow);
    // A la izquierda de los paños (sobre la puerta): nicho oscuro y aletas de concreto escalonadas.
    const nicheLength = blueStart-recessStart;
    const darkConcrete = standard(new THREE.Color(facadeColor).multiplyScalar(.40),.95);
    box(balcony,.12,panelH,nicheLength,entryX+.05,panelY,recessStart+nicheLength/2,darkConcrete);
    // Escalera de concreto pegada a la pared (foto real): sube hacia los paños azules, en tono oscuro,
    // con un borde claro y delgado en cada peldaño.
    const stairDepth = Math.min(1.3,recessDepth-.4), stairSteps = 4;
    const stairZ = i => recessStart+nicheLength*i/stairSteps, stairY = i => upperPanelBottom+panelH*i/stairSteps;
    const stairProfile = [[recessStart,upperPanelBottom],[blueStart,upperPanelBottom]];
    for (let i=stairSteps-1;i>=0;i--) stairProfile.push([stairZ(i+1),stairY(i+1)],[stairZ(i),stairY(i+1)]);
    sideVolume(balcony,'Escalera de concreto pegada a la pared sobre la puerta',entryX+.1-stairDepth,entryX+.1,
      stairProfile,standard(new THREE.Color(facadeColor).multiplyScalar(.5),.95));
    const pebble = standard(new THREE.Color(facadeColor).lerp(new THREE.Color('#e4e0d8'),.35),.97); pebble.map = concrete.map;
    for (let i=1;i<=stairSteps;i++) {
      const zc = (stairZ(i)+stairZ(i-1))/2, zl = nicheLength/stairSteps;
      box(balcony,stairDepth+.22,.10,zl+.08,entryX+.1-(stairDepth+.22)/2,stairY(i)+.05,zc,pebble,false);   // terraza de piedra lavada
      // Foto de la puerta: cada terraza tiene viga de concreto en el borde y un panel blanco debajo.
      box(balcony,.10,.26,zl,entryX+.1-stairDepth-.12,stairY(i)-.10,zc,standard(new THREE.Color(facadeColor).multiplyScalar(.62),.95),false);
      box(balcony,.05,panelH/stairSteps-.30,zl-.04,entryX+.1-stairDepth-.10,stairY(i)-.28-(panelH/stairSteps-.30)/2,zc,white,false);
    }
  }
  box(balcony,.24,height-upperPanelTop,westSpan,entryX+.06,(height+upperPanelTop)/2,westCenter,concrete);
  // Dos franjas corridas de ventanas con marcos blancos bajo el volumen volado.
  for (const y of [levelHeight*3.98,levelHeight*4.62]) {
    if (y>=height-.65) continue;
    const count = 12, paneWidth = westSpan/count, paneHeight = levelHeight*.30;
    for (let i=0;i<count;i++) {
      const z = recessStart+(i+.5)*paneWidth;
      box(balcony,.085,paneHeight,paneWidth-.05,entryX-.25,y,z,windowTones[i%windowTones.length],false);
      box(balcony,.12,paneHeight,.055,entryX-.29,y,z+paneWidth/2,white,false);
    }
    for (const edge of [-1,1]) box(balcony,.14,.08,westSpan,entryX-.30,y+edge*paneHeight/2,westCenter,white,false);
  }
  addPlazaFacade();
  function addPlazaFacade() {
    const detail = new THREE.Group();
    detail.name = 'Fachada SENATI · volúmenes de la referencia';
    shell.add(detail);
    const ribbed = standard('#d9dcda',.78);
    const joint = standard('#b4b8b6',.85);
    const recess = entryX-westX;
    // Volumen blanco macizo en voladizo, con juntas verticales.
    const capHeight = levelHeight*1.02, capY = height-capHeight/2+.40;
    const capDepth = recess+1.35, capX = entryX-capDepth/2+.1;
    box(detail,capDepth,capHeight,westSpan*.97,capX,capY,westCenter,ribbed);
    for (let i=1;i<12;i++) box(detail,.025,capHeight-.12,.05,capX-capDepth/2-.012,capY,
      westCenter+westSpan*.97*(i/12-.5),joint,false);
    // Cierre retranqueado sobre el paño derecho, que es más bajo que el izquierdo.
    const stepBase = height-levelHeight*.82;
    sideVolume(detail,'Cierre superior del paño derecho',entryX+.9,entryX+1.25,
      [[recessEnd,stepBase-.1],[outerFace(1,stepBase),stepBase-.1],[outerFace(1,height),height+.2],[recessEnd,height+.2]],concrete);
    // El escalonado del lado izquierdo del vano se resuelve ahora con las aletas sobre la puerta (ver arriba).
    // Torre de concreto que sobresale de la azotea, a la derecha del volumen blanco.
    const towerWidth = Math.min(Z(3.5),westSpan*.27), towerHeight = height+levelHeight*.86;
    const towerBack = entryX+.8, towerFront = westX-1.45;
    const towerConcrete = frontConcrete.clone();
    towerConcrete.color.multiplyScalar(1.08);
    box(detail,towerBack-towerFront,towerHeight+1.35,towerWidth,(towerBack+towerFront)/2,(towerHeight-1.35)/2,
      recessEnd+towerWidth/2-.12,towerConcrete);
    obstacles.push({x0:towerFront,x1:westX,z0:recessEnd-.12,z1:recessEnd+towerWidth-.12});
    // Luminarias sobre la azotea.
    for (let i=0;i<6;i++) {
      const z = recessStart-Z(2.6)+i*(westSpan+Z(1.6))/6;
      beam(detail,[westX+.35,height,z],[westX+.35,height+1.55,z],.03,aluminum);
      box(detail,.22,.24,.30,westX+.28,height+1.6,z,white);
    }
    // Banderola "Tecnologías de la Información" a la izquierda del acceso.
    const bannerWidth = Math.min(Z(2.7),westSpan*.2), bannerHeight = levelHeight*1.18;
    const standOff = .55;
    const banner = (title,w,h,x,y,z,rotation,color) => {
      const panel = signPanel(detail,{width:w,height:h,x,y,z,rotation,color});
      const canvas = panel.material.map.image, ctx = canvas.getContext('2d'), cw = canvas.width;
      const ch = cw*h/w; // Alto lógico: evita estirar el texto en paneles verticales.
      ctx.save(); ctx.scale(1,canvas.height/ch);
      ctx.fillStyle = color; ctx.fillRect(0,0,cw,ch);
      drawSenatiMark(ctx,cw*.22,ch*.075,cw*.17);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = `800 ${cw*.14}px Arial`; ctx.fillText('SENATI',cw*.35,ch*.075,cw*.55);
      ctx.textAlign = 'center'; ctx.font = `800 ${cw*.13}px Arial`;
      title.forEach((line,i) => ctx.fillText(line,cw*.5,ch*(.18+.095*i),cw*.9));
      ctx.fillStyle = '#35b8e8'; ctx.fillRect(cw*.08,ch*.43,cw*.84,ch*.012);
      for (let i=0;i<7;i++) ctx.fillRect(cw*.12,ch*(.50+.06*i),cw*(.76-.07*(i%3)),ch*.009);
      ctx.restore();
      panel.material.map.needsUpdate = true;
      panel.name = 'Banderola · '+title.join(' ');
      // Cartel independiente: caja con grosor, separada de la pared y sujeta por dos brazos.
      const normal = {x:Math.sin(rotation), z:Math.cos(rotation)}, side = {x:Math.cos(rotation), z:-Math.sin(rotation)};
      const body = box(detail,w+.10,h+.10,.12,x-normal.x*.07,y,z-normal.z*.07,aluminum);
      body.rotation.y = rotation;
      for (const dy of [-.32,.32]) for (const dx of [-.30,.30]) {
        const px = x+side.x*w*dx, pz = z+side.z*w*dx;
        beam(detail,[px-normal.x*.12,y+h*dy,pz-normal.z*.12],[px-normal.x*standOff,y+h*dy,pz-normal.z*standOff],.035,aluminum);
      }
    };
    banner(['TECNOLOGÍAS','DE LA','INFORMACIÓN'],bannerWidth,bannerHeight,
      westX-standOff,bannerHeight/2+.62,recessStart-bannerWidth/2-Z(.35),-Math.PI/2,'#0b3f9c');
    banner(['PROGRAMAS','MODULARES','DE CAPACITACIÓN'],Math.min(1.5,recess*.8),bannerHeight*.9,
      westX+(entryX-westX)*.42,bannerHeight*.45+.62,recessStart+standOff,0,'#0a6f9e');
  }

  // Zócalo: la calle está más baja que la plaza; así el edificio no se ve flotando.
  const plinthDepth = 1.35, plinthTop = -.012;
  const faceBack = outerFace(-1,0)-.86, faceFront = outerFace(1,0)+.86;
  const plinth = (name,x0,x1,z0,z1,material,top=plinthTop) => {
    const mesh = box(shell,x1-x0,plinthDepth+top,z1-z0,(x0+x1)/2,(top-plinthDepth)/2,(z0+z1)/2,material);
    mesh.name = name;
  };
  plinth('Relleno de la base',entryX,mainRight+.30,faceBack+.2,faceFront-.2,concrete,-.40);
  plinth('Base del paño izquierdo',westX+.02,entryX,faceBack+.2,recessStart,concrete);
  plinth('Base del paño derecho',westX+.02,entryX,recessEnd,faceFront-.2,concrete);
  for (const [z0,z1] of [[faceBack-.08,faceBack+.22],[faceFront-.22,faceFront+.08]])
    plinth('Muro azul de la base',westX,mainRight+.55,z0,z1,blue,.10);
  plinth('Muro azul del extremo',mainRight+.25,mainRight+.55,faceBack+.22,faceFront-.22,blue,.10);

  // El extremo opuesto también es escalonado: cada piso termina un poco antes que el de abajo.
  for (let f=0;f<levels;f++) {
    const zA = wallFace(-1,f)-.20, zB = wallFace(1,f)+.20, e = xEnd(f);
    box(envelope,.43,levelHeight,zB-zA,e+.115,f*levelHeight+levelHeight/2,(zA+zB)/2,concrete);
    box(envelope,.9,levelHeight*.26,zB-zA+.5,e+.1,f*levelHeight+levelHeight*.87,(zA+zB)/2,concrete);
  }

  // V17 · posterior (+X). Mirando desde el estacionamiento, +Z queda a la izquierda.
  // Las alas se recortan fuera de los cuerpos, y todos los huecos son geometría abierta.
  const rear = (()=>{
    const g = new THREE.Group(); g.name='Posterior V17 · volúmenes y portal abierto'; envelope.add(g);
    const ex=mainRight, xx=v=>ex+X(v), zz=Z, H=height, L=levelHeight;
    const whiteRear=standard('#eaeae4',.78), whiteEdge=standard('#f3f4f0',.66);
    // Concreto natural de la foto: color independiente del gris guardado en escenas antiguas.
    const beige=standard('#BFA78F',.91), beigeShade=standard('#8A7B6E',.96);
    const grain=concreteGrain();
    beige.map=beigeShade.map=grain; beige.bumpMap=beigeShade.bumpMap=grain;
    beige.bumpScale=.045; beigeShade.bumpScale=.035;
    const blueRear=standard('#0047AB',.62);
    const dark=standard('#162631',.26,.23), glassBlue=standard('#17467A',.21,.20);
    const clear=new THREE.MeshPhysicalMaterial({color:'#91b7c7',roughness:.13,metalness:.06,transparent:true,opacity:.38,depthWrite:false,side:THREE.DoubleSide});
    const block=(name,x0,x1,y0,y1,z0,z1,mat,casts=true)=>{
      const m=box(g,x1-x0,y1-y0,z1-z0,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,mat,casts);m.name=name;return m;
    };
    const solid=(name,x0,x1,y0,y1,z0,z1,mat)=>{const m=block(name,x0,x1,y0,y1,z0,z1,mat);if(y0<.15&&y1>1)obstacles.push({x0,x1,z0,z1});return m;};
    // Los bordes inclinados se unen al edificio existente y no invaden las siete ranuras.
    // En este proyecto el atrio posterior está en +X (no +Z). Las cotas se miden
    // desde la cara central, en metros de maqueta, sin escalar la diferencia de planos.
    const logoFace=xx(10.0), wingFace=logoFace-4.0, rightBandFace=wingFace-.24;
    const lowFace=logoFace-.7, blueFace=lowFace-1.35, cantFace=logoFace+3.2;
    const rightInner=zz(-14.6);
    for(const side of [1,-1]){
      const inner=side>0?zz(14.65):rightInner;
      const foot=outerFace(side,0), top=outerFace(side,H);
      // El faldón izquierdo continúa detrás de la aleta azul, con pie más ancho y borde diagonal.
      const outerX=side>0?blueFace-.18:wingFace;
      sideVolume(g,side>0?'Borde posterior inclinado izquierdo':'Borde posterior inclinado derecho',xx(-4.1),outerX,
        [[inner,0],[foot,0],[top,H+.12],[inner,H+.12]],beige);
      obstacles.push({x0:xx(-4.1),x1:outerX,z0:Math.min(inner,foot),z1:Math.max(inner,foot)});
    }
    // Aleta azul independiente, unida al cuerpo blanco por el lateral, no a la pared gris.
    solid('Aleta azul SENATI',xx(-.2),blueFace,0,H+2.85,zz(12.7),zz(15.05),blueRear);
    // División en jambas/dinteles y vidrio al fondo: no se superponen caras coplanares.
    function windowBand({name,x0,x1,y0,y1,z0,z1,winY0,winY1,count,gap,material,glass=dark}){
      const t=.24, faceBack=x1-t, cell=(z1-z0)/count;
      block(name+' · fondo',x0,faceBack,y0,y1,z0,z1,material);
      block(name+' · antepecho',faceBack,x1,y0,winY0,z0,z1,material);
      block(name+' · dintel',faceBack,x1,winY1,y1,z0,z1,material);
      for(let i=0;i<count;i++){
        const a=z0+i*cell,b=a+cell,l=a+gap/2,r=b-gap/2;
        block(name+' · machón',faceBack,x1,winY0,winY1,a,l,material);
        block(name+' · ventana '+(i+1),faceBack+.025,faceBack+.065,winY0+.035,winY1-.035,l+.035,r-.035,glass,false);
        block(name+' · machón',faceBack,x1,winY0,winY1,r,b,material);
      }
    }
    // Bloque de dos niveles. La ventana queda en la abertura, no detrás de una placa opaca.
    const lowZ0=zz(6.9),lowZ1=zz(12.2);
    for(let f=0;f<2;f++)windowBand({name:'Bloque blanco inferior N'+(f+1),x0:xx(.05),x1:lowFace,y0:f*L,y1:(f+1)*L,z0:lowZ0,z1:lowZ1,
      winY0:f*L+L*.30,winY1:f*L+L*.72,count:1,gap:(lowZ1-lowZ0)*.58,material:whiteRear});
    obstacles.push({x0:xx(.05),x1:lowFace,z0:lowZ0,z1:lowZ1});
    // Voladizo profundo: siete rendijas iguales en la franja alta. Frente X mayor que las alas.
    const cantZ0=zz(.65),cantZ1=zz(12.55),cantTop=H-.13,cantBottom=H-L*1.85;
    windowBand({name:'Voladizo superior blanco',x0:xx(-.85),x1:cantFace,y0:cantBottom,y1:cantTop,z0:cantZ0,z1:cantZ1,
      winY0:cantBottom+L*.47,winY1:cantBottom+L*.88,count:7,gap:(cantZ1-cantZ0)/7*.48,material:whiteRear});
    block('Sofito del gran voladizo blanco',logoFace,cantFace-.015,cantBottom-.10,cantBottom-.008,cantZ0,cantZ1,whiteEdge);
    // Franja de sombra retranqueada entre las dos cajas blancas (como en la referencia).
    block('Paño oscuro bajo voladizo blanco',xx(.1),blueFace-.28,2*L,cantBottom-.11,lowZ0,lowZ1,dark);
    for(const y of [2*L+.11,2*L+.61])block('Baranda de bloque blanco',lowFace-.1,lowFace-.055,y,y+.045,lowZ0,lowZ1,aluminum,false);
    for(let z=lowZ0+.12;z<lowZ1;z+=.9)block('Poste de baranda de bloque blanco',lowFace-.12,lowFace-.045,2*L,2*L+.66,z,z+.045,aluminum,false);
    for(let i=1;i<7;i++)block('Junta de revestimiento blanco',cantFace+.002,cantFace+.008,cantBottom+L*.91,cantTop-.08,
      cantZ0+(cantZ1-cantZ0)*i/7-.009,cantZ0+(cantZ1-cantZ0)*i/7+.009,whiteEdge,false);
    // Pórtico de dos niveles, centrado en el bloque del logo. No hay un muro delante del vidrio.
    const pz0=zz(-9.65),pz1=zz(-1.10),pc=(pz0+pz1)/2, pw=pz1-pz0;
    const ph=Math.min(L*2-.18,H*.45),lip=logoFace+.55,glassX=lip-3.5,backX=xx(.65),j=Z(.56);
    const bodyZ0=zz(-10.65),bodyZ1=zz(.60);
    // Jambas laterales macizas, con paso abierto entre las dos. El techo y el cuerpo del logo
    // comienzan por encima de la cuadrícula, de modo que no pueden atravesarla.
    solid('Jamba estructural posterior derecha',xx(-.25),logoFace,0,ph,bodyZ0,pz0-j,beige);
    solid('Jamba estructural posterior izquierda',xx(-.25),logoFace,0,ph,pz1+j,bodyZ1,beige);
    for(const [name,z0,z1] of [['derecha',pz0-j,pz0],['izquierda',pz1,pz1+j]]){
      solid('Marco blanco lateral '+name,backX,lip,0,ph+.38,z0,z1,whiteEdge);
    }
    block('Gran marquesina de concreto',glassX-.65,lip+.22,ph,ph+.55,pz0-j,pz1+j,beige);
    block('Sofito blanco del portal',glassX-.65,lip+.20,ph-.065,ph-.008,pz0-j,pz1+j,whiteEdge,false);
    block('Cielo raso del portal',backX,glassX-.65,ph-.09,ph,pz0,pz1,whiteRear);
    block('Pavimento del vestíbulo',backX,lip+.22,-.09,.035,pz0-j,pz1+j,whiteRear,false);
    // Mampara exacta 4 × 4. Puertas centrales con carril y hojas de vidrio en la primera fila.
    const row=[.035,Math.min(2.50,ph*.32),ph*.53,ph*.765,ph-.025],cw=pw/4;
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){
      const a=pz0+c*cw,b=a+cw, ya=row[r]+.055,yb=row[r+1]-.055;
      const pane=block('Mampara posterior '+(r+1)+'×'+(c+1),glassX-.035,glassX+.015,ya,yb,a+.055,b-.055,
        r===0?clear:(r===1&&c%2===0?glassBlue:(c===1?dark:glassBlue)),false);
      if(r===0&&[1,2].includes(c))pane.name+=' · hoja corrediza';
    }
    for(let i=0;i<=4;i++)block('Montante aluminio',glassX+.025,glassX+.13,row[0],ph,pz0+cw*i-.045,pz0+cw*i+.045,aluminum,false);
    for(const y of row)block('Travesaño aluminio',glassX+.025,glassX+.13,y-.035,y+.035,pz0,pz1,aluminum,false);
    for(const z of [pc-.22,pc+.22])block('Tirador de puerta',glassX+.15,glassX+.22,.92,1.52,z-.027,z+.027,aluminum,false);
    block('Carril de puertas corredizas',glassX-.12,glassX+.20,row[1]-.045,row[1]+.045,pz0+cw,pz1-cw,aluminum,false);
    // Vestíbulo visible detrás de la mampara (la fachada principal continúa siendo el acceso operativo).
    block('Fondo del vestíbulo posterior',backX,backX+.20,0,ph-.09,pz0,pz1,standard('#364954',.85),false);
    const lamp=new THREE.MeshBasicMaterial({color:'#fff4d9'});
    for(const z of [pc-cw,pc,pc+cw])block('Luz de vestíbulo',backX+.55,glassX-.8,ph-.15,ph-.11,z-.12,z+.12,lamp,false);
    // Cuerpo sobresaliente del logotipo: macizo, inmediatamente encima de la marquesina.
    const logoBottom=ph+.55,logoTop=Math.max(logoBottom+.9,H-L*1.72);
    block('Cuerpo beige del logotipo SENATI',xx(-.3),logoFace,logoBottom,logoTop,bodyZ0,bodyZ1,beige);
    // El cuerpo central continúa hasta la corona. El ala con ventanas tiene un plano
    // independiente, cuatro metros por detrás del logo (incluyendo su fascia).
    block('Remate vertical del cuerpo central',xx(-.3),logoFace,logoTop,H,bodyZ0,bodyZ1,beige);
    const wingZ0=zz(-14.6),wingZ1=bodyZ0;
    solid('Zócalo del ala posterior derecha',xx(-.3),wingFace,0,L,wingZ0,wingZ1,beige);
    for(let i=1;i<levels;i++){
      const y0=i*L,y1=(i+1)*L,f=rightBandFace-i*.10;
      windowBand({name:'Concreto escalonado alto '+i,x0:xx(-.3),x1:f,y0,y1,z0:wingZ0,z1:wingZ1,
        winY0:y0+L*.27,winY1:y0+L*.66,count:2,gap:(wingZ1-wingZ0)*.07,material:beige,glass:i===levels-2?glassBlue:dark});
      block('Fascia de concreto '+i,f,wingFace,y1-.21,y1,wingZ0,wingZ1,beigeShade);
    }
    // Juntas de hormigonado discretas en el paño vertical principal (no atraviesan el portal).
    for(let y=logoBottom+L;y<H-.2;y+=L)block('Junta horizontal de concreto',logoFace+.003,logoFace+.009,y,y+.023,bodyZ0+.05,bodyZ1-.05,beigeShade,false);
    // Logo en relieve: isotipo extruido y caracteres trazados mediante perfiles sólidos.
    function relief(name,points,centerZ,centerY,w,h,holes=[]){
      const shape=new THREE.Shape();points.forEach(([u,v],i)=>i?shape.lineTo(u*w,v*h):shape.moveTo(u*w,v*h));shape.closePath();
      for(const list of holes){const path=new THREE.Path();list.forEach(([u,v],i)=>i?path.lineTo(u*w,v*h):path.moveTo(u*w,v*h));path.closePath();shape.holes.push(path);}
      const geo=new THREE.ExtrudeGeometry(shape,{depth:.10,bevelEnabled:false});geo.rotateY(Math.PI/2);
      const m=new THREE.Mesh(geo,whiteEdge);m.position.set(logoFace+.035,centerY,centerZ);m.name=name;m.castShadow=true;g.add(m);
    }
    const ly=logoTop-logoBottom, markY=logoBottom+ly*.70, markW=Math.min(Z(2.7),ly*.56), markH=ly*.44;
    const mark=[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]];
    relief('Isotipo SENATI en relieve',mark,pc,markY,markW,markH);
    // Tipografía blanca sobre una superficie desplazada 3 cm del concreto, con relieve fino por carácter.
    const glyphs={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.60],[1,.60],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.30,0],[.30,1],[.70,1],[.70,0]]};
    const labelW=Math.min(Z(6.8),pw*.83),letterW=labelW/7.1,letterH=Math.min(L*.45,ly*.27);
    [...'SENATI'].forEach((ch,i)=>relief('Letra '+ch,glyphs[ch].map(([u,v])=>[u-.5,v-.5]),pc+(2.5-i)*letterW*1.18,logoBottom+ly*.245,letterW,letterH,ch==='A'?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));
    // Corona: el texto completo queda encima de TODOS los volúmenes y dentro del ancho libre de la aleta.
    const sz0=zz(-15.10),sz1=zz(12.25),sh=Math.min(2.65,L*.73),sy=H+.40+sh/2,sx=logoFace+.35,sw=sz1-sz0;
    block('Cartel azul posterior completo',sx-.22,sx,sy-sh/2,sy+sh/2,sz0,sz1,blueRear);
    const c=document.createElement('canvas');c.width=3072;c.height=Math.round(c.width*sh/sw);
    const ctx=c.getContext('2d');ctx.fillStyle='#0047AB';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#fff';ctx.font=`700 ${Math.floor(c.height*.38)}px Arial`;ctx.textBaseline='middle';ctx.textAlign='center';
    ctx.fillText('Excelencia en',c.width/2,c.height*.28,c.width*.93);
    ctx.fillText('Formación Tecnológica',c.width/2,c.height*.72,c.width*.93);
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(sw-.06,sh-.06),new THREE.MeshBasicMaterial({map:tx}));sign.name='Texto posterior completo';sign.rotation.y=Math.PI/2;sign.position.set(sx+.018,sy,(sz0+sz1)/2);g.add(sign);
    for(const z of [sz0+.3,sz1-.3,(sz0+sz1)/2])beam(g,[xx(.7),H+.18,z],[sx-.23,sy-sh*.34,z],.09,trim);
    // Separar colisiones del vestíbulo: se puede llegar hasta la mampara, que no es una salida jugable.
    obstacles.push({x0:xx(-.25),x1:glassX+.03,z0:pz0,z1:pz1});
    return {baseX:xx(-.35),frontX:Math.max(lip+.22,lowFace,logoFace),lowFace,logoFace,cantFace,wingFace,blueFace,doorX:glassX,doorZ:pc,doorZ0:pz0,doorZ1:pz1,z0:outerFace(-1,0),z1:outerFace(1,0),leftBlockZ:zz(9.5)};
  })();
  const roofLeft=entryX-.06, roofRight=mainRight+1.35;
  box(roof,roofRight-roofLeft,.45,wallFace(1,levels-1)-wallFace(-1,levels-1)+1.0,(roofLeft+roofRight)/2,height+.15,(wallFace(1,levels-1)+wallFace(-1,levels-1))/2,spandrel);

  return {
    entry:{side:'left',x:entryX,z:doorZ,halfWidth,frontZ:front,approach:{x:westX-X(6.6),z:doorZ,yaw:-Math.PI/2}},
    entranceLayout:{westX,blueX,recessStart,recessEnd,blueStart,doorX:entryX,doorZ,halfWidth},
    rightBoundary: mainRight+.7,
    obstacles, rear,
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
 return {rooms:plan.rooms.map(room),bathrooms:plan.bathrooms.map(room),walls:plan.walls.map(room),atrium:room(plan.atrium),corridor:{...plan.corridor},doors:plan.doors.map(d=>({...d,x:X(d.x),z:Z(d.z)})),stairs:plan.stairs.map(core),elevators:plan.elevators.map(core)};
}
export function buildPiramideSENATI(parent,{width=DEFAULT_PYRAMID_WIDTH,depth=DEFAULT_PYRAMID_DEPTH,levelHeight=DEFAULT_LEVEL_HEIGHT,levels=6,mode='exterior',roofVisible=false,facadeColor='#988e83',signColor='#1251cb'}={}){
  const root=new THREE.Group();root.name='Dirección Nacional SENATI · V20: concreto natural y relieve posterior';parent.add(root);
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
    const a=ground.atrium,atriumHole={x0:a.x0,x1:a.x1,z0:a.z0,z1:a.z1};
    const slabHoles=withHoles?[...holes,atriumHole,...(Math.abs(y-levelHeight)<.001?ground.stairs.map(st=>({x0:st.xMin,x1:st.xMax,z0:st.zTop,z1:st.zBottom})):[])]:[];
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
    if(f!==0)furnishServices(floor,floorBaths,floorStairs,floorWallBoxes[f],base,levelHeight,box,standard,placeFloorLabel);
    for(const r of floorRooms){
      const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
      if(f!==0)placeFloorLabel(floor,`${f+1} · ${r.label}`,cx,cz,Math.min(2.8,r.x1-r.x0-.20),'#2e5680',base+.09);
      if(r.pcs){
        const tx=cx+(r.side==='lower'?-1.7*scaleX:0),tz=r.z0+.75;
        box(floor,Math.min(1.60,r.x1-r.x0-.22),.80,.07,tx,base+1.69,r.z0+.18,boardSurface,false);
        box(floor,1.05,.08,.56,tx,base+.78,tz,deskWood);
        for(const leg of [-.44,.44])box(floor,.07,.74,.45,tx+leg,base+.39,tz,deskWood,false);
        floorWallBoxes[f].push({x0:tx-.525,x1:tx+.525,z0:tz-.28,z1:tz+.28});
      }
    }
    // Galerías alrededor del hall; la planta baja se detalla en senati-atrio.js.
    if(f!==0)placeFloorLabel(floor,'GALERÍA · PISO '+(f+1),0,Z(5.55),4.10,'#246a61',base+.092);
    if(f===1)protectGroundOpeningV13(floor,ground.stairs,floorWallBoxes[f],base,box,standard);
    for(const lift of floorLifts){
      placeFloorLabel(floor,lift.id.toUpperCase(),lift.x,lift.accessZ+.20,1.85,'#126f7a',base+.075);
      const label=new THREE.Mesh(new THREE.PlaneGeometry(1.65,.40),signCanvas(lift.id.toUpperCase()+' · '+(f+1),'#125b71'));
      label.position.set(lift.x,base+2.90,lift.zBottom+.08);floor.add(label);
    }
  }
  buildAtrio({parent:interior,levelHeight,levels,X,Z,floorWallBoxes,put:box,mat:standard});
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

  // V14: la base del edificio se ensancha por la inclinación mayor; la calle y la plaza se alejan un 14 % en profundidad.
  const campus=buildCampusExterior(environment,{width,depth:depth*1.14,signColor,
    entrance:exterior.entranceLayout,buildingObstacles:exterior.obstacles,rear:exterior.rear});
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

