// R41: visual-only utilities. No collision, networking or physics dependencies.
export const AVATAR_REVISION='AVATAR-F2-R41';
export const APPEARANCE_FIELDS=['model','skin','eye','hair','hairStyle','expression','eyeSize','browStyle','outfit','jacket','shoesType','heightScale','shirtColor','pantColor','shoeColor','tie','avatarStyle','headwear','backwear','eyewear'];
export function appearanceSnapshot(state){return Object.fromEntries(APPEARANCE_FIELDS.filter(k=>state[k]!==undefined).map(k=>[k,state[k]]));}
export function normalizeAvatarExtras(raw={}){const pick=(k,values,def)=>values.includes(raw[k])?raw[k]:def;return {avatarStyle:pick('avatarStyle',['stylized','classic'],'stylized'),headwear:pick('headwear',['none','cap','beanie'],'none'),backwear:pick('backwear',['none','daypack'],'none'),eyewear:pick('eyewear',['none','frames'],'none')};}
export function visualState(anim,{jumpStage='',jumpProgress=0,crouch=false}={}){if(anim==='sit'||anim==='type')return anim;if(anim==='jump')return jumpStage==='prep'?'anticipation':jumpStage==='land'?'land':jumpStage==='air'&&jumpProgress>.53?'fall':'jump';if(crouch&&(anim==='walk'||anim==='idle'||anim==='run'))return 'crouch';return anim;}
export function poseTransition(parts,key,dt){const prev=parts.visualMachine??{key,previous:key,age:0};if(prev.key!==key){prev.previous=prev.key;prev.key=key;prev.age=0;}prev.age+=Math.max(0,Math.min(.1,dt));parts.visualMachine=prev;return prev;}
export function blendJointPose(parts,joints,dt,rate){const alpha=1-Math.exp(-Math.max(0,Math.min(.1,dt))*rate);parts.poseCache??=joints.map(j=>[j.rotation.x,j.rotation.y,j.rotation.z]);joints.forEach((j,i)=>{const prev=parts.poseCache[i];['x','y','z'].forEach((axis,k)=>{const d=j.rotation[axis]-prev[k];prev[k]+=Math.atan2(Math.sin(d),Math.cos(d))*alpha;j.rotation[axis]=prev[k];});});}
export function decorateAvatar(THREE,parts,state,{box,sphere}){
 const extras=normalizeAvatarExtras(state),root=parts.root,head=parts.headPivot;
 const group=(parent,name)=>{const g=new THREE.Group();g.name=name;parent.add(g);return g;};
 const add=(parent,color,w,h,d,x,y,z)=>{const o=box(color,w,h,d);o.position.set(x,y,z);parent.add(o);return o;};
 const round=(parent,color,w,h,d,x,y,z)=>{const o=sphere(color,w,h,d);o.position.set(x,y,z);parent.add(o);return o;};
 const details=group(root,'R41 · acabados de vestuario');const navy=state.outfit==='senati'?'#10417e':state.shirtColor;
 if(extras.avatarStyle==='stylized'){
  // Tailored trim follows the existing chest, shoes and limb pivots.
  if(state.outfit==='senati'&&state.jacket==='none'){for(const arm of [parts.leftArm,parts.rightArm]){const band=add(arm.group,navy,.183,.028,.184,0,-.235,0);band.material.roughness=.83;}}
  for(const arm of [parts.leftArm,parts.rightArm]){const seam=add(arm.joint,state.skin,.070,.016,.022,0,-.333,.043);seam.material.roughness=.86;}
  for(const leg of [parts.leftLeg,parts.rightLeg]){
   const tone=state.shoesType==='shoes'?'#313843':'#e8edf5';
   for(let i=0;i<3;i++)add(leg.ankle,tone,.095,.009,.012,0,.037-i*.009,.075+i*.028);
   add(leg.ankle,'#333c48',.15,.018,.12,0,-.078,.09);
  }
  // Subtle pocket seams; no new geometry outside the original torso.
  if(state.outfit==='casual')add(details,'#303b4d',.102,.012,.012,-.12,1.42,.145);
 }
 const hat=group(head,'R41 · accesorio cabeza');
 if(extras.headwear==='cap'){round(hat,'#183f78',.313,.105,.309,0,.295,0);add(hat,'#183f78',.37,.035,.22,0,.255,.295);add(hat,'#e1e9ef',.09,.052,.018,0,.33,.275);}
 if(extras.headwear==='beanie'){round(hat,'#4f627b',.313,.105,.310,0,.295,0);add(hat,'#354762',.50,.055,.40,0,.26,0);}
 const back=group(root,'R41 · accesorio mochila');
 if(extras.backwear==='daypack'){round(back,'#253a52',.245,.32,.11,0,1.48,-.24);round(back,'#40678a',.18,.14,.045,0,1.34,-.335);for(const side of [-1,1]){add(back,'#273d56',.044,.53,.028,side*.17,1.57,.16);add(back,'#91a3b5',.045,.028,.035,side*.17,1.48,.18);}}
 const frames=group(head,'R41 · lentes');
 if(extras.eyewear==='frames'){for(const side of [-1,1]){for(const y of [-.04,.105])add(frames,'#25303e',.168,.018,.022,side*.112,y,.314);for(const x of [-.08,.08])add(frames,'#25303e',.018,.14,.022,side*.112+x,.034,.314);}add(frames,'#25303e',.055,.019,.022,0,.057,.314);}
 const phone=group(parts.rightArm.joint,'R41 · teléfono visual');add(phone,'#17243a',.105,.18,.025,0,-.38,.065);const screen=add(phone,'#6cb6df',.083,.14,.006,0,-.38,.080);screen.material.emissive?.set('#36739a');screen.material.emissiveIntensity=.3;phone.visible=false;
 parts.visualAccessories={hat,back,frames,phone};return parts.visualAccessories;
}
export function syncAvatarAccessories(parts,equipped={}){const a=parts.visualAccessories;if(!a)return;a.hat.visible=!equipped.head;a.back.visible=!equipped.back;}
