/**
 * V10: Interpretación modular en METROS, sin escalado de objetos 3D.
 * No equivale a cotas, normativa, aforo ni plano técnico real de SENATI.
 * Las habitaciones, huecos y núcleos están dispuestos para no superponerse.
 * Se conserva el sistema de coordenadas del primer piso para compatibilidad.
 */
const X0=215, X1=1105, WX0=-8.4, WX1=9.45;
const Y0=97, Y1=916, WZ0=-7.55, WZ1=6.40;
export const PYRAMID_BASE_WIDTH=34;
export const PYRAMID_BASE_DEPTH=20;
export const DEFAULT_PYRAMID_WIDTH=56;
export const DEFAULT_PYRAMID_DEPTH=38;
export const DEFAULT_LEVEL_HEIGHT=3.8;
// Escala lógica para recalcular posiciones entre distintas plantas. Nunca aplicar
// estos factores a la escala de un grupo Three.js: deformaría puertas y escaleras.
export const pyramidScale=(w=DEFAULT_PYRAMID_WIDTH,d=DEFAULT_PYRAMID_DEPTH)=>({
  x:w/DEFAULT_PYRAMID_WIDTH,z:d/DEFAULT_PYRAMID_DEPTH
});
export const planToWorld=(px,py)=>({
  x:(WX0+(px-X0)*(WX1-WX0)/(X1-X0))*(DEFAULT_PYRAMID_WIDTH/PYRAMID_BASE_WIDTH),
  z:(WZ0+(py-Y0)*(WZ1-WZ0)/(Y1-Y0))*(DEFAULT_PYRAMID_DEPTH/PYRAMID_BASE_DEPTH)
});
function modularFloorV11(){
const rooms=[],bathrooms=[],walls=[],doors=[],seen=new Set();
const room=(id,label,x0,x1,z0,z1,pcs,side,kind)=>Object.freeze({id,label,x0,x1,z0,z1,pcs,side,kind});
for(let i=0;i<5;i++){let a=-13.7+5.8*i,b=-13.7+5.8*(i+1);rooms.push(room('N'+(i+1),'Aula '+(i+1),a,b,-14.5,-6.5,4,'upper','classroom'),room('S'+(i+1),'Aula '+(i+6),a,b,6.5,14.5,4,'lower','classroom'))}
bathrooms.push(room('WC-N','SS. HH. Mujeres',-20.4,-14.5,-14.5,-6.5,0,'upper','bathroom'),room('WC-S','SS. HH. Hombres',-20.4,-14.5,6.5,14.5,0,'lower','bathroom'));
function wall(axis,x0,z0,x1,z1){const k=[axis,x0,z0,x1,z1].map(v=>typeof v==='number'?v.toFixed(6):v).join(':');if(seen.has(k))return;seen.add(k);walls.push(Object.freeze({axis,x0,z0,x1,z1}))}
for(const r of [...rooms,...bathrooms]){const {x0,x1,z0,z1,side}=r,cx=(x0+x1)/2,d=side==='upper'?z1:z0,back=side==='upper'?z0:z1;wall('z',x0,back,x1,back);wall('x',x0,z0,x0,z1);wall('x',x1,z0,x1,z1);wall('z',x0,d,cx-.72,d);wall('z',cx+.72,d,x1,d);doors.push(Object.freeze({id:(r.kind==='bathroom'?'bano-':'aula-')+r.id,label:r.label,x:cx,z:d,side:'z',roomSide:side,kind:r.kind}))}
const stairs=[{id:'escalera-1',name:'Escalera de emergencia A',x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.30*38/20,zBottom:1.72*38/20},{id:'escalera-2',name:'Escalera de emergencia B',x:10.50*56/34,xMin:9.40*56/34,xMax:11.60*56/34,zTop:-2.30*38/20,zBottom:1.72*38/20}];
const elevators=[{id:'ascensor-A',x:12.83*56/34,z:-.49*38/20,xMin:12.10*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:'ascensor-B',x:13.85,z:-1,xMin:12.7,xMax:15.0,zTop:-2.35,zBottom:.35,accessZ:2}];
return {rooms:Object.freeze(rooms),bathrooms:Object.freeze(bathrooms),walls:Object.freeze(walls),doors:Object.freeze(doors),stairs:Object.freeze(stairs.map(Object.freeze)),elevators:Object.freeze(elevators.map(Object.freeze))}
}
const modular=modularFloorV11();
export const EV52_ROOMS=modular.rooms;
export const EV52_BATHROOMS=modular.bathrooms;
export const EV52_WALL_SEGMENTS=modular.walls;
export const EV52_DOORS=modular.doors;
export const EV52_STAIRWELLS=modular.stairs;
export const EV52_ELEVATORS=modular.elevators;
export const EV52_ELEVATOR=EV52_ELEVATORS[0];

function groundPlanV13(){
 // Primer piso según fotos: pasillo de entrada de 14 m, dos desvíos a la mitad y hall de gran altura.
 const rooms=[],bathrooms=[],doors=[],walls=[],seen=new Set();
 function wall(axis,x0,z0,x1,z1){const key=[axis,x0,z0,x1,z1].join(':');if(seen.has(key))return;seen.add(key);walls.push({axis,x0,z0,x1,z1})}
 // V21 · Desvío izquierdo en ZIGZAG (según fotos y recorrido indicado):
 //  entrando a la torre: izquierda (A, -z) → recto → izquierda (B, -x) → derecha (C, -z)
 //  → al frente el Laboratorio 110 (puerta doble de vidrio) → izquierda (D, -x) → Salón 210 al fondo.
 // Pasillo de 1.90 m de ancho libre. Todas las cotas en metros del plano de 56 × 38.
 const ZZ=Object.freeze({
  w:1.9,
  A:{x0:-10.2,x1:-8.3,zStart:-2.45},      // tramo 1, sale del pasillo principal hacia -z
  B:{z0:-6.4,z1:-4.5,xEnd:-13.3},         // tramo 2, hacia -x
  C:{x0:-13.3,x1:-11.4},                  // tramo 3, hacia -z (desde B hasta D)
  D:{z0:-10.2,z1:-8.3,xEnd:-19.8},        // tramo 4, hacia -x, con las puertas de las aulas en su lado -z
  back:-15.3,                             // fondo de las aulas
  divider:-15.4,                          // tabique entre Lab. 110 y Salón 210
  left:-21.2,right:-8.0
 });
 const FRONT=ZZ.D.z0;                      // pared frontal común de ambas aulas
 const classroomDefs=[
  {id:'S110',label:'Laboratorio 110',sign:'LAB. 110',x0:ZZ.divider,x1:ZZ.right,doorX:(ZZ.C.x0+ZZ.C.x1)/2,aforo:25},
  {id:'S210',label:'Salón 210',sign:'SALÓN 210',x0:ZZ.left,x1:ZZ.divider,doorX:-18.0,aforo:20}
 ];
 for(const c of classroomDefs){
  rooms.push({id:c.id,label:c.label,x0:c.x0,x1:c.x1,z0:ZZ.back,z1:FRONT,pcs:4,side:'upper',kind:'classroom',aforo:c.aforo});
  wall('z',c.x0,ZZ.back,c.x1,ZZ.back);wall('x',c.x0,ZZ.back,c.x0,FRONT);wall('x',c.x1,ZZ.back,c.x1,FRONT);
  wall('z',c.x0,FRONT,c.doorX-.72,FRONT);wall('z',c.doorX+.72,FRONT,c.x1,FRONT);
  doors.push({id:'p1-'+c.id,label:c.label,sign:c.sign,aforo:c.aforo,x:c.doorX,z:FRONT,side:'z',roomSide:'upper',kind:'classroom'});
 }
 // Desvío derecho: escaleras a la izquierda de quien lo recorre y SS. HH. a la derecha.
 bathrooms.push({id:'WC1',label:'SS. HH. Hombres',x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:'lower',kind:'bathroom'});
 bathrooms.push({id:'WC2',label:'SS. HH. Mujeres',x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:'lower',kind:'bathroom'});
 const stairs=[{id:'escalera-1',name:'Escalera A',x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:'escalera-2',name:'Escalera B',x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}];
 // Los ascensores quedan tras la puerta central de la torre, alineados con los de pisos superiores.
 const elevators=EV52_ELEVATORS.map(l=>({...l}));
 const atrium={x0:-7.4,x1:11.2,z0:-4.6,z1:4.6};
 const corridor={x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4};
 return {rooms,bathrooms,doors,walls,stairs,elevators,atrium,corridor,zigzag:ZZ};
}
export const EV52_GROUND=groundPlanV13();
export const roomsForFloor=(floor=1)=>floor===0?EV52_GROUND.rooms:EV52_ROOMS;

/** Posiciones de muebles en unidades REALES del escenario ya escalado. */
export function ev52DeskPositions(scaleX=1,scaleZ=1,floor=1){
  const result=[];
  for(const r of roomsForFloor(floor).filter(r=>r.pcs)){
    const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
    for(const dz of [-1.35,1.05])for(const dx of (floor===0?[-1.6,1.6]:[-1.25,1.25])){
      result.push({x:(cx+dx)*scaleX,z:(cz+dz)*scaleZ,room:r.id});
    }
  }
  return result;
}
export function getPyramidDimensions(width=DEFAULT_PYRAMID_WIDTH,depth=DEFAULT_PYRAMID_DEPTH){
  const s=pyramidScale(width,depth);
  const upper=EV52_ROOMS.find(r=>r.id==='N3');
  const corridorZ=EV52_ROOMS.find(r=>r.id==='S1').z0-upper.z1;
  return {
    width,depth,scaleX:s.x,scaleZ:s.z,
    exampleClassroom:{width:(upper.x1-upper.x0)*s.x,depth:(upper.z1-upper.z0)*s.z},
    centralHallWidth:corridorZ*s.z,
    corridorWidth:3.23*s.z,
    staircase:{width:(EV52_STAIRWELLS[1].xMax-EV52_STAIRWELLS[1].xMin)*s.x,length:(EV52_STAIRWELLS[1].zBottom-EV52_STAIRWELLS[1].zTop)*s.z},
    elevator:{width:(EV52_ELEVATOR.xMax-EV52_ELEVATOR.xMin)*s.x,depth:(EV52_ELEVATOR.zBottom-EV52_ELEVATOR.zTop)*s.z},
    bathrooms:EV52_BATHROOMS,elevators:EV52_ELEVATORS,
    rooms:EV52_ROOMS.map(r=>({...r,width:(r.x1-r.x0)*s.x,depth:(r.z1-r.z0)*s.z}))
  };
}
