import * as THREE from 'three';
import {buildFootball} from './football-r22.js';
export const SPORTS_LAYOUT=Object.freeze({start:63,end:116,anchorX:14,anchorZ:2.5,roadZ:-25.2,roadWidth:7.4,fieldX:86,fieldZ:-39,fieldLength:30,fieldWidth:14,ground:-1.15,gateX:74.5,gateWidth:2.4});
export function buildSportsSector({root,X,Z,group,box,beam,surface:baseSurface,mat,board,collisions,leafGeo,boxGeo,M}){
 const c=SPORTS_LAYOUT,Y=c.ground,zone=group('Vía principal y campo deportivo R22');zone.userData.photoReference='CAFETERIA-R13';zone.userData.visualRevision='SPORTS-R22';
 // All local positions share the same surveyed-axis offset; lengths remain unshifted.
 const A=x=>X(c.anchorX-x),P=z=>Z(c.anchorZ-z),surface=(n,x,z,w,d,y,k)=>baseSurface(n,c.anchorX-x,c.anchorZ-z,w,d,y,k);
 zone.userData.layoutRevision='SPORTS-STAIRS-R22.5';
 const blue=mat('#174a98',.94),beige=mat('#938a7d',.96),white=mat('#d9dad3',.94),dark=mat('#303b3d',.88,.22),yellow=mat('#dba440',.9),gray=mat('#a5a7a0',.96),grass=mat('#568448',.96),grass2=mat('#4b773e',.96),bark=mat('#796348',.97),leaf=mat('#375f38',.96),flower=mat('#bd4b30',.92),steel=mat('#858e91',.5,.5);
 for(const m of [beige,blue,gray,white])m.userData.senatiSurface='concrete';dark.userData.senatiSurface='metal';bark.userData.senatiSurface='bark';
 const dummy=new THREE.Object3D();
 function part(n,w,h,d,x,y,z,m,solid=false,g=zone){const o=box(g,X(w),h,Z(d),A(x),y,P(z),m,solid);o.name=n;return o;}
 function line(a,b,r=.025,m=dark,g=zone){return beam(g,[A(a[0]),a[1],P(a[2])],[A(b[0]),b[1],P(b[2])],r,m);}
 function batch(n,list,m,geo=boxGeo,g=zone){const o=new THREE.InstancedMesh(geo,m,list.length);o.name=n;for(let i=0;i<list.length;i++){const [x,y,z,w,h,d,rot=0]=list[i];const distant=g===root.getObjectByName('Relieve distante vía lateral R21');dummy.position.set(distant?X(x):A(x),y,distant?Z(z):P(z));dummy.scale.set(w,h,d);dummy.rotation.set(0,rot,0);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);}o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=o.receiveShadow=true;g.add(o);return o;}
 function action(name,x,z,body,extra={}){const g=new THREE.Group();g.name=name;g.position.set(A(x),Y,P(z));g.userData.campusAction={kind:'info',title:name,body,range:1.6,priority:-2,...extra};zone.add(g);}
 surface('Terreno de conexión R22',89.5,-31.75,53,50.5,Y-.015,'road');
 surface('Prolongación vía principal R22',89.5,c.roadZ,53,7.4,Y,'road');
 surface('Enlace desde escaleras azules R22.4',61.65,c.roadZ,2.7,1.65,Y,'road');
 surface('Vereda campo R22',89.5,-30,53,2.2,Y+.12,'concrete');surface('Vereda académica R22',93.5,-20.1,45,2,Y+.12,'concrete');
 surface('Explanada de concreto junto al campo R22.5',66.8,-34.3,6.7,6.3,Y+.12,'concrete');surface('Jardines académicos R22',93.5,-17.9,45,2.4,Y+.12,'grass');
 const curbs=[];for(let x=63;x<116;x+=2.5)for(const z of [-28.9,-21.5])if(z===-28.9||x>=71)curbs.push([x+Math.min(2.5,116-x)/2,Y+.06,z,X(Math.min(2.5,116-x)),.12,Z(.14)]);batch('Bordillos amarillos R22',curbs,yellow);
 for(let i=0;i<8;i++)part('Paso peatonal pintado R22',2.2,.008,.45,79,Y+.025,-28.1+i*.83,white);
 for(let i=0;i<5;i++){part('Reparación discreta pavimento',.85,.009,.61,68+i*9,Y+.024,-25.9+i%2*.65,gray);part('Registro de drenaje R22',.53,.012,.38,69+i*9,Y+.145,-29.75,dark);}
 const field=group('Campo de fútbol SENATI R22');field.userData.photoReference='CAFETERIA-R13';field.userData.visualRevision='FOOTBALL-R22';
 surface('Campo de fútbol · césped deportivo R22',86,-39,32,16,Y+.035,'grass');
 const stripes=[];for(let i=0;i<5;i++)stripes.push([73.2+i*6.4,Y+.050,-39,X(3.18),.009,Z(15.8)]);batch('Franjas césped deportivo',stripes,grass2,boxGeo,field);
 function paint(x,z,w,d){part('Línea blanca campo',w,.009,d,x,Y+.066,z,white,false,field);}
 for(const x of [71,101])paint(x,-39,.075,14);for(const z of [-46,-32])paint(86,z,30,.075);paint(86,-39,.075,14);
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.85,1.92,48),white);ring.rotation.x=-Math.PI/2;ring.position.set(A(86),Y+.072,P(-39));ring.scale.set(X(1),Z(1),1);field.add(ring);
 for(const s of [-1,1]){const gx=86+s*15,gx2=gx+s*.85;paint(gx-s*3.2,-39,.075,6.1);for(const z of [-42.05,-35.95])paint(gx-s*1.6,z,3.2,.075);paint(gx-s*2.2,-39,.13,.13);const g=new THREE.Group();g.name='Portería con red 3D';g.userData.photoReference='CAFETERIA-R13';field.add(g);
 for(const z of [-40.65,-37.35]){line([gx,Y+.06,z],[gx,Y+1.71,z],.035,white,g);line([gx,Y+1.71,z],[gx2,Y+1.45,z],.025,white,g);line([gx2,Y+.06,z],[gx2,Y+1.45,z],.025,white,g);}line([gx,Y+1.71,-40.65],[gx,Y+1.71,-37.35],.035,white,g);
 const pts=[];const seg=(a,b)=>pts.push(A(a[0]),a[1],P(a[2]),A(b[0]),b[1],P(b[2]));for(let i=0;i<=16;i++){const z=-40.65+i*3.3/16;seg([gx,Y+1.71,z],[gx2,Y+1.45,z]);seg([gx2,Y+1.45,z],[gx2,Y+.06,z]);}for(let j=0;j<8;j++){const y=Y+.08+j*.195;seg([gx2,y,-40.65],[gx2,y,-37.35]);for(const z of [-40.65,-37.35])seg([gx,y,z],[gx2,y,z]);}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.add(new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:'#e4e3d9',transparent:true,opacity:.85})));
 }
 function fence(a,b){const len=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[0]-a[0])/len,nz=(b[1]-a[1])/len,axis=Math.abs(nx)>.5;part('Muro amarillo perimetral campo',axis?len:.17,.58,axis?.17:len,(a[0]+b[0])/2,Y+.29,(a[1]+b[1])/2,yellow,true,field);
 const pts=[];const seg=(x,y,z,u,v,w)=>pts.push(A(x),y,P(z),A(u),v,P(w));for(let i=0;i<=Math.ceil(len/.19);i++){const t=Math.min(len,i*.19),x=a[0]+nx*t,z=a[1]+nz*t;seg(x,Y+.58,z,x,Y+3.55,z);}for(let y=Y+.58;y<=Y+3.56;y+=.19)seg(a[0],y,a[1],b[0],y,b[1]);
 const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));const mesh=new THREE.LineSegments(geom,new THREE.LineBasicMaterial({color:'#293436'}));mesh.name='Malla metálica campo';field.add(mesh);const posts=[];for(let i=0;i<=Math.ceil(len/2.4);i++){const t=Math.min(len,i*2.4);posts.push([a[0]+nx*t,Y+1.8,a[1]+nz*t,.065,3.6,.065]);}batch('Postes del cerramiento',posts,dark,boxGeo,field);for(const y of [Y+.62,Y+3.55])line([a[0],y,a[1]],[b[0],y,b[1]],.026,dark,field);}
 const gate0=c.gateX-c.gateWidth/2,gate1=c.gateX+c.gateWidth/2;
 fence([70,-47],[102,-47]);fence([70,-47],[70,-31]);fence([102,-47],[102,-31]);fence([70,-31],[gate0,-31]);fence([gate1,-31],[102,-31]);
 const gate=group('Portón deportivo abierto R22',A(gate0),Y,P(-31));gate.userData.photoReference='CAFETERIA-R13';const pivot=new THREE.Group();pivot.userData.photoReference='CAFETERIA-R13';gate.add(pivot);pivot.rotation.y=3*Math.PI/2;const len=X(c.gateWidth);for(let i=0;i<=12;i++)box(pivot,.035,2.65,.035,len*i/12,1.325,0,dark);for(const y of [.08,1.25,2.65])box(pivot,len,.06,.055,len/2,y,0,dark);
 const gateSide={x0:A(gate0)-.06,x1:A(gate0)+.06,z0:P(-31),z1:P(-31)+len},gateClosed={x0:A(gate1),x1:A(gate0),z0:P(-31)-.06,z1:P(-31)+.06};collisions.push(gateSide);
 let gateAngle=Math.PI/2,gateClock=null,gateBlocked=false;
 function tickGate(time,p){const near=!p||p.floor!==0||Math.hypot(p.x-A(c.gateX),p.z-P(-31))<3.5||p.peers?.some(v=>v.floor===0&&Math.hypot(v.x-A(c.gateX),v.z-P(-31))<3.5);
 const dt=gateClock===null?.03:Math.min(.08,Math.max(0,(time-gateClock)/1000));gateClock=time;gateAngle=THREE.MathUtils.clamp(gateAngle+(near?1:-1)*dt*4,0,Math.PI/2);pivot.rotation.y=Math.PI+gateAngle;
 if(near&&gateBlocked){const i=collisions.indexOf(gateClosed);if(i>=0)collisions.splice(i,1);gateBlocked=false;}else if(!near&&gateAngle<.03&&!gateBlocked){collisions.push(gateClosed);gateBlocked=true;}}
 gate.userData.updateGate=tickGate;
 surface('Acceso al campo deportivo R22',c.gateX,-30.8,2.3,1.6,Y+.035,'concrete');
 const bollards=[];for(let i=0;i<13;i++){const x=70.4+i*2.45;if(Math.abs(x-c.gateX)<1.65)continue;bollards.push([x,Y+.48,-29.40,1,1,1]);collisions.push({x0:A(x)-.09,x1:A(x)+.09,z0:P(-29.4)-.09,z1:P(-29.4)+.09});}batch('Bolardos cilíndricos amarillos R22',bollards,yellow,new THREE.CylinderGeometry(.078,.095,.96,12));
 action('Jugar fútbol · E',c.gateX,-32.15,'Partido de tres minutos contra NPC. Elige equipo. El portón se abre automáticamente al acercarte.',{football:true,range:2.0});
 const arrival=group('Punto de llegada campo R22.2',A(62.3),Y,P(-25.2));arrival.userData.visualOnly=true;arrival.userData.photoReference='CAFETERIA-R13';
 const guide=group('Señal de acceso al campo R22.2',A(74.5),Y,P(-28.2));guide.userData.photoReference='CAFETERIA-R13';box(guide,.08,1.65,.08,0,.825,0,dark);board(guide,'CAMPO DE FÚTBOL\n↑ ACCESO',2.15,.66,0,1.78,0,'#174a98');
 const approach=group('Señal junto a escaleras azules R22.4',A(64.2),Y,P(-28.0));approach.userData.photoReference='CAFETERIA-R13';box(approach,.075,1.55,.075,0,.775,0,dark);board(approach,'CAMPO DE FÚTBOL →',2.15,.46,0,1.67,0,'#174a98',Math.PI/2);
 const game=buildFootball(THREE,field,{x:A(86),z:P(-39)},{halfX:X(15),halfZ:Z(7),goalHalf:Z(1.65),ground:Y+.060});root.userData.football=game;
 surface('Patio posterior talleres deportivos R22',86,-51.8,38,8.2,Y,'road');
 for(let i=0;i<3;i++){const x=74+i*12,w=10.8,d=7,z=-53,h=3.9+i*.20,front=z+d/2,back=z-d/2,g=group('Taller industrial R22 '+(i+1));g.userData.photoReference='CAFETERIA-R13';
 part('Muro posterior taller',w,h,.22,x,Y+h/2,back,beige,true,g);for(const s of [-1,1]){part('Muro lateral taller',.22,h,d,x+s*w/2,Y+h/2,z,beige,true,g);part('Paño frontal taller',w/2-1,h,.22,x+s*(w/4+.5),Y+h/2,front,white,true,g);part('Columna azul taller',.23,h,.30,x+s*(w/2-.15),Y+h/2,front+.03,blue,true,g);part('Ventanal horizontal taller',w/2-1.5,1.02,.045,x+s*(w/4+.5),Y+2.63,front+.13,M.glass,false,g);}
 const pitch=.27,rise=Math.tan(pitch)*X(w/2);for(const s of [-1,1]){const roof=part('Cubierta metálica a dos aguas',w/2/Math.cos(pitch)+.18,.12,d+.4,x+s*w/4,Y+h+rise/2,z,beige,false,g);roof.rotation.z=s*pitch;for(let j=0;j<15;j++){const rib=part('Nervadura cubierta',w/2/Math.cos(pitch),.025,.035,x+s*w/4,Y+h+rise/2+.075,z-d/2+j*d/14,steel,false,g);rib.rotation.z=s*pitch;}}
 const shape=new THREE.Shape();shape.moveTo(-X(w/2),0);shape.lineTo(X(w/2),0);shape.lineTo(0,rise);shape.closePath();for(const zz of [front,back]){const o=new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshStandardMaterial({color:'#b9b1a2',roughness:.96,side:THREE.DoubleSide}));o.position.set(A(x),Y+h,P(zz));o.name='Tímpano taller industrial';g.add(o);}
 part('Dintel superior taller',2.1,h-2.6,.26,x,Y+(h+2.6)/2,front,blue,false,g);surface('Recepción taller '+(i+1),x,z,w-.35,d-.35,Y,'concrete');
 for(const s of [-1,1]){part('Mesa de trabajo provisional',1.45,.12,.72,x+s*2,Y+.9,z+.5,gray,true,g);for(const u of [-.6,.6])for(const v of [-.25,.25])part('Pata mesa taller',.055,.84,.055,x+s*2+u,Y+.42,z+.5+v,dark,false,g);part('Armario técnico provisional',.8,1.8,.48,x+s*3,Y+.9,z-2.5,blue,true,g);}
 action('Taller industrial '+(i+1),x,front-.8,'Área de formación técnica provisional. La distribución interior no está confirmada por las fotografías.');}
 const acad=group('Edificación académica azul y blanca R22');acad.userData.photoReference='CAFETERIA-R13';
 surface('Acceso académico vía principal R22',100,-16.8,25,3.4,Y+.12,'concrete');const front=-15,back=-6.5;
 part('Muro beige longitudinal R22',27,5.6,.26,91.5,Y+2.8,front,beige,true,acad);
 for(const x of [107.2,113.8])part('Columna alta azul SENATI R22',.48,6.2,.70,x,Y+3.1,front-.25,blue,true,acad);
 for(const x of [107.95,113.05]){part('Paño blanco académico R22',1.5,3.2,.22,x,Y+1.6,front,white,true,acad);part('Vidrio académico R22',1.35,2.30,.055,x,Y+1.5,front-.14,M.glass,false,acad);}
 part('Volumen superior acceso',7.3,2.25,8.5,110.5,Y+4.35,(front+back)/2,white,false,acad);part('Cubierta entrada académica',7.6,.22,8.7,110.5,Y+5.6,(front+back)/2,blue,false,acad);part('Muro posterior recepción',7.3,3.25,.24,110.5,Y+1.625,back,beige,true,acad);
 for(const x of [106.9,114.1])part('Muro lateral recepción',.23,3.25,8.4,x,Y+1.625,(front+back)/2,beige,true,acad);
 surface('Recepción académica R22',110.5,-10.75,7,8.1,Y+.12,'tile');
 board(acad,'SENATI',X(5.8),.72,A(110.5),Y+3.7,P(front-.36),'#174a98',0).name='Letrero SENATI R22';board(acad,'SENATI\nTECNOLOGÍA Y\nFORMACIÓN',X(1.75),3.2,A(88),Y+2.5,P(front-.15),'#174a98',0).name='Banner institucional vía principal R22';
 action('Información académica R22',110.5,-14,'Recepción académica recreada. Las aulas no visibles no se han modelado.');
 const ridge=root.getObjectByName('Relieve distante vía lateral R21');if(ridge){for(const o of [...ridge.children]){ridge.remove(o);o.geometry?.dispose();o.material?.dispose();}ridge.position.set(0,-1.3,0);const v=[],idx=[],rows=18,cols=60;
 function h(x,z){const t=(x-135)/92,p=Math.sin(Math.PI*Math.min(1,Math.max(0,t)));return Math.max(0,p*(22+10*Math.sin(z*.035)+7*Math.cos(z*.061)+3*Math.sin(z*.115)));}
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){const x=135+i*92/rows,z=-130+j*260/cols;v.push(X(x),h(x,z),Z(z));if(i<rows&&j<cols){const k=i*(cols+1)+j;idx.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();ridge.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:'#78828e',roughness:1,side:THREE.DoubleSide})));
 const houses=[];for(let i=0;i<480;i++){const x=145+(i*47%540)/10,z=-73+(i*73%1460)/10,height=.65+(i%4)*.24;houses.push([x,h(x,z)+height/2-.18,z,X(.8+i%3*.35),height,Z(.7+i%5*.16)]);}for(let j=0;j<4;j++)batch('Viviendas lejanas instanciadas '+j,houses.filter((_,i)=>i%4===j),[white,beige,gray,mat('#b09b86',.96)][j],boxGeo,ridge);}
 const crowns=[];function tree(x,z,h,spread,floral){const g=group(floral?'Árbol florido vía R22':'Árbol ornamental vía R22',A(x),Y+.12,P(z));g.userData.photoReference='CAFETERIA-R13';beam(g,[0,0,0],[.24,h*.54,.10],.18,bark);beam(g,[.24,h*.54,.10],[.55,h*.86,0],.11,bark);const crown=new THREE.Group();crown.userData.photoReference='CAFETERIA-R13';g.add(crown);crowns.push(crown);
 const leaves=new THREE.InstancedMesh(leafGeo,leaf,94);for(let i=0;i<94;i++){const a=i*2.399963,r=spread*Math.sqrt((i+.5)/94);dummy.position.set(Math.cos(a)*r,h*.83+Math.sin(i*2.1)*.35,Math.sin(a)*r*.75);dummy.scale.set(.25+(i%5)*.055,.14+(i%3)*.04,.31);dummy.rotation.set(i*.23,a,0);dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);}leaves.instanceMatrix.needsUpdate=true;leaves.computeBoundingSphere();leaves.castShadow=true;crown.add(leaves);
 for(let j=0;j<9;j++){const a=j*2.399963,dx=Math.cos(a)*spread,dz=Math.sin(a)*spread*.75;beam(g,[.2,h*.43,0],[dx*.77,h*.77,dz*.77],.06,bark);for(let k=0;k<3;k++)beam(g,[dx*.65,h*.71,dz*.65],[dx*(.9+k*.08)+.17,h*.83+k*.10,dz*(.9+k*.08)],.018,bark);}
 if(floral){const blooms=new THREE.InstancedMesh(leafGeo,flower,55);for(let i=0;i<55;i++){const a=i*2.399963,r=spread*.92*Math.sqrt((i+.5)/55);dummy.position.set(Math.cos(a)*r,h*.86+Math.sin(i)*.21,Math.sin(a)*r*.72);dummy.scale.set(.13,.09,.15);dummy.updateMatrix();blooms.setMatrixAt(i,dummy.matrix);}blooms.instanceMatrix.needsUpdate=true;blooms.computeBoundingSphere();crown.add(blooms);for(let i=0;i<11;i++){const a=i*2.4;beam(g,[Math.cos(a)*spread*.7,h*.78,Math.sin(a)*spread*.53],[Math.cos(a)*spread*.73,h*.78-.46,Math.sin(a)*spread*.55],.027,bark);}}
 collisions.push({x0:A(x)-.22,x1:A(x)+.22,z0:P(z)-.22,z1:P(z)+.22});}
 // R22.5: árbol florido y césped del acceso retirados; se conserva el jardín académico.
 for(const [i,x] of [73,82,91,100,105].entries())tree(x,-17.9,3.7+i%3*.45,1.2+i%2*.3,i%2===0);
 // R22.5: sin postes ni cuerdas en la nueva explanada peatonal.
 // Campus life: independent pedestrian rigs, along sidewalks, never in road or doorway collision paths.
 const pedestrians=[],bodyGeo=new THREE.BoxGeometry(1,1,1),headGeo=new THREE.SphereGeometry(.15,10,8),skin=mat('#b58c6d',.91),uniform=mat('#245394',.91);
 for(let i=0;i<5;i++){const g=group('Estudiante en circulación R22 '+(i+1),A(72+i*7),Y+.12,P(i%2?-20.1:-30.0));g.userData.photoReference='CAFETERIA-R13';box(g,.34,.51,.22,0,1.08,0,i%3===0?white:uniform);box(g,.28,.37,.13,0,1.07,-.16,dark);const head=new THREE.Mesh(headGeo,skin);head.position.y=1.48;g.add(head);const legs=[];for(const s of [-1,1]){const l=new THREE.Group();l.userData.photoReference='CAFETERIA-R13';l.position.set(s*.10,.80,0);g.add(l);box(l,.16,.70,.17,0,-.35,0,dark);box(l,.17,.10,.23,0,-.75,.04,dark);legs.push(l);box(g,.12,.42,.13,s*.24,1.02,0,skin);}
 pedestrians.push({g,legs,x:72+i*7,z:i%2?-20.1:-30.0,phase:i*1.7});}
 const lampMat=new THREE.MeshStandardMaterial({color:'#e6e3d9',roughness:.6,emissive:'#ffe4b5',emissiveIntensity:0}),lights=[];
 for(const [i,x] of [67,77,88,99,110].entries()){const g=group('Alumbrado vía R22',A(x),Y,P(-21.65));g.userData.photoReference='CAFETERIA-R13';const pole=mat(i===0?'#858e91':'#874438',.86,.2);beam(g,[0,0,0],[0,5.1,0],.055,pole);for(const s of i===0?[-1,1]:[-1]){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,4.75,0),new THREE.Vector3(0,5.12,s*.18),new THREE.Vector3(0,5.52,s*.85),new THREE.Vector3(0,5.58,s*1.25)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,12,.035,6,false),pole));box(g,.24,.09,.36,0,5.55,s*1.3,dark);box(g,.18,.024,.30,0,5.49,s*1.3,lampMat);}const l=new THREE.PointLight('#ffe1b4',0,11,2);l.position.set(0,5.35,-1.1);g.add(l);lights.push(l);}
 let sky=null,scan=-Infinity;const prior=root.userData.tickCafeR16;root.userData.tickCafeR16=(time,p)=>{prior?.(time,p);if(!sky&&time-scan>1000){let sc=root;while(sc.parent)sc=sc.parent;sky=sc.getObjectByName('Cielo atmosférico · solo visual');scan=time;}const night=sky?.material?.uniforms?.night?.value||0;lampMat.emissiveIntensity=night*1.7;for(const l of lights)l.intensity=night&&p&&Math.hypot(p.x-l.parent.position.x,p.z-l.parent.position.z)<13?night*35:0;for(let i=0;i<crowns.length;i++)crowns[i].rotation.z=.008*Math.sin(time*.0012+i);tickGate(time,p);for(const a of pedestrians){const t=time*.00055+a.phase;const x=A(a.x+1.35*Math.sin(t));if(!p||Math.hypot(p.x-x,p.z-a.g.position.z)>.75){a.g.position.x=x;a.g.rotation.y=Math.cos(t)>0?Math.PI/2:-Math.PI/2;a.legs[0].rotation.x=.28*Math.sin(time*.006+a.phase);a.legs[1].rotation.x=-a.legs[0].rotation.x;}else for(const l of a.legs)l.rotation.x=0;}game.update(time,p);};
 return {zone,field,game};
}
