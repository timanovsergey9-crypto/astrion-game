// ASTRION — detailed timber watermill with animated wheel and visible working interior.
function mat(T,color,roughness=.86,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness});}
function box(T,g,m,x,y,z,w,h,d,rz=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.rotation.z=rz;o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function beam(T,g,m,a,b,r=.09){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=new T.Vector3().subVectors(B,A);const o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function roofPanel(T,g,m,a,b,c){const geo=new T.BufferGeometry();const v=new Float32Array([...a,...b,...c]);geo.setAttribute('position',new T.BufferAttribute(v,3));geo.computeVertexNormals();const mesh=new T.Mesh(geo,m);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);}
export function createWatermill(T,{position=[0,0,0],scale=1,seed=1}={}){
 const root=new T.Group();root.position.set(...position);root.scale.setScalar(scale);const wood=mat(T,0x765238),dark=mat(T,0x3e3025),plank=mat(T,0x9a7048),stone=mat(T,0x77796f),roof=mat(T,0x514b45),roof2=mat(T,0x706052),iron=mat(T,0x555d5d,.35,.8),water=mat(T,0x4c8790,.28,.15),sack=mat(T,0xb6a078),grain=mat(T,0xc3a04d);
 // Stone foundation and raised timber floor.
 box(T,root,stone,0,.24,0,6.6,.48,8.2);box(T,root,dark,0,.55,0,5.8,.18,7.4);
 // Rear and side walls. Front wall is split around a real entrance opening.
 box(T,root,plank,0,2.1,-3.55,5.8,3.1,.22);
 box(T,root,plank,-2.8,2.1,0,.22,3.1,7.3);box(T,root,plank,2.8,2.1,0,.22,3.1,7.3);
 box(T,root,plank,-1.95,2.1,3.55,1.9,3.1,.22);box(T,root,plank,1.95,2.1,3.55,1.9,3.1,.22);
 box(T,root,plank,0,3.52,3.55,2,.28,.22);
 // Timber frame and braces.
 for(const x of [-2.7,-1.35,1.35,2.7]){beam(T,root,dark,[x,.7,3.42],[x,3.55,3.42],.105);beam(T,root,dark,[x,.7,-3.42],[x,3.55,-3.42],.105);}
 for(const z of [-3.35,0,3.35]){beam(T,root,dark,[-2.65,.8,z],[2.65,.8,z],.085);}
 beam(T,root,dark,[-2.65,.8,3.42],[-1.35,3.45,3.42],.07);beam(T,root,dark,[2.65,.8,3.42],[1.35,3.45,3.42],.07);
 // Gable ends and pitched shingle roof.
 const gable=(z)=>{const s=new T.Shape();s.moveTo(-2.9,0);s.lineTo(2.9,0);s.lineTo(0,1.9);s.closePath();const mesh=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false}),plank);mesh.position.set(0,3.62,z-.08);mesh.castShadow=true;root.add(mesh);};gable(-3.55);gable(3.55);
 const ridgeY=5.5,eaveY=3.55,run=3.45,roofLen=Math.hypot(run,ridgeY-eaveY),ang=Math.atan2(ridgeY-eaveY,run);
 for(const side of [-1,1]){const p=box(T,root,roof,side*run/2,(ridgeY+eaveY)/2,0,roofLen,.22,8.2,-side*ang);p.receiveShadow=true;
  for(let row=0;row<8;row++)for(let col=0;col<12;col++){const u=(row+.5)/8,v=(col+.5)/12;box(T,root,(row+col)%4===0?roof2:roof,side*run*u,eaveY+(ridgeY-eaveY)*(1-u)+.13,(v-.5)*8.05,roofLen/8*1.04,.07,8.05/12*.94,-side*ang);}
  box(T,root,dark,side*run,eaveY-.06,0,.18,.28,8.35);
 }
 box(T,root,dark,0,5.55,0,.22,.22,8.35);
 // Door frame and open doorway. No invisible wall across the entrance.
 box(T,root,dark,-.72,1.78,3.69,.13,2.35,.15);box(T,root,dark,.72,1.78,3.69,.13,2.35,.15);box(T,root,dark,0,2.96,3.69,1.55,.14,.15);
 // Open door leaf fixed against the left jamb.
 const door=new T.Group();door.position.set(-.65,.75,3.62);root.add(door);box(T,door,wood,.28,.95,0,.56,1.9,.12);for(let i=0;i<4;i++)box(T,door,plank,.08+i*.13,.95,.07,.035,1.75,.025);
 // Windows with crossbars.
 for(const z of [-1.6])for(const x of [-2.92,2.92]){box(T,root,dark,x,2.45,z,.12,.95,.95);box(T,root,water,x+(x>0?-.07:.07),2.45,z,.04,.72,.72);box(T,root,dark,x+(x>0?-.1:.1),2.45,z,.06,.82,.08);box(T,root,dark,x+(x>0?-.1:.1),2.45,z,.06,.08,.82);}
 // Water wheel outside the right wall: axle, rim, spokes, paddles.
 const wheel=new T.Group();wheel.position.set(3.25,1.52,-.55);wheel.rotation.y=Math.PI/2;root.add(wheel);
 const rim1=new T.Mesh(new T.TorusGeometry(1.48,.105,10,40),dark);rim1.castShadow=true;wheel.add(rim1);
 const rim2=new T.Mesh(new T.TorusGeometry(1.22,.065,8,40),wood);wheel.add(rim2);
 const axle=new T.Mesh(new T.CylinderGeometry(.17,.17,1.25,16),iron);axle.rotation.z=Math.PI/2;wheel.add(axle);
 for(let i=0;i<12;i++){const a=i*Math.PI/6;const spoke=box(T,wheel,wood,Math.cos(a)*.72,Math.sin(a)*.72,0,1.42,.105,.12,-a);spoke.castShadow=true;
  const paddle=box(T,wheel,plank,Math.cos(a)*1.36,Math.sin(a)*1.36,0,.48,.22,.16,-a);paddle.castShadow=true;}
 // Millstone drive and wooden gear train, visible from the open front.
 const gear=new T.Group();gear.position.set(.9,1.35,-1.25);root.add(gear);
 const shaft=new T.Mesh(new T.CylinderGeometry(.09,.09,1.7,12),iron);shaft.rotation.x=Math.PI/2;shaft.position.set(0,.15,-.55);gear.add(shaft);
 const cog=new T.Mesh(new T.TorusGeometry(.62,.085,8,24),dark);cog.position.set(0,.25,-.2);gear.add(cog);
 for(let i=0;i<12;i++){const a=i*Math.PI/6;box(T,gear,wood,Math.cos(a)*.62,.25+Math.sin(a)*.62,-.2,.19,.12,.13,-a);}
 const millstone=new T.Mesh(new T.CylinderGeometry(.72,.76,.38,32),stone);millstone.position.set(0,.62,.25);millstone.castShadow=true;gear.add(millstone);
 const upper=new T.Mesh(new T.CylinderGeometry(.68,.68,.13,32),mat(T,0x96968b));upper.position.set(0,.88,.25);upper.castShadow=true;gear.add(upper);
 // Hopper and grain chute above the stones.
 const hopper=new T.Mesh(new T.CylinderGeometry(.12,.52,.78,4,1,true),wood);hopper.position.set(-1.25,2.4,-.8);hopper.rotation.y=Math.PI/4;root.add(hopper);
 beam(T,root,dark,[-1.25,2.1,-.8],[-1.25,1.35,-.8],.07);
 // Flour sacks, barrels and flour dust / grain pile.
 for(let i=0;i<3;i++){const sackMesh=new T.Mesh(new T.SphereGeometry(.42,12,10),sack);sackMesh.scale.set(.8,1.15,.8);sackMesh.position.set(-1.9+i*.42,.85,-2.2);sackMesh.castShadow=true;root.add(sackMesh);}
 const barrel=new T.Mesh(new T.CylinderGeometry(.32,.36,.78,12),wood);barrel.position.set(2,1,-2.6);root.add(barrel);
 const grainPile=new T.Mesh(new T.SphereGeometry(.24,12,8),grain);grainPile.scale.set(1,.35,.8);grainPile.position.set(-1.4,.8,-1.8);root.add(grainPile);
 // Interior lamp.
 const lamp=new T.PointLight(0xffc77d,1.15,8);lamp.position.set(-1.7,2.7,-1.5);root.add(lamp);
 root.userData.watermill={wheel,gear,door,lamp,seed};return root;
}
export function updateWatermill(mill,delta,time){if(!mill?.userData?.watermill)return;const d=mill.userData.watermill;d.wheel.rotation.z+=Math.min(delta,.05)*.72;d.gear.rotation.z+=Math.min(delta,.05)*.48;d.lamp.intensity=1.05+Math.sin(time*1.8)*.12;}
