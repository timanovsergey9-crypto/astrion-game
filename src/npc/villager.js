// ASTRION — detailed procedural humanoid NPCs with skeletal-style pivot animation.
// Three.js is injected by the caller. No voxel geometry or external character assets.
export const NPC_ROLES = Object.freeze(["farmer","woodcutter","blacksmith","guard","merchant","builder","miller","villager"]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
function seeded(seed){let s=(seed>>>0)||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function material(T,color,roughness=.82,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness});}
function mesh(T,parent,geometry,mat,pos=[0,0,0],rot=[0,0,0]){const o=new T.Mesh(geometry,mat);o.position.set(...pos);o.rotation.set(...rot);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function sphere(T,parent,mat,pos,scale,segments=16){const o=mesh(T,parent,new T.SphereGeometry(1,segments,12),mat,pos);o.scale.set(...scale);return o;}
function limb(T,parent,mat,a,b,r1,r2){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=new T.Vector3().subVectors(B,A);const o=mesh(T,parent,new T.CylinderGeometry(r2,r1,d.length(),10,1),mat,A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
function makeMaterials(T,rand,role){
 const skin=[0xc78e68,0xd5a17a,0xb97855,0xe0b28a][Math.floor(rand()*4)];
 const cloth=role==="guard"?0x394e64:role==="farmer"?0x65784a:role==="blacksmith"?0x4b4c50:role==="merchant"?0x7b4e43:role==="builder"?0x876b42:role==="miller"?0x9a8b68:0x536b78;
 return {skin:material(T,skin),cloth:material(T,cloth),cloth2:material(T,role==="guard"?0x273747:0x3c4b4b),leather:material(T,0x51382b),dark:material(T,0x282522),hair:material(T,[0x34251e,0x5a3825,0x92704a,0x252326][Math.floor(rand()*4)]),metal:material(T,0x777e7d,.32,.75),eye:material(T,0x211d19,.3),white:material(T,0xe5ded0),accent:material(T,role==="guard"?0xb18a4d:0xb38a55),sole:material(T,0x292522),tool:material(T,role==="blacksmith"?0x777d7e:0x765238)};
}
function addBoot(T,parent,M,x,z){const g=new T.Group();g.position.set(x,.16,z);parent.add(g);mesh(T,g,new T.BoxGeometry(.23,.2,.38),M.sole,[0,0,.045]);mesh(T,g,new T.BoxGeometry(.22,.08,.28),M.leather,[0,.12,0]);return g;}
function addHead(T,parent,M,rand){
 const h=new T.Group();h.position.y=1.48;parent.add(h);
 sphere(T,h,M.skin,[0,.19,0],[.22,.27,.205],20);
 // ears, nose, jaw and readable facial features
 for(const s of [-1,1])sphere(T,h,M.skin,[s*.218,.18,0],[.055,.085,.065],10);
 sphere(T,h,M.skin,[0,.12,.195],[.045,.075,.055],10);
 for(const s of [-1,1]){sphere(T,h,M.white,[s*.083,.235,.174],[.047,.034,.025],10);sphere(T,h,M.eye,[s*.083,.235,.196],[.018,.024,.012],8);}
 const brow=materialFrom(M.dark);for(const s of [-1,1])mesh(T,h,new T.BoxGeometry(.085,.018,.025),brow,[s*.083,.285,.18],[0,0,s*-.08]);
 // hair cap and side locks
 sphere(T,h,M.hair,[0,.36,-.012],[.23,.16,.215],16);
 for(const s of [-1,1])sphere(T,h,M.hair,[s*.19,.22,-.015],[.06,.16,.09],10);
 if(rand()>.42)sphere(T,h,M.hair,[0,.025,.17],[.12,.075,.07],10); // short beard
 return h;
}
function materialFrom(m){return m;}
function addTool(T,root,M,role){
 const g=new T.Group();g.position.set(.35,.9,.03);root.add(g);
 if(role==="farmer"){mesh(T,g,new T.CylinderGeometry(.025,.035,.68,8),M.tool,[0,-.08,0]);mesh(T,g,new T.BoxGeometry(.28,.055,.12),M.metal,[.08,-.39,0],[0,0,-.3]);}
 else if(role==="woodcutter"||role==="builder"){mesh(T,g,new T.CylinderGeometry(.025,.035,.7,8),M.tool,[0,-.06,0]);mesh(T,g,new T.BoxGeometry(.16,.28,.1),M.metal,[0,.31,0],[0,0,-.3]);}
 else if(role==="guard"){mesh(T,g,new T.CylinderGeometry(.025,.025,.7,8),M.leather,[0,-.05,0]);mesh(T,g,new T.BoxGeometry(.28,.38,.07),M.metal,[.02,.37,0]);}
 else if(role==="blacksmith"){mesh(T,g,new T.CylinderGeometry(.025,.035,.55,8),M.tool,[0,-.05,0]);mesh(T,g,new T.BoxGeometry(.32,.12,.12),M.metal,[.02,.25,0]);}\n else if(role==="miller"){mesh(T,g,new T.CylinderGeometry(.025,.03,.5,8),M.tool,[0,-.05,0]);mesh(T,g,new T.BoxGeometry(.22,.16,.18),M.accent,[.03,.22,0]);}
 else {mesh(T,g,new T.BoxGeometry(.34,.28,.22),M.leather,[0,-.12,0]);}
 return g;
}
export function createVillager(T,{role="villager",seed=1,name="Житель",position=[0,0,0],scale=1}={}){
 if(!NPC_ROLES.includes(role))role="villager";const rand=seeded(seed),M=makeMaterials(T,rand,role),root=new T.Group();root.position.set(...position);root.scale.setScalar(scale);root.userData.npc={role,name,seed,phase:rand()*Math.PI*2,walk:0,action:"idle",speed:0,heading:0,home:null,target:null,health:100};
 const rig=new T.Group();root.add(rig);
 // legs: hip pivots allow convincing alternating gait
 const legs=[],arms=[];
 for(const side of [-1,1]){
  const hip=new T.Group();hip.position.set(side*.105,.77,0);rig.add(hip);
  mesh(T,hip,new T.CapsuleGeometry(.075,.35,4,8),M.cloth,[0,-.23,0]);
  const knee=new T.Group();knee.position.set(0,-.43,0);hip.add(knee);
  mesh(T,knee,new T.CapsuleGeometry(.061,.32,4,8),M.cloth2,[0,-.19,0]);
  addBoot(T,knee,M,0,.02);legs.push({hip,knee,side});
  const shoulder=new T.Group();shoulder.position.set(side*.235,1.22,0);rig.add(shoulder);
  mesh(T,shoulder,new T.CapsuleGeometry(.075,.31,4,8),M.cloth,[0,-.17,0],[0,0,side*-.12]);
  const elbow=new T.Group();elbow.position.set(0,-.34,0);shoulder.add(elbow);
  mesh(T,elbow,new T.CapsuleGeometry(.052,.27,4,8),M.cloth2,[0,-.15,0]);
  sphere(T,elbow,M.skin,[0,-.3,.005],[.065,.07,.065],10);
  arms.push({shoulder,elbow,side});
 }
 // torso, shoulders, tunic layers and belt
 const torso=new T.Group();torso.position.y=.78;rig.add(torso);
 mesh(T,torso,new T.CapsuleGeometry(.235,.52,5,12),M.cloth,[0,.25,0]);
 mesh(T,torso,new T.BoxGeometry(.43,.11,.29),M.cloth2,[0,.12,.015]);
 mesh(T,torso,new T.BoxGeometry(.34,.07,.3),M.leather,[0,-.015,.01]);
 mesh(T,torso,new T.BoxGeometry(.09,.08,.035),M.accent,[0,-.015,.17]);
 // collar and shoulder pads for guards / leather apron for trades
 mesh(T,torso,new T.TorusGeometry(.105,.025,6,14),M.accent,[0,.48,0]);
 if(role==="guard"){for(const s of [-1,1])mesh(T,torso,new T.SphereGeometry(.12,10,8),M.metal,[s*.23,.43,0]);mesh(T,torso,new T.BoxGeometry(.3,.4,.055),M.leather,[0,.22,.17]);}
 if(role==="blacksmith"||role==="builder")mesh(T,torso,new T.BoxGeometry(.31,.38,.045),M.leather,[0,.22,.17]);
 if(role==="merchant"){mesh(T,torso,new T.BoxGeometry(.11,.42,.045),M.accent,[0,.27,.17]);}
 const head=addHead(T,rig,M,rand);
 // profession-specific headwear
 if(role==="farmer")mesh(T,head,new T.CylinderGeometry(.25,.25,.045,16),M.accent,[0,.39,0]);
 if(role==="guard"){mesh(T,head,new T.CylinderGeometry(.21,.17,.22,12),M.metal,[0,.43,0]);mesh(T,head,new T.BoxGeometry(.3,.045,.26),M.accent,[0,.34,.015]);}
 if(role==="builder"||role==="blacksmith"||role==="miller")mesh(T,head,new T.SphereGeometry(.25,12,8,0,Math.PI*2,0,Math.PI/2),M.accent,[0,.38,0]);
 const tool=addTool(T,root,M,role);
 // shadow disk, belt pouch, visible small details
 sphere(T,root,material(T,0x18221e),[0,.025,0],[.25,.025,.19],12);
 mesh(T,rig,new T.BoxGeometry(.12,.15,.1),M.leather,[-.2,.72,.12]);
 root.userData.rig={rig,torso,head,legs,arms,tool,M};return root;
}
export function updateVillager(npc,delta,time,command={}){
 if(!npc?.userData?.rig)return;const d=clamp(delta,0,.05),u=npc.userData.npc,r=npc.userData.rig;
 const action=command.action||u.action||"idle";u.action=action;
 const moving=action==="walk"||action==="carry"||action==="travel";
 const phase=time* (moving?8.5:2.1)+u.phase;
 const amp=moving?.62:action==="work"?.16:.035;
 r.legs.forEach(({hip,knee,side})=>{const swing=Math.sin(phase+ (side===1?Math.PI:0))*amp;hip.rotation.x=swing;knee.rotation.x=Math.max(0,-swing)*1.25;});
 r.arms.forEach(({shoulder,elbow,side})=>{
  const offset=side===1?Math.PI:0;
  if(action==="work"){shoulder.rotation.x=-.9+Math.sin(phase*1.7+offset)*.65;shoulder.rotation.z=side*.16;elbow.rotation.x=-.65+Math.max(0,Math.sin(phase*1.7+offset))*.5;}
  else if(action==="talk"){shoulder.rotation.x=-.22+Math.sin(phase*.8+offset)*.12;shoulder.rotation.z=side*(.35+Math.sin(phase+offset)*.18);elbow.rotation.x=-.55;}
  else if(action==="carry"){shoulder.rotation.x=-.42;shoulder.rotation.z=side*.12;elbow.rotation.x=-.9;}
  else{shoulder.rotation.x=moving?-Math.sin(phase+offset)*.52:Math.sin(phase+offset)*.035;shoulder.rotation.z=side*.04;elbow.rotation.x=moving?-.12:0;}
 });
 r.torso.position.y=.78+(moving?Math.abs(Math.sin(phase))*.035:Math.sin(phase)*.008);
 r.torso.rotation.z=action==="work"?Math.sin(phase*1.7)*.09:0;
 r.head.rotation.y=command.lookAt!==undefined?clamp(command.lookAt,-.7,.7):Math.sin(time*.7+u.phase)*.12;
 r.head.rotation.x=action==="work"?.12:Math.sin(time*.9+u.phase)*.025;
 r.tool.visible=["farmer","woodcutter","builder","guard","blacksmith","miller"].includes(u.role);
 if(action==="work"&&r.tool.visible){r.tool.rotation.x=Math.sin(phase*1.7)*.35;r.tool.rotation.z=Math.sin(phase*1.7)*.15;}else{r.tool.rotation.set(0,0,0);}
 if(command.heading!==undefined)u.heading=command.heading;
 npc.rotation.y=lerp(npc.rotation.y,u.heading,Math.min(1,d*5));
 if(command.position){npc.position.lerp(new npc.position.constructor(...command.position),Math.min(1,d*(command.moveSpeed||2.2))); }
 if(command.target){const dx=command.target[0]-npc.position.x,dz=command.target[2]-npc.position.z,dist=Math.hypot(dx,dz);if(dist>.18){u.heading=Math.atan2(dx,dz);npc.position.x+=dx/dist*d*(command.moveSpeed||1.1);npc.position.z+=dz/dist*d*(command.moveSpeed||1.1);}}
}
export function createVillageNPCs(T,{count=12,seed=2026,radius=8}={}){
 const rand=seeded(seed),group=new T.Group(),roles=["farmer","woodcutter","blacksmith","guard","merchant","builder","villager"];
 for(let i=0;i<count;i++){const a=rand()*Math.PI*2,r=2+rand()*radius,role=roles[i%roles.length];const npc=createVillager(T,{role,seed:seed+i*17,name:"Житель "+(i+1),position:[Math.cos(a)*r,0,Math.sin(a)*r]});npc.userData.npc.phase=rand()*Math.PI*2;group.add(npc);}
 return group;
}
