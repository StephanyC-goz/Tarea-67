/** Base reusable para las plantas superiores; cada planta crea su propio plano. */
export function createModularFloorPlan(){
  const rooms=[],bathrooms=[],walls=[],doors=[],seen=new Set();
  const room=(id,label,x0,x1,z0,z1,pcs,side,kind)=>Object.freeze({id,label,x0,x1,z0,z1,pcs,side,kind});
  for(let i=0;i<5;i++){
    const a=-13.7+5.8*i,b=-13.7+5.8*(i+1);
    rooms.push(
      room('N'+(i+1),'Aula '+(i+1),a,b,-14.5,-6.5,4,'upper','classroom'),
      room('S'+(i+1),'Aula '+(i+6),a,b,6.5,14.5,4,'lower','classroom')
    );
  }
  bathrooms.push(
    room('WC-N','SS. HH. Mujeres',-20.4,-14.5,-14.5,-6.5,0,'upper','bathroom'),
    room('WC-S','SS. HH. Hombres',-20.4,-14.5,6.5,14.5,0,'lower','bathroom')
  );
  function wall(axis,x0,z0,x1,z1){
    const key=[axis,x0,z0,x1,z1].map(v=>typeof v==='number'?v.toFixed(6):v).join(':');
    if(seen.has(key))return;
    seen.add(key);walls.push(Object.freeze({axis,x0,z0,x1,z1}));
  }
  for(const r of [...rooms,...bathrooms]){
    const {x0,x1,z0,z1,side}=r,cx=(x0+x1)/2,d=side==='upper'?z1:z0,back=side==='upper'?z0:z1;
    wall('z',x0,back,x1,back);wall('x',x0,z0,x0,z1);wall('x',x1,z0,x1,z1);
    wall('z',x0,d,cx-.72,d);wall('z',cx+.72,d,x1,d);
    doors.push(Object.freeze({id:(r.kind==='bathroom'?'bano-':'aula-')+r.id,label:r.label,x:cx,z:d,side:'z',roomSide:side,kind:r.kind}));
  }
  const stairs=[
    {id:'escalera-1',name:'Escalera de emergencia A',x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.30*38/20,zBottom:1.72*38/20},
    {id:'escalera-2',name:'Escalera de emergencia B',x:10.50*56/34,xMin:9.40*56/34,xMax:11.60*56/34,zTop:-2.30*38/20,zBottom:1.72*38/20}
  ];
  const elevators=[
    {id:'ascensor-A',x:12.83*56/34,z:-.49*38/20,xMin:12.10*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},
    {id:'ascensor-B',x:12.6,z:-1,xMin:11.4,xMax:13.8,zTop:-2.35,zBottom:.35,accessZ:2}
  ];
  return {
    rooms:Object.freeze(rooms),bathrooms:Object.freeze(bathrooms),walls:Object.freeze(walls),
    doors:Object.freeze(doors),stairs:Object.freeze(stairs.map(Object.freeze)),
    elevators:Object.freeze(elevators.map(Object.freeze))
  };
}

