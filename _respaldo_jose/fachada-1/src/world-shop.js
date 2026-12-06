// Inventario cosmético local: mismo saldo SenaPoints, sin dinero real ni intercambio.
export const SHOP=Object.freeze({
 cap_blue:{name:'Gorra urbana',category:'Accesorios',slot:'head',price:4,color:'#4f92e8',description:'Gorra azul para tu avatar.'},
 cap_rose:{name:'Gorra rosada',category:'Accesorios',slot:'head',price:5,color:'#d676a4',description:'Gorra rosa suave.'},
 pack_tech:{name:'Mochila tecnológica',category:'Mochilas',slot:'back',price:6,color:'#3f76b5',description:'Mochila con bolsillo frontal y tirantes.'},
 pack_mint:{name:'Mochila menta',category:'Mochilas',slot:'back',price:7,color:'#4baa94',description:'Mochila verde menta.'},
 shirt_plum:{name:'Camiseta ciruela',category:'Ropa',slot:'shirt',price:5,color:'#764d9d',description:'Camiseta casual de color ciruela.'},
 shirt_sand:{name:'Camiseta arena',category:'Ropa',slot:'shirt',price:5,color:'#d3ae76',description:'Camiseta casual en tono arena.'},
 celebrate:{name:'Celebración',category:'Gestos',slot:'gesture',price:7,color:'#e5b44e',action:'dance',description:'Atajo para una celebración animada extendida.'},
 salute:{name:'Saludo especial',category:'Animaciones',slot:'gesture',price:6,color:'#82b8f7',action:'wave',description:'Saludo animado extendido.'},
 scholar:{name:'Gorra de explorador ETI',category:'Recompensas',slot:'head',price:0,color:'#e5bc58',required:'tour',description:'Recompensa por completar el tour de bienvenida.'},
 pack_edu:{name:'Mochila de academia',category:'Recompensas',slot:'back',price:0,color:'#805cc2',required:'lesson:sql',description:'Recompensa por completar el reto de SQL.'},
});
export const SHOP_CATEGORIES=Object.freeze(['Accesorios','Ropa','Mochilas','Gestos','Animaciones','Personalización','Recompensas']);
export function normalizeShop(raw={}){
 const owned=Array.isArray(raw.shopOwned)?[...new Set(raw.shopOwned.filter(id=>typeof id==='string'&&Object.hasOwn(SHOP,id)))]:[];
 const equip={};for(const slot of ['head','back','shirt','gesture']){const id=raw.shopEquipped?.[slot];if(owned.includes(id)&&SHOP[id]?.slot===slot)equip[slot]=id;}
 const seen=new Set();const history=Array.isArray(raw.shopLedger)?raw.shopLedger.filter(h=>h&&owned.includes(h.id)&&h.price===SHOP[h.id]?.price&&!seen.has(h.id)&&(seen.add(h.id),true)).map(h=>({id:h.id,price:h.price,at:Number.isFinite(h.at)?h.at:0})):[];const vending=Array.isArray(raw.vendingLedger)?raw.vendingLedger.filter(h=>h&&['Agua','Jugo','Bebida fría','Galletas','Barra de cereal','Snack salado'].includes(h.name)&&h.price===(['Agua','Galletas'].includes(h.name)?2:3)&&Number.isFinite(h.at)).slice(-60).map(h=>({name:h.name,price:h.price,at:h.at})):[];return {shopOwned:owned,shopEquipped:equip,shopLedger:history,vendingLedger:vending};
}
export function shopStatus(s,id){if(!Object.hasOwn(SHOP,id))return 'invalid';const p=SHOP[id];if(s.shopOwned.includes(id))return 'owned';if(p.required&&!s.completed.has(p.required))return 'locked';if(!Number.isInteger(s.credits)||s.credits<p.price)return 'funds';return 'available';}
export function acquireShop(s,id,now=Date.now()){if(shopStatus(s,id)!=='available')return false;const p=SHOP[id];s.credits-=p.price;s.shopOwned.push(id);s.shopLedger.push({id,price:p.price,at:now});return true;}
export function equipShop(s,id){if(!Object.hasOwn(SHOP,id)||!s.shopOwned.includes(id))return false;s.shopEquipped[SHOP[id].slot]=id;return true;}
export function unequipShop(s,slot){if(!Object.hasOwn(s.shopEquipped,slot))return false;delete s.shopEquipped[slot];return true;}
export function shopPreview(id){const p=SHOP[id];if(!p)return '';const c=p.color;let art='';if(p.slot==='head')art='<path d="M52 86Q52 28 100 28Q148 28 148 86Z" fill="'+c+'"/><path d="M80 86H167Q179 91 165 100H82Z" fill="'+c+'" stroke="#d7e6ff" stroke-width="2"/>';else if(p.slot==='back')art='<rect x="55" y="25" width="90" height="115" rx="19" fill="'+c+'"/><path d="M78 25V16Q100 5 122 16V25" fill="none" stroke="#c7d5e8" stroke-width="7"/><rect x="67" y="81" width="66" height="43" rx="9" fill="#192c49" opacity=".65"/><path d="M75 91H125" stroke="#c7d5e8" stroke-width="3"/>';else if(p.slot==='shirt')art='<path d="M75 23L52 31 24 61 48 83 63 69V139H137V69L152 83 176 61 148 31 125 23Q100 49 75 23Z" fill="'+c+'" stroke="#cad8e9" stroke-width="2"/>';else art='<circle cx="100" cy="36" r="17" fill="#e9b28b"/><rect x="78" y="56" width="44" height="51" rx="6" fill="'+c+'"/><path d="M82 61L48 35 40 15M118 61L150 35 160 15M89 106L78 147M111 106L123 147" fill="none" stroke="'+c+'" stroke-width="14" stroke-linecap="round"/><path d="M24 24l8-10M176 24l-8-10" stroke="#ffda72" stroke-width="4"/>';return '<svg viewBox="0 0 200 160" role="img" aria-label="Vista previa del artículo">'+art+'</svg>';}
export function attachShopWear(THREE,body,equipped,{headY=1.82,backY=1.16,backZ=.17,shirtMaterial=null}={}){
 const previous=body.children.find(o=>o.name==='SENATI_SESSION_COSMETICS');if(previous){body.remove(previous);previous.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});}
 const group=new THREE.Group();group.name='SENATI_SESSION_COSMETICS';group.userData.sessionOnly=true;body.add(group);
 const mesh=(w,h,d,x,y,z,color)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.78}));o.position.set(x,y,z);group.add(o);};
 const head=SHOP[equipped.head];if(head?.slot==='head'){mesh(.38,.13,.36,0,headY,0,head.color);mesh(.34,.045,.19,0,headY-.045,-.23,head.color);}
 const back=SHOP[equipped.back];if(back?.slot==='back'){mesh(.35,.43,.19,0,backY,backZ+.09,back.color);mesh(.27,.19,.06,0,backY-.07,backZ+.21,'#24354b');for(const x of [-.14,.14])mesh(.045,.42,.06,x,backY,-backZ,'#273a51');}
 const shirt=SHOP[equipped.shirt];if(shirt?.slot==='shirt'&&shirtMaterial)shirtMaterial.color.set(shirt.color);
 return group;
}
