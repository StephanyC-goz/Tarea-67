import {FLOOR_1} from './floors/floor-1.js';
import {FLOOR_2} from './floors/floor-2.js';
import {FLOOR_3} from './floors/floor-3.js';
import {FLOOR_4} from './floors/floor-4.js';
import {FLOOR_5} from './floors/floor-5.js';
import {FLOOR_6} from './floors/floor-6.js';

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
const modular=FLOOR_2;
export const EV52_FLOORS=Object.freeze([FLOOR_1,FLOOR_2,FLOOR_3,FLOOR_4,FLOOR_5,FLOOR_6]);
export const EV52_ROOMS=modular.rooms;
export const EV52_BATHROOMS=modular.bathrooms;
export const EV52_WALL_SEGMENTS=modular.walls;
export const EV52_DOORS=modular.doors;
export const EV52_STAIRWELLS=modular.stairs;
export const EV52_ELEVATORS=modular.elevators;
export const EV52_ELEVATOR=EV52_ELEVATORS[0];

export const EV52_GROUND=FLOOR_1;
export const roomsForFloor=(floor=1)=>EV52_FLOORS[Math.max(0,Math.min(5,Math.trunc(floor)))]?.rooms||EV52_GROUND.rooms;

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

