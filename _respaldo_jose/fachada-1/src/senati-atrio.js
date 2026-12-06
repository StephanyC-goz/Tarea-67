// Primer piso y hall central de la Pirámide SENATI, modelados a partir de fotos del interior.
// Referencias al entrar (mirando hacia +x): frente = carteles; atrás = columna gris;
// izquierda (-z) = volumen blanco de ventanas; derecha (+z) = oficinas y galerías.
import * as THREE from 'three';
import {EV52_GROUND} from './ev52-layout.js';

const A=EV52_GROUND.atrium;          // hueco de doble/múltiple altura
const SIDE=10.2;                     // fondo de las oficinas laterales en planta baja

function canvasMaterial(w,h,draw,{lit=true,repeat}={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  if(repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...repeat);}
  return lit?new THREE.MeshBasicMaterial({map:t,toneMapped:false,side:THREE.DoubleSide}):new THREE.MeshStandardMaterial({map:t,roughness:.8,side:THREE.DoubleSide});
}
// Ruido determinista: concreto expuesto y baldosas sin cambiar entre ejecuciones.
function noise(g,w,h,count,colors,size){
  let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<count;i++){g.fillStyle=colors[i%colors.length];g.fillRect(rnd()*w,rnd()*h,size*(.5+rnd()),size*(.5+rnd()));}
}
function concrete(base,repeat){return canvasMaterial(256,256,(g,w,h)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h);noise(g,w,h,1500,['#00000016','#ffffff12','#0000000c'],3);
},{lit:false,repeat});}
function tiles(base,line,repeat){return canvasMaterial(256,256,(g,w,h)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h);
  noise(g,w,h,420,['#8d867a22','#ffffff30'],2);
  for(let i=0;i<70;i++){g.fillStyle='#8b857b1a';g.fillRect((i*67)%w,(i*37)%h,2,22+(i%5)*7);}
  g.strokeStyle=line;g.lineWidth=2;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,h);g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke();}
},{lit:false,repeat});}

function senatiLogo(g,x,y,r,color='#10295c'){
  g.fillStyle=color;g.beginPath();
  for(let i=0;i<6;i++){const a=Math.PI/3*i,px=x+r*Math.cos(a),py=y+r*Math.sin(a);i?g.lineTo(px,py):g.moveTo(px,py);}
  g.closePath();g.fill();
  g.strokeStyle='#fff';g.lineWidth=r*.17;g.lineCap='square';g.beginPath();
  g.moveTo(x+r*.45,y-r*.34);g.lineTo(x-r*.30,y-r*.34);g.lineTo(x-r*.42,y-r*.05);g.lineTo(x+r*.42,y+r*.05);g.lineTo(x+r*.30,y+r*.34);g.lineTo(x-r*.45,y+r*.34);g.stroke();
}
function lines(g,list,x,y,step,maxWidth){list.forEach((t,i)=>g.fillText(t,x,y+i*step,maxWidth));}

// Gigantografías del frente, con el texto de las fotos.
function bannerMaterial(kind,width,height){
  const W=512,H=Math.round(W*height/width);
  return canvasMaterial(W,H,g=>{
    const languages=kind==='idiomas',split=H*.58;
    g.fillStyle=languages?'#5aa9d6':'#17306f';g.fillRect(0,0,W,split);
    g.fillStyle='#f4f5f6';g.fillRect(0,split,W,H-split);
    g.strokeStyle='#fff';g.lineWidth=11;g.lineJoin='round';
    const iy=H*.19;
    if(languages){
      g.strokeRect(150,iy-135,105,75);g.strokeRect(255,iy-155,105,75);
      for(const cx of [170,342]){g.beginPath();g.arc(cx,iy,43,0,Math.PI*2);g.stroke();g.beginPath();g.moveTo(cx-55,iy+135);g.lineTo(cx-45,iy+70);g.lineTo(cx+45,iy+70);g.lineTo(cx+55,iy+135);g.stroke();}
    }else{
      g.strokeRect(165,iy-70,182,128);g.beginPath();g.moveTo(165,iy+20);g.lineTo(347,iy+20);g.moveTo(256,iy+58);g.lineTo(256,iy+105);g.moveTo(205,iy+108);g.lineTo(307,iy+108);g.stroke();
    }
    g.textAlign='center';g.textBaseline='middle';
    if(languages){
      g.font='900 76px Arial';g.fillStyle='#fff';lines(g,['+','SÚMALE','VALOR'],W/2,H*.34,H*.028,470);
      g.fillStyle='#10295c';lines(g,['A TU','CARRERA'],W/2,H*.424,H*.028,470);
    }else{
      g.font='900 56px Arial';g.fillStyle='#fff';lines(g,['LA','TECNOLOGÍA','QUE MUEVE','AL MUNDO'],W/2,H*.335,H*.025,470);
      g.fillStyle='#78c4ef';lines(g,['ESTÁ EN','NUESTRAS','MANOS'],W/2,H*.435,H*.025,470);
    }
    g.fillStyle='#22345c';g.fillRect(75,H*.607,362,4);g.fillRect(75,H*.775,362,4);
    g.textAlign='left';g.fillStyle='#10203f';g.font=`900 ${languages?60:52}px Arial`;
    lines(g,languages?['CENTRO DE','IDIOMAS']:['ESCUELA','DE','TECNOLOGÍAS','DE LA','INFORMACIÓN'],60,languages?H*.675:H*.637,H*(languages?.03:.027),420);
    senatiLogo(g,116,H*.84,54);
    g.fillStyle='#1778a8';g.font='800 54px Arial';g.fillText(languages?'IDIOMAS_':'ETI_',195,H*.823,270);
    g.fillStyle='#10295c';g.fillText('SENATI',195,H*.852,270);
    g.font='23px Arial';g.fillText(languages?'Centro de Idiomas':'Escuela de Tecnologías de la Información',195,H*.877,280);
    g.textAlign='center';g.font='32px Arial';g.fillStyle='#22345c';g.fillText('www.senati.edu.pe',W/2,H*.955,450);
  });
}
function textMaterial(w,h,list,{bg='#1251a8',fg='#fff',size=.55,weight=800}={}){
  const cw=768,ch=Math.max(64,Math.round(cw*h/w));
  return canvasMaterial(cw,ch,g=>{
    g.fillStyle=bg;g.fillRect(0,0,cw,ch);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
    const row=ch/list.length;g.font=`${weight} ${Math.round(row*size)}px Arial`;
    list.forEach((t,i)=>g.fillText(t,cw/2,row*(i+.53),cw-24));
  });
}
function noticeMaterial(){return canvasMaterial(512,320,(g,w,h)=>{
  g.fillStyle='#eef1f0';g.fillRect(0,0,w,h);g.fillStyle='#1b4a8c';g.fillRect(0,0,w,34);
  for(let i=0;i<10;i++){const x=18+(i%5)*98,y=52+Math.floor(i/5)*132;g.fillStyle='#fff';g.fillRect(x,y,82,112);g.fillStyle=i%3?'#4c83b8':'#c7a55a';g.fillRect(x+7,y+8,68,34);g.fillStyle='#8993a0';for(let k=0;k<6;k++)g.fillRect(x+7,y+52+k*9,50+(k*13)%18,3);}
});}
function etiStandMaterial(w,h,dark){return canvasMaterial(256,Math.round(256*h/w),(g,cw,ch)=>{
  g.fillStyle=dark?'#10131c':'#f5f6f7';g.fillRect(0,0,cw,ch);senatiLogo(g,52,ch*.55,30,dark?'#2b69b8':'#10295c');
  g.textAlign='left';g.textBaseline='middle';g.font='800 40px Arial';g.fillStyle='#3aa0d8';g.fillText('ETI_',94,ch*.55-22);g.fillStyle=dark?'#fff':'#10295c';g.fillText('SENATI',94,ch*.55+20,150);
  g.font='15px Arial';g.fillText('Escuela de Tecnologías',94,ch*.55+54,150);g.fillText('de la Información',94,ch*.55+73,150);
});}
function playMaterial(w,h){return canvasMaterial(256,Math.round(256*h/w),(g,cw,ch)=>{
  ['#241a4e','#5a2a52','#c2551f','#8a3a55','#4b1d6e','#2a1247'].forEach((color,i)=>{g.fillStyle=color;g.fillRect(0,i*ch/6,cw,ch/6+1);});
  g.fillStyle='#fff';g.fillRect(55,12,146,40);g.fillStyle='#10295c';g.textAlign='center';g.textBaseline='middle';g.font='800 24px Arial';g.fillText('SENATI',cw/2,33);
  g.fillStyle='#fff';g.font='900 43px Arial';lines(g,['DALE','PLAY','A TU AVENTURA','DIGITAL'],cw/2,ch*.17,44,236);
  g.fillStyle='#ffd23f';g.font='900 31px Arial';lines(g,['VACACIONES','TECNOLÓGICAS'],cw/2,ch*.67,36,236);
  g.fillStyle='#fff';g.fillRect(cw/2-34,ch*.79,68,68);g.fillStyle='#111';for(let i=0;i<30;i++)g.fillRect(cw/2-28+(i*23)%52,ch*.79+7+(i*17)%52,7,7);
});}

export function buildAtrio({parent,levelHeight,levels,X,Z,floorWallBoxes,put,mat}){
  const root=new THREE.Group();root.name='Hall central SENATI · primer piso según fotos';parent.add(root);
  const H=levelHeight*levels,ground=floorWallBoxes[0];
  // Todas las medidas se dan por extremos, en coordenadas del plano de 56 × 38.
  const block=(x0,x1,y0,y1,z0,z1,m)=>put(root,X(x1-x0),y1-y0,Z(z1-z0),X((x0+x1)/2),(y0+y1)/2,Z((z0+z1)/2),m,false);
  const solidAt=(floor,x0,x1,z0,z1)=>floorWallBoxes[floor].push({x0:X(x0),x1:X(x1),z0:Z(z0),z1:Z(z1)});
  const solid=(x0,x1,y0,y1,z0,z1,m)=>{block(x0,x1,y0,y1,z0,z1,m);solidAt(0,x0,x1,z0,z1);};
  // Panel plano. face: dirección hacia la que mira (-x, +x, -z, +z).
  const turn={'-x':-Math.PI/2,'+x':Math.PI/2,'-z':Math.PI,'+z':0};
  function panel(face,x,y,z,w,h,m,name){
    const k=face[1]==='x'?Z(1):X(1);
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w*k,h),m);mesh.position.set(X(x),y,Z(z));mesh.rotation.y=turn[face];
    if(name)mesh.name=name;root.add(mesh);return mesh;
  }
  const lamp=new THREE.MeshBasicMaterial({color:0xfdfcf0,toneMapped:false});
  const white=mat('#e9eae6',.88),cream=mat('#ece9df',.9),blue=mat('#1750a4',.62),navy=mat('#132e63',.7),red=mat('#a5262a',.55,.2);
  const steel=mat('#8f989e',.42,.5),black=mat('#202429',.55,.25),frame=mat('#dfe3e4',.4,.3),redFrame=mat('#8c3a28',.65),dark=mat('#4a4f55',.8);
  const glass=new THREE.MeshStandardMaterial({color:0xbfd6dc,roughness:.18,metalness:.15,transparent:true,opacity:.5,depthWrite:false});
  const frosted=new THREE.MeshStandardMaterial({color:0xcfdcdd,roughness:.7,emissive:0x303c3e});
  const lit=new THREE.MeshStandardMaterial({color:0xf3efda,roughness:.9,emissive:0x6a6550});
  const brown=concrete('#7d6c5c',[3,7]),beamTone=concrete('#8b7a69',[8,1]),grey=concrete('#7f8b8d',[1,8]),aggregate=concrete('#aa9a83',[5,2]),plainConcrete=concrete('#8e8a82',[1,2]);

  // ───── Pisos: baldosa gris clara; pasarela beige a la derecha ─────
  const floorTile=tiles('#bcb9b1','#8f8c84',[28,18]);
  function carpet(x0,x1,z0,z1,m,y){const p=new THREE.Mesh(new THREE.PlaneGeometry(X(x1-x0),Z(z1-z0)),m);p.rotation.x=-Math.PI/2;p.position.set(X((x0+x1)/2),y,Z((z0+z1)/2));root.add(p);}
  carpet(-21.43,23.8,-15,13.5,floorTile,.081);
  carpet(-7.4,A.x1,5.35,SIDE,tiles('#ae9a80','#877560',[18,5]),.084);

  // ───── Pasillo de entrada (14 m) y los dos desvíos a la mitad ─────
  const ceilingY=levelHeight-.09;
  const wallRun=(x0,x1,z0,z1,m=cream)=>solid(x0,x1,0,ceilingY,z0,z1,m);
  const ZZ=EV52_GROUND.zigzag;
  wallRun(-21.43,ZZ.A.x0,-2.57,-2.45,aggregate);wallRun(ZZ.A.x1,-7.65,-2.57,-2.45,aggregate);   // lado izquierdo, con la entrada del zigzag
  wallRun(-21.43,-16.06,.95,1.07,blue);wallRun(-12.74,-7.65,.95,1.07,cream);                  // lado derecho
  block(-12.74,-7.65,0,1.05,.935,.95,blue);
  // ───── V21 · Desvío izquierdo en ZIGZAG hacia el Laboratorio 110 y el Salón 210 ─────
  // A (-z) → B (-x) → C (-z) → puerta del Lab. 110 al frente → D (-x) → puerta del Salón 210.
  const T=.12;
  const wallBand=(x0,x1,z0,z1,m=cream)=>wallRun(x0,x1,z0,z1,m);
  wallBand(ZZ.A.x0-T,ZZ.A.x0,ZZ.B.z1,-2.45);                         // A, lado oeste
  wallBand(ZZ.A.x1,ZZ.A.x1+T,ZZ.B.z0-T,-2.45);                       // A y B, cierre este
  wallBand(ZZ.C.x0-T,ZZ.A.x0,ZZ.B.z1,ZZ.B.z1+T);                     // B, lado norte
  wallBand(ZZ.C.x1,ZZ.A.x1,ZZ.B.z0-T,ZZ.B.z0);                       // B, lado sur
  wallBand(ZZ.C.x0-T,ZZ.C.x0,ZZ.D.z1,ZZ.B.z1);                       // C, lado oeste
  wallBand(ZZ.C.x1,ZZ.C.x1+T,ZZ.D.z0,ZZ.B.z0);                       // C, lado este
  wallBand(ZZ.D.xEnd-T,ZZ.C.x0,ZZ.D.z1,ZZ.D.z1+T);                   // D, lado norte (cuarto técnico)
  wallBand(ZZ.D.xEnd-T,ZZ.D.xEnd,ZZ.D.z0,ZZ.D.z1+T);                 // D, extremo ciego
  for(const door of EV52_GROUND.doors){
    const lab=door.id==='p1-S110';
    panel('+z',door.x,2.76,door.z+.075,1.15,.42,textMaterial(1.15,.42,[door.sign||door.label.toUpperCase()]),'Rótulo '+door.label);
    // Placas junto a la puerta: AFORO y ETI Laboratorio (según foto).
    panel('+z',door.x-.95,1.9,door.z+.07,.34,.30,textMaterial(.34,.30,['AFORO',String(door.aforo)],{bg:'#142a78',size:.32}),'Aforo '+door.label);
    if(lab)panel('+z',door.x-.95,1.55,door.z+.07,.34,.18,textMaterial(.34,.18,['ETI Lab. 110'],{bg:'#4a6fa8',size:.4}),'Placa ETI Laboratorio 110');
  }
  // Marco de aluminio de la puerta doble del Lab. 110 (como en la foto) sobre el hueco del tabique.
  {const dx=EV52_GROUND.doors[0].x,dz=EV52_GROUND.doors[0].z;
   block(dx-.76,dx+.76,2.38,2.5,dz-.07,dz+.07,frame);
   for(const x of [dx-.76,dx,dx+.76])block(x-.035,x+.035,0,2.5,dz-.07,dz+.07,frame);}
  // Cuarto técnico (foto «aula del fondo»): puerta gris con «PROHIBIDO» y «AFORO 4 personas».
  {const x=-16.2,z=ZZ.D.z1;
   block(x-.5,x+.5,0,2.2,z-.035,z,mat('#8d9195',.55,.2));
   panel('-z',x+.2,1.55,z-.04,.30,.42,textMaterial(.30,.42,['PROHIBIDO','EL INGRESO'],{bg:'#fff',fg:'#b01820',size:.3}),'Cartel prohibido');
   panel('-z',x-.2,1.2,z-.04,.34,.28,textMaterial(.34,.28,['AFORO','4'],{bg:'#142a78',size:.32}),'Aforo cuarto técnico');}
  // Puerta de aluminio con vidrio esmerilado al fondo del tramo D, como en la foto.
  {const x=ZZ.D.xEnd,zc=(ZZ.D.z0+ZZ.D.z1)/2;
   block(x+.005,x+.05,0,2.15,zc-.45,zc+.45,frame);block(x+.045,x+.06,.1,2.08,zc-.38,zc+.38,frosted);}
  // Señal de camilla y salida junto al arranque del zigzag (fotos 3 y 1).
  panel('-x',ZZ.A.x1-.01,1.9,-3.6,.5,.7,textMaterial(.5,.7,['+','CAMILLA'],{bg:'#17824a',size:.3}),'Señal de camilla');
  panel('+z',-15.0,2.76,ZZ.D.z0+.075,.95,.28,textMaterial(.95,.28,['► SALIDA'],{bg:'#e9f5ec',fg:'#15743f'}),'Letrero SALIDA');
  panel('+z',ZZ.A.x1-.9,1.72,ZZ.B.z0+.01,1.1,.8,noticeMaterial(),'Panel de avisos (zigzag)');
  // Tuberías rojas contra incendios que acompañan el recorrido.
  block(ZZ.A.x0+.1,ZZ.A.x0+.19,3.0,3.09,ZZ.B.z1,-2.45,red);
  block(ZZ.C.x0,ZZ.A.x0,3.0,3.09,ZZ.B.z1-.19,ZZ.B.z1-.1,red);
  block(ZZ.C.x0+.1,ZZ.C.x0+.19,3.0,3.09,ZZ.D.z1,ZZ.B.z1,red);
  block(ZZ.D.xEnd,ZZ.C.x0,3.0,3.09,ZZ.D.z1-.19,ZZ.D.z1-.1,red);
  // Desvío derecho, recto hasta el fondo.
  for(const [a,b] of [[.95,4.4],[5.6,9.8],[11,13.5]])wallRun(-16.06,-15.94,a,b);
  for(const [a,b] of [[1.07,6.4],[7.8,13.5]])wallRun(-12.86,-12.74,a,b);
  wallRun(-16.06,-12.74,13.5,13.62);
  panel('-z',-14.4,1.75,13.485,1.5,1,noticeMaterial());
  for(const a of [4.4,9.8,6.4]){
    const x=a===6.4?-12.8:-16,width=a===6.4?1.4:1.2;
    block(x-.09,x+.09,2.5,ceilingY,a,a+width,cream);
    for(const z of [a,a+width])block(x-.1,x+.1,0,2.5,z-.045,z+.045,blue);
  }
  panel('-x',-12.875,2.85,7.1,1.35,.5,textMaterial(1.35,.5,['ESCALERAS'],{bg:'#187347'}),'Puerta de las escaleras');
  // Hoja de la puerta de escaleras, abierta contra la pared.
  block(-12.97,-12.89,.02,2.42,7.84,9.1,mat('#b9c4c9',.5,.3));
  // Caja de escaleras.
  wallRun(-12.86,-7.65,7.8,7.92);wallRun(-7.65,-7.4,4.6,7.92,brown);
  for(const st of EV52_GROUND.stairs){
    for(const x of [st.xMin-.08,st.xMax+.08])solid(x-.05,x+.05,0,1.1,st.zTop,st.zBottom,mat('#d5d9da',.8));
  }
  // Servicios higiénicos de hombres y de mujeres.
  const ceramic=mat('#f6f7f4',.3),bathTile=tiles('#bcd3d6','#8fadb3',[4,4]);
  for(const r of EV52_GROUND.bathrooms){
    const men=r.id==='WC1',mid=(r.z0+r.z1)/2;
    carpet(r.x0,r.x1,r.z0,r.z1,bathTile,.086);
    wallRun(r.x0-.12,r.x0,r.z0,r.z1);wallRun(r.x0,-16.06,r.z0-.06,r.z0+.06);wallRun(r.x0,-16.06,r.z1-.06,r.z1+.06);
    for(const z of [r.z0+.65,r.z1-.65]){solid(r.x0+.2,r.x0+.85,.1,.52,z-.24,z+.24,ceramic);block(r.x0+.05,r.x0+.24,.4,.95,z-.26,z+.26,ceramic);}
    solid(r.x0,r.x0+1.6,0,2,mid-.05,mid+.05,mat('#cdd7da',.7));
    for(const x of [-18.2,-17.1]){solid(x-.3,x+.3,.78,.92,r.z0+.06,r.z0+.5,ceramic);panel('+z',x,1.65,r.z0+.075,.62,.7,mat('#9fc0cc',.12,.7));}
    const doorZ=men?5:10.4;
    panel('+x',-15.925,2.76,doorZ,1.3,.42,textMaterial(1.3,.42,[men?'♂  HOMBRES':'♀  MUJERES'],{bg:men?'#1251a8':'#9b2c63'}),'SS. HH. '+(men?'Hombres':'Mujeres'));
    panel('+x',-15.925,1.6,doorZ-.92,.34,.5,textMaterial(.34,.5,['SS.','HH.'],{bg:'#fff',fg:'#10295c'}));
  }
  // Cartel colgante en el cruce.
  for(const [x,z,text] of [[-9.25,-1.7,'◄ LAB. 110 · SALÓN 210'],[-14.4,.2,'ESCALERAS · SS. HH. ►']]){
    panel('-x',x,2.98,z,1.75,.34,textMaterial(1.75,.34,[text]),text);
  }
  // Viga azul "SENATI" que se ve desde la puerta.
  block(-20.55,-20.3,2.78,ceilingY,-2.45,.95,blue);
  panel('-x',-20.57,3.22,-.75,2.6,.72,textMaterial(2.6,.72,['SENATI'],{size:.9,weight:900}),'Letrero interior SENATI');
  // Mobiliario del pasillo.
  solid(-19.4,-18.55,0,1.02,-2.45,-2.08,blue);block(-19.42,-18.53,.5,.56,-2.1,-2.05,navy);
  for(const x of [-17.5,-11.4]){block(x-.52,x+.52,.02,2.42,-2.45,-2.40,frame);block(x-.45,x+.45,.1,2.34,-2.40,-2.385,mat('#b7c3c5',.6));block(x+.26,x+.34,1.1,1.16,-2.385,-2.34,steel);}
  block(-16.72,-16.52,.55,1.18,-2.45,-2.28,red);
  solid(-17.05,-16.55,0,ceilingY,.62,.95,aggregate);
  panel('-z',-18.15,1.72,.935,1.35,1.15,noticeMaterial());
  panel('-z',-20,1.65,.935,.72,1,textMaterial(.72,1,['AVISOS','SEGURIDAD','Y SALUD'],{bg:'#fff',fg:'#10295c',size:.36}));
  panel('-z',-10.1,1.72,.92,1.7,1.1,noticeMaterial());
  for(const z of [-2.2,.65]){block(-21.2,-7.6,3.36,3.45,z,z+.09,red);for(let x=-20;x<-8;x+=2.4)block(x,x+.07,3.36,ceilingY,z-.02,z+.11,red);}
  block(-21,-7.7,3.5,3.56,.2,.32,steel);
  for(const x of [-19,-16.9,-14.4,-11.8,-9.4])block(x-.12,x+.12,3.59,3.63,-1.35,-.15,lamp);
  for(const z of [3,10])block(-15,-13.8,3.59,3.63,z-.1,z+.1,lamp);
  for(const [x,z] of [[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])block(x-.3,x+.3,3.59,3.63,z-.1,z+.1,lamp);

  // ───── ATRÁS (foto 3): concreto oscuro y columna gris a toda altura ─────
  const back0=A.x0-.25;
  block(back0,A.x0,0,H-.05,A.z0,-2.45,brown);
  block(back0,A.x0,0,H-.05,.95,A.z1,brown);
  block(back0,A.x0,3.12,H-.05,-2.45,.95,brown);
  solidAt(0,back0,A.x0,A.z0,-2.45);solidAt(0,back0,A.x0,.95,A.z1);
  solid(back0,A.x0,0,ceilingY,A.z1,4.6,brown);
  solid(back0,A.x0,0,ceilingY,7.92,SIDE,brown);
  solid(back0,A.x0,0,ceilingY,-SIDE,A.z0,brown);
  solid(A.x0,-6.55,0,H-.7,1.35,3.85,grey);
  for(const y of [6.4,19.4]){panel('+x',-6.53,y,2.6,.62,.46,textMaterial(.62,.46,['▤▤▤','▤▤▤'],{bg:'#e4e7e6',fg:'#69747a'}),'Rejilla de ventilación');}
  panel('+x',A.x0+.02,3.36,-.75,1.25,.36,textMaterial(1.25,.36,['SALIDA  ►'],{bg:'#e9f5ec',fg:'#15743f'}),'Letrero SALIDA');
  // Roll-ups delante de la columna.
  const stand=(x,z,w,h,m,name)=>{solid(x-.06,x,.12,h+.12,z-w/2,z+w/2,black);panel('+x',x+.006,h/2+.12,z,w,h,m,name);solidAt(0,x-.25,x+.06,z-w/2,z+w/2);block(x-.28,x+.14,.08,.13,z-w/2,z+w/2,steel);};
  stand(-6.15,4.35,.86,2.15,etiStandMaterial(.86,2.15,false),'Roll-up ETI SENATI');
  stand(-6.15,3.18,.9,2.2,playMaterial(.9,2.2),'Roll-up Dale play 1');
  stand(-6.15,2.16,.9,2.2,playMaterial(.9,2.2),'Roll-up Dale play 2');
  panel('+x',A.x0+.02,1.72,5.75,1.3,1.05,noticeMaterial());
  block(A.x0,A.x0+.015,1.1,2.35,1.02,1.34,lamp);
  panel('+x',A.x0+.02,2.65,1.16,.3,.34,textMaterial(.3,.34,['S'],{bg:'#17824a',size:.75}));

  // ───── FRENTE (fotos 5 y 7): torre, ventanas cuadradas y dos gigantografías ─────
  const face=A.x1,deep=A.x1+.28,door0=-.45,door1=.85;
  block(face,deep,0,H-.05,A.z0,door0,brown);block(face,deep,0,H-.05,door1,A.z1,brown);block(face,deep,2.55,H-.05,door0,door1,brown);
  solidAt(0,face,deep,A.z0,door0);solidAt(0,face,deep,door1,A.z1);
  for(const z of [door0,door1])block(face-.035,face+.1,0,2.55,z-.05,z+.05,frame);
  for(const y of [4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6]){
    block(face-.07,face,y-.62,y+.62,-.31,.71,frame);block(face-.085,face-.07,y-.52,y+.52,-.21,.61,lit);
    block(face-.095,face-.085,y-.52,y-.46,-.21,.61,steel);block(face-.1,face-.09,y+.2,y+.46,.2,.52,lamp);
    block(face-.05,face,y+.9,y+1.04,-.36,.76,frame);
  }
  panel('-x',face-.09,11.25,-2.4,2.65,13.6,bannerMaterial('idiomas',2.65,13.6),'Cartel Centro de Idiomas');
  panel('-x',face-.09,10.85,2.8,2.65,13.4,bannerMaterial('eti',2.65,13.4),'Cartel Escuela de Tecnologías de la Información');
  block(face-.26,face-.12,3.25,3.38,-SIDE+.2,SIDE-.2,red);
  for(let z=-9;z<10;z+=1.65)block(face-.2,face,3.2,3.43,z,z+.08,red);
  // Equipamiento al pie del muro.
  const coke=textMaterial(.9,1.75,['Coca-Cola','▮ ▮ ▮','▮ ▮ ▮'],{bg:'#c5141c',size:.27});
  solid(face-.68,face-.02,0,2.05,-3.55,-2.55,mat('#b8161d',.5));panel('-x',face-.69,1.08,-3.05,.88,1.82,coke,'Máquina Coca-Cola');
  solid(face-.68,face-.02,0,2.05,-2.45,-1.4,black);panel('-x',face-.69,1.12,-1.93,.92,1.7,textMaterial(.92,1.7,['● ■ ● ■','■ ● ■ ●','● ■ ● ■','■ ● ■ ●','▁▁▁▁'],{bg:'#17191d',fg:'#e0b04c',size:.45}),'Máquina de snacks');
  panel('-x',face-.015,1.7,-4.05,.85,1.05,noticeMaterial());
  ['#eef0ee','#177a42','#1759b0','#1c1f24'].forEach((color,i)=>{const z=1.14+i*.37;solid(face-.52,face-.14,.08,.88,z,z+.31,mat(color,.65));block(face-.54,face-.13,.88,.95,z-.01,z+.32,dark);panel('-x',face-.528,.52,z+.155,.19,.2,textMaterial(.19,.2,['♻'],{bg:color,fg:i?'#fff':'#26603c',size:.9}));});
  panel('-x',face-.02,1.2,1.87,1.55,.24,textMaterial(1.55,.24,['PUNTO ECOLÓGICO'],{bg:'#132e63'}));
  solid(face-.55,face-.1,0,1.45,2.68,3.14,mat('#16806d',.6));panel('-x',face-.56,1.16,2.91,.4,.45,textMaterial(.4,.45,['♻'],{bg:'#5aa646',size:.8}));
  solid(face-.35,face-.24,.08,2.05,3.22,3.86,black);panel('-x',face-.36,1.06,3.54,.64,1.96,etiStandMaterial(.64,1.96,true),'Roll-up negro ETI');
  panel('-x',face-.02,1.68,4.22,.68,1.55,noticeMaterial());

  // ───── Oficinas y mamparas de planta baja, a ambos lados ─────
  function offices(s){ // s=+1 derecha, -1 izquierda
    const zWall=s*SIDE,toward=s>0?'-z':'+z';
    solid(A.x0,A.x1,0,ceilingY,Math.min(zWall,zWall+s*.14),Math.max(zWall,zWall+s*.14),cream);
    const zf=zWall-s*.025,band=(x0,x1,y0,y1,m,t=.05)=>block(x0,x1,y0,y1,Math.min(zf,zf-s*t),Math.max(zf,zf-s*t),m);
    for(let x=A.x0+.15,i=0;x<A.x1-1.5;x+=1.55,i++){
      if(i%5===3){band(x+.12,x+1.43,0,2.38,lit,.02);}
      else{band(x+.06,x+1.49,.08,.98,mat('#dfe3dd',.85),.02);band(x+.06,x+1.49,1.05,2.34,glass,.025);band(x+.75,x+.79,1.02,2.36,frame,.05);}
      band(x-.045,x+.045,0,2.45,blue,.07);band(x,x+1.55,1.0,1.06,frame,.055);
    }
    band(A.x0,A.x1,2.42,2.72,blue,.11);band(A.x0,A.x1,2.72,ceilingY,white,.03);
    for(const x of [-5.2,1.1,7.4])panel(toward,x,1.72,zWall-s*.12,1.05,.72,noticeMaterial());
    for(const x of [-2.6,4.9]){ // bancas negras de cuatro asientos
      const z=s*(SIDE-.58);
      for(let k=0;k<4;k++){const bx=x+k*.55;block(bx,bx+.49,.43,.50,z-.24,z+.24,black);block(bx,bx+.49,.54,.98,z+s*.22-.035,z+s*.22+.035,black);}
      for(const bx of [x+.1,x+2.06])block(bx,bx+.07,.08,.43,z-.2,z+.2,steel);
      block(x,x+2.14,.34,.4,z-.04,z+.04,steel);solidAt(0,x,x+2.14,z-.28,z+.28);
    }
    for(const x of [-3.5,8.1]){const z=s*(SIDE-.4);solid(x-.17,x+.17,0,.9,z-.17,z+.17,mat('#5d3f2c',.7));block(x-.15,x+.15,.92,1.34,z-.15,z+.15,new THREE.MeshStandardMaterial({color:0x6cc0e8,transparent:true,opacity:.7}));}
    for(const x of [-6.9,2.9]){block(x,x+.2,.85,1.45,Math.min(zf,zf-s*.2),Math.max(zf,zf-s*.2),red);}
    panel(toward,0,2.92,zWall-s*.16,.95,.28,textMaterial(.95,.28,['◄ SALIDA'],{bg:'#e9f5ec',fg:'#15743f'}));
  }
  offices(1);offices(-1);
  // Cierres laterales junto a la torre del frente.
  for(const [a,b] of [[A.z1,SIDE],[-SIDE,A.z0]])solid(face,deep,0,ceilingY,a,b,brown);

  // Banca-muro azul donde se sientan los alumnos y pasarela de la derecha.
  solid(-5.6,8.2,0,.43,4.82,5.34,navy);block(-5.62,8.22,.43,.5,4.76,5.4,mat('#1c2d52',.65));block(-5.6,8.2,.1,.19,4.74,4.82,blue);
  // Cordón de fila y exhibidor de folletos junto a la columna.
  for(const [x,z] of [[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]]){solid(x-.06,x+.06,0,1.02,z-.06,z+.06,black);}
  block(-5.9,-4.6,.91,.96,6.485,6.515,black);block(-4.615,-4.585,.91,.96,6.5,7.7,black);
  solid(-6.75,-6.45,.1,1.7,6.3,6.9,steel);for(let i=0;i<4;i++)block(-6.45,-6.43,.35+i*.34,.62+i*.34,6.35,6.85,blue);

  // ───── Galerías de altura ─────
  const x0=A.x0,x1=A.x1,mid=(x0+x1)/2;
  const span=(s,y0,y1,m,inner=0,outer=.12,a=x0,b=x1)=>{
    const z=s*A.z1,p=z-s*inner,q=z+s*outer;block(a,b,y0,y1,Math.min(p,q),Math.max(p,q),m);
  };
  const pillars=[x0+.2,mid,x1-.2];
  function windows(s,y0,y1,count,frameMat,paneMat){
    span(s,y0,y1,paneMat,.02,.03);
    const width=(x1-x0)/count;
    for(let i=0;i<=count;i++){const x=Math.min(x1-.08,x0+i*width);span(s,y0,y1,frameMat,.09,0,x,x+.08);}
    for(const y of [y0,y1-.07])span(s,y,y+.07,frameMat,.1,0);
  }
  function rail(s,y){
    span(s,y+.98,y+1.05,steel,.07,0);span(s,y+.55,y+.59,steel,.06,-.01);
    for(let x=x0+.1;x<x1;x+=1.15)span(s,y,y+1,steel,.06,-.01,x,x+.045);
  }
  // Derecha (foto 1).
  span(1,3.12,3.92,white,.1);span(1,2.94,3.05,red,.3,-.18);
  for(let x=x0+.9;x<x1;x+=2.5){span(1,2.98,3.2,red,.3,0,x,x+.07);const l=new THREE.Mesh(new THREE.SphereGeometry(.15,12,8),lamp);l.position.set(X(x+.7),3.5,Z(A.z1-.2));root.add(l);}
  windows(1,3.95,4.28,14,frame,frosted);
  span(1,4.3,5.12,blue,.34);rail(1,5.12);
  span(1,6.5,6.57,red,.05,0);
  for(let x=x0+1.2;x<x1;x+=2.8){const dome=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),mat('#f3f4f2',.4));dome.position.set(X(x),6.75,Z(A.z1-.1));root.add(dome);}
  span(1,6.9,7.62,blue,.16);span(1,7.62,8.02,white,.12);
  windows(1,8.05,9.25,12,frame,frosted);
  span(1,9.3,10.05,beamTone,.2);span(1,10.7,11.55,beamTone,.28);
  windows(1,12.15,13.55,16,redFrame,glass);
  for(let x=x0+.8;x<x1;x+=2.35)span(1,12.55,13.15,white,.04,-.01,x,x+.48);
  span(1,13.6,14.4,beamTone,.22);span(1,14.9,15.75,beamTone,.34);rail(1,15.75);
  span(1,18.55,19.5,beamTone,.26);rail(1,19.5);span(1,22,22.65,beamTone,.2);
  for(let x=x0+2;x<x1;x+=3.6)span(1,18.3,18.38,lamp,0,.2,x,x+1.3);
  // Izquierda (foto 4): viga blanca, volumen blanco con 6 grupos de ventanas.
  span(-1,3.15,3.98,white,.14);
  for(const x of [mid-2.5,mid+2.5]){span(-1,3.4,3.68,lamp,.2,-.13,x,x+.34);}
  span(-1,3.98,4.62,blue,.3);span(-1,4.62,6.82,white,.2);span(-1,6.82,6.96,dark,.34);
  for(let i=0;i<6;i++){
    const width=(x1-x0)/6,a=x0+i*width+.26,b=a+width-.52;
    span(-1,5.1,6.28,frosted,.225,-.2,a,b);
    for(const x of [a,(a+b)/2,b])span(-1,5.06,6.32,frame,.25,-.2,x-.035,x+.035);
  }
  for(const y of [8.2,12.0,15.8,19.55]){
    span(-1,y-.85,y+.12,beamTone,.22);span(-1,y+.75,y+.98,beamTone,.12);
    if(y===12.0||y===19.55)rail(-1,y+.12);else windows(-1,y+1.55,y+2.55,12,frame,frosted);
  }
  span(-1,22.1,22.7,beamTone,.2);
  for(const s of [-1,1])for(const x of pillars)span(s,7.95,H-.1,beamTone,.42,-.02,x-.19,x+.19);
  for(const x of pillars)span(1,5.12,7.95,blue,.14,0,x-.17,x+.17);

  // Volumen vidriado en voladizo, base azul (fondo izquierdo).
  block(x0,-3.1,2.62,3.14,A.z0-1.7,A.z0+.75,blue);
  block(x0,-3.12,3.14,4.92,A.z0+.68,A.z0+.72,glass);block(-3.14,-3.12,3.14,4.92,A.z0-.2,A.z0+.72,glass);
  for(let x=x0+.1;x<=-3.1;x+=.7)block(x,x+.05,3.14,4.92,A.z0+.70,A.z0+.76,frame);
  for(const y of [3.14,4.1,4.9])block(x0,-3.09,y,y+.06,A.z0+.70,A.z0+.76,frame);
  block(x0,-3.05,4.96,5.08,A.z0-.2,A.z0+.82,white);

  // Zona techada de la izquierda: columnas, casetones y tubos fluorescentes.
  for(const x of [-.9,6.1]){
    solid(x-.16,x+.16,0,ceilingY,A.z0-.2,A.z0+.14,blue);
    if(x>0)solid(x-.58,x-.16,0,ceilingY,A.z0-.2,A.z0+.14,plainConcrete);
  }
  for(const s of [-1,1]){
    for(let x=x0+1.4;x<x1;x+=2.3)block(x,x+.16,3.42,ceilingY,Math.min(s*4.75,s*SIDE),Math.max(s*4.75,s*SIDE),plainConcrete);
    for(const z of [6.4,8.3])block(x0,x1,3.5,ceilingY,s*z-.08,s*z+.08,plainConcrete);
    for(let x=x0+2.2;x<x1-1;x+=4.6)for(const z of [5.7,9.1])block(x,x+1.35,3.37,3.42,s*z-.07,s*z+.07,lamp);
  }

  // Lucernario sobre el hall.
  const sky=new THREE.MeshBasicMaterial({color:0xe9f3f4,side:THREE.DoubleSide,toneMapped:false});
  block(x0,x1,H-.12,H-.09,-2.15,2.15,sky);
  for(let x=x0;x<=x1;x+=2.325)block(x-.045,x+.045,H-.2,H-.12,-2.15,2.15,blue);
  for(const z of [-2.15,0,2.15])block(x0,x1,H-.2,H-.12,z-.05,z+.05,steel);
  for(const s of [-1,1]){
    block(x0,x1,H-.35,H-.08,Math.min(s*2.2,s*4.6),Math.max(s*2.2,s*4.6),beamTone);
    for(let x=x0+1;x<x1;x+=2.1)block(x,x+.18,H-.58,H-.35,Math.min(s*2.2,s*4.6),Math.max(s*2.2,s*4.6),beamTone);
  }

  // Barandas y muros del hueco: ningún jugador de los pisos altos cae al vacío.
  for(let f=1;f<levels;f++){
    for(const z of [A.z0,A.z1])solidAt(f,back0,deep,z-.14,z+.14);
    solidAt(f,back0,A.x0,A.z0,A.z1);solidAt(f,A.x1,deep,A.z0,A.z1);
  }
  // BEGIN HALL PHOTO UPDATE — only this atrium, no changes to the surrounding geometry.
  // The original entry, stairways, offices, seats and rear plaza remain untouched.
  root.userData.visualRevision='ATRIO-R3';
  const hallMaterials=new Map();
  // Only material parameters, no object movement or structural additions.
  const hallBrown=concrete('#796253',[4,8]),hallBeam=concrete('#6b5d50',[8,2]),hallGrey=concrete('#8d999a',[2,9]);
  hallBrown.roughness=.91;hallBeam.roughness=.88;hallGrey.roughness=.86;
  for(const m of [hallBrown,hallBeam,hallGrey]){m.bumpMap=m.map;m.bumpScale=.025;m.userData.senatiAuthored=true;}
  const hallBlue=mat('#0B3B8C',.46),hallWhite=mat('#d5d1c9',.75),hallCeiling=concrete('#79746c',[6,2]);hallCeiling.bumpMap=hallCeiling.map;hallCeiling.bumpScale=.018;
  const hallGlass=new THREE.MeshPhysicalMaterial({color:'#b8c7c8',roughness:.16,metalness:.04,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide,clearcoat:.45,ior:1.5,envMapIntensity:1.15});
  const polished=canvasMaterial(512,512,(g,w,h)=>{
   g.fillStyle='#b9b2a6';g.fillRect(0,0,w,h);
   let seed=923;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   for(let i=0;i<220;i++){const x=random()*w,y=random()*h;g.strokeStyle=i%3?'#827b7045':'#f5efe366';g.lineWidth=.7+random()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*10-5,y+40+random()*120);g.stroke();}
   noise(g,w,h,3500,['#b1a99d35','#eae5da32','#71695b18'],2);
   g.strokeStyle='#827a70';g.lineWidth=2.2;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke();g.strokeStyle='#e0d9cb';g.lineWidth=1;g.strokeRect(2,2,w-4,h-4);
  },{lit:false,repeat:[(A.x1-A.x0)/1.2,(A.z1-A.z0)/1.2]});
  polished.roughness=.42;polished.metalness=.02;polished.envMapIntensity=.95;polished.bumpMap=polished.map;polished.bumpScale=.012;
  polished.userData.senatiAuthored=true;
  const floorPhoto=new THREE.Mesh(new THREE.PlaneGeometry(X(A.x1-A.x0),Z(A.z1-A.z0)),polished);
  floorPhoto.name='Atrio · porcelanato pulido de referencia';floorPhoto.rotation.x=-Math.PI/2;floorPhoto.position.set(X((A.x0+A.x1)/2),.093,0);floorPhoto.receiveShadow=true;root.add(floorPhoto);
  // Apply the photographed warm concrete and blue-grey shaft only to the existing high hall.
  for(const o of root.children){
   if(!o.isMesh||o===floorPhoto)continue;
   const p=o.position,g=o.geometry.parameters||{},x=p.x/X(1),z=p.z/Z(1);
   if(x<A.x0-.4||x>A.x1+.4||Math.abs(z)>SIDE+.25)continue;
   if(o.material===brown&&p.y>3.15)o.material=hallBrown;
   else if(o.material===beamTone&&p.y>7.5)o.material=hallBeam;
   else if(o.material===grey&&p.y>3)o.material=hallGrey;
   else if(o.material===blue&&p.y>3.8)o.material=hallBlue;
   else if(o.material===white&&p.y>3.8)o.material=hallWhite;
   else if(o.material===glass&&p.y>3.1)o.material=hallGlass;
   else if(o.material===plainConcrete&&p.y>3.35&&p.y<levelHeight)o.material=hallCeiling;
   if([hallBrown,hallBeam,hallGrey,hallCeiling,hallBlue,hallWhite].includes(o.material)){o.receiveShadow=true;o.castShadow=o.material!==hallWhite;}
  }
  // Local lights only; place them in the atrium void, not inside the walls.
  // Four bounded lights provide warm bounce on both ends, even in the Low profile.
  for(const [x,y,z,intensity,range] of [[A.x0+3,H-4,0,220,22],[A.x1-3,H-4,0,190,22],[A.x0+2.7,3.15,0,55,9],[A.x1-2.7,3.15,0,55,9]]){
   const l=new THREE.PointLight(0xffead3,intensity,range,2);l.position.set(X(x),y,Z(z));l.castShadow=false;root.add(l);
  }
  // Subtle baked occlusion along the floor/wall junctions of the open hall.
  const contact=canvasMaterial(64,64,(g,w,h)=>{const grad=g.createLinearGradient(0,0,0,h);if(!grad)return;grad.addColorStop(0,'#30251f40');grad.addColorStop(1,'#30251f00');g.fillStyle=grad;g.fillRect(0,0,w,h);});
  contact.transparent=true;contact.depthWrite=false;contact.side=THREE.DoubleSide;
  for(const side of [-1,1]){
   const strip=new THREE.Mesh(new THREE.PlaneGeometry(X(A.x1-A.x0),Z(.8)),contact);strip.rotation.x=-Math.PI/2;strip.rotation.z=side===1?0:Math.PI;strip.position.set(X((A.x0+A.x1)/2),.096,Z(side*(A.z1-.40)));root.add(strip);
  }
  // Darker skylight frame and warm translucent panes match the photographic ceiling.
  for(const o of root.children){if(o.isMesh&&o.material===sky){o.material=new THREE.MeshBasicMaterial({color:0xf4e9d8,side:THREE.DoubleSide,toneMapped:false});}}
  const actions=[];
  function register(mesh,kind,title,body,extra={}){
   mesh.userData.hallAction={kind,title,body,...extra};actions.push(mesh);return mesh;
  }
  function machineTexture(isDrink){
   return canvasMaterial(512,1024,(g,w,h)=>{
    g.fillStyle=isDrink?'#ae2026':'#15191d';g.fillRect(0,0,w,h);g.fillStyle='#edf2f5';g.fillRect(24,24,464,118);
    g.fillStyle=isDrink?'#b21f26':'#1a2838';g.textAlign='center';g.font='900 52px Arial';g.fillText(isDrink?'BEBIDAS':'SNACKS',256,100);
    g.fillStyle='#111c25';g.fillRect(32,158,350,620);
    const colors=['#da3838','#3e92cf','#f2bb45','#6aae55','#e4e2d1','#a65aaa'];
    for(let row=0;row<4;row++){for(let col=0;col<3;col++){const x=46+col*110,y=180+row*148;g.fillStyle=colors[(row*3+col)%6];g.fillRect(x,y,76,98);g.fillStyle='#ffffffbd';g.fillRect(x+10,y+32,56,24);g.fillStyle='#111a22';g.font='bold 18px Arial';g.fillText(String(row*3+col+1),x+38,y+88);}g.fillStyle='#89949a';g.fillRect(37,292+row*148,337,6);}
    g.fillStyle='#8496a22b';g.fillRect(32,158,350,620);g.fillStyle='#242c32';g.fillRect(395,198,91,230);g.fillStyle='#63d7a6';g.fillRect(407,215,67,48);
    g.fillStyle='#f0f3f4';for(let i=0;i<9;i++)g.fillRect(408+i%3*23,290+Math.floor(i/3)*24,16,16);
    g.fillStyle='#090e12';g.fillRect(88,831,335,115);g.fillStyle='#8a9499';g.fillRect(96,831,318,13);g.fillStyle='#eef2f3';g.font='bold 26px Arial';g.fillText('RECOGE AQUÍ',256,991);
   });
  }
  for(const o of root.children.slice()){
   if(!o.isMesh)continue;
   if(o.name==='Máquina Coca-Cola'||o.name==='Máquina de snacks'){
    const drink=o.name==='Máquina Coca-Cola';const front=machineTexture(drink);o.material=new THREE.MeshStandardMaterial({map:front.map,emissiveMap:front.map,emissive:0xffffff,emissiveIntensity:.65,roughness:.34,metalness:.10,side:THREE.DoubleSide});o.name=drink?'Máquina Coca-Cola':'Máquina de snacks';
    const token=new THREE.Mesh(drink?new THREE.CylinderGeometry(.055,.055,.18,10):new THREE.BoxGeometry(.12,.16,.045),mat(drink?'#247bbc':'#e3ad34',.53));token.visible=false;token.position.copy(o.position);token.position.x-=.12;token.position.y=.40;root.add(token);
    let generation=0;
    register(o,'vending',drink?'Comprar bebida':'Comprar snack','Elige un producto con créditos virtuales.',{machine:drink?'drink':'snack',use:()=>{const seq=++generation;token.visible=true;const start=performance.now();function frame(now){if(seq!==generation)return;const f=Math.min(1,(now-start)/420);token.position.y=.68-.35*f;token.rotation.z=f*.85;if(f<1)requestAnimationFrame(frame);else setTimeout(()=>{if(seq===generation)token.visible=false;},1200);}requestAnimationFrame(frame);}});
   }else if(o.name==='Roll-up ETI SENATI')register(o,'brochure','Tomar folleto ETI','Recoge o devuelve un folleto de orientación académica.');
   else if(o.name==='Roll-up Dale play 1'||o.name==='Roll-up Dale play 2')register(o,'activity','Reto tecnológico','Completa una pregunta sobre redes o programación.',{activity:o.name.endsWith('1')?'network':'code'});
  }
  // A compact pair of promotional standees, in the existing display area only.
  const promoMat=canvasMaterial(256,512,(g,w,h)=>{
   g.clearRect(0,0,w,h);g.fillStyle='#285c39';g.fillRect(83,40,90,78);g.fillStyle='#548e49';g.fillRect(44,115,168,168);g.fillRect(18,131,42,167);g.fillRect(196,131,42,167);g.fillStyle='#273b3c';g.fillRect(73,280,46,165);g.fillRect(137,280,46,165);g.fillStyle='#b12329';g.fillRect(26,460,204,38);
  });promoMat.transparent=true;promoMat.alphaTest=.4;promoMat.depthWrite=true;
  for(const z of [.85,1.46]){const prop=panel('+x',-6.10,1.03,z,.58,2.06,promoMat,'Figura promocional del atrio');register(prop,'activity','Reto de orientación','Pon a prueba lo que sabes del campus.',{activity:'orientation'});}
  const leaflet=panel('+x',-6.41,1.35,6.6,.31,.40,etiStandMaterial(.31,.40,false),'Folleto ETI manipulable');
  register(leaflet,'brochure','Recoger folleto del exhibidor','Puedes recogerlo y devolverlo.',{use:held=>{leaflet.visible=!held;}});
  root.userData.hallActions=actions;
  // END HALL PHOTO UPDATE
  return root;
}

/** V17: plaza EXTERIOR posterior, en +X. Se construye con las superficies y
 * colisiones del campus para que escaleras, rampas y cotas sean coherentes. */
export function buildRearAtrio(rear,site){
  const {sx,sz,root,M,surface,box,rail,stairs,ramp,tree,planter,bench,collisions}=site;
  const X=v=>v/sx,Z=v=>v/sz; // los helpers del campus reciben coordenadas nominales
  const edge=rear.frontX+3.6*sx, x0=rear.baseX, z0=rear.z0-1.0*sz,z1=rear.z1+1.0*sz;
  const deck=(name,a,b,c,d,y=0,kind='brick')=>surface(name,X((a+b)/2),Z((c+d)/2),X(b-a),Z(d-c),y,kind);
  deck('Atrio posterior elevado V20',x0,edge,z0,z1);
  const center=3.4*sz, stairW=3.6*sz, run=3.6;
  // Rotación +90°: el lado bajo de la escalera mira hacia el estacionamiento (+X).
  stairs('Escalera posterior hacia estacionamiento',X(edge+run/2),Z(center),stairW,run,-1.15,0,Math.PI/2);
  // Las dos rampas en retorno tienen desembarcos, sin pavimento plano por encima.
  const rw=1.85, gap=.38, uX=edge+rw/2+.18, lX=uX+rw+gap;
  const rHigh=Math.min(z1-2.1,20*sz), rLow=rHigh-8.0, rc=(rHigh+rLow)/2;
  ramp('Rampa posterior superior',X(uX),Z(rc),rw,rHigh-rLow,-.575,0,Math.PI);
  ramp('Rampa posterior inferior',X(lX),Z(rc),rw,rHigh-rLow,-1.15,-.575,0);
  deck('Descanso intermedio de rampas',uX-rw/2-.06,lX+rw/2+.06,rLow-1.85,rLow,-.575);
  deck('Descanso superior de rampa',edge,uX+rw/2+.06,rHigh,rHigh+1.85);
  deck('Descanso inferior hacia estacionamiento',lX-rw/2-.08,lX+rw/2+.08,rHigh,rHigh+1.85,-1.15);
  // Muros azules bajos y barandas; dejamos libres los dos accesos al exterior.
  const intervals=[[z0,center-stairW/2-.12],[center+stairW/2+.12,rHigh-.08],[rHigh+1.93,z1]];
  for(const [a,b] of intervals){if(b-a<.25)continue;
    box(root,.24,.62,b-a,edge-.12,.31,(a+b)/2,M.blue,true);
    box(root,.28,.06,b-a,edge-.12,.65,(a+b)/2,M.white);
    rail(root,[edge-.12,.68,a],[edge-.12,.68,b]);
    box(root,.04,.045,b-a,edge-.12,1.18,(a+b)/2,M.steel);
  }
  // Dos áreas verdes rectangulares en la terraza superior (+X), sin ocupar el paso de la escalera.
  function lawn(name,zA,zB){
    const a=rear.frontX+.20,b=edge-1.20*sx,c=zA*rear.leftBlockZ/9.5,d=zB*rear.leftBlockZ/9.5;
    const border=.12;
    deck(name,a+border,b-border,c+border,d-border,.025,'grass');
    for(const [xa,xb,za,zb] of [[a,a+border,c,d],[b-border,b,c,d],[a+border,b-border,c,c+border],[a+border,b-border,d-border,d]]){
      const rim=box(root,xb-xa,.10,zb-za,(xa+xb)/2,.05,(za+zb)/2,M.white,true);rim.name='Bordillo blanco · '+name;
      const stripe=box(root,xb-xa,.025,zb-za,(xa+xb)/2,.0125,(za+zb)/2,M.blue,true);stripe.name='Zócalo azul · '+name;
    }
  }
  lawn('Césped superior frente al bloque blanco',7.1,11.9);
  lawn('Césped superior al costado del portal',-1.65,.75);
  // Jardineras bajas en los extremos, fuera de las proyecciones de la aleta y el portal.
  for(const z of [z0+2.05,z1-2.05]){
    const px=edge-1.25*sx;
    planter(X(px),Z(z),1.45,2.4,0);
    // Solo una palmera baja al extremo izquierdo; sin copas frente a las ventanas o al vidrio.
    if(z>0)tree(X(px),Z(z),.02,true,false,3.0);
    const bz=z>0?z-3.1:z+3.1;
    if(Math.abs(bz-center)>stairW/2+1.8)bench(X(edge-1.45),Z(bz),Math.PI/2);
  }
  return {edge,center,rHigh,rLow,uX,lX};
}
