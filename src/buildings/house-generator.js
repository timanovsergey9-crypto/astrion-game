// ASTRION — procedural architectural house kit
// Three.js is injected by the caller. Geometry is real mesh geometry, not voxel blocks.
export const HOUSE_STYLES = Object.freeze(["timber-cottage","stone-cottage","half-timbered","merchant-house","brick-townhouse","industrial-row"]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(seed){let s=(seed>>>0)||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function mat(T,color,roughness=.82,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness});}
function addBox(T,g,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function addCylinder(T,g,m,x,y,z,r1,r2,h,segments=8,rx=0,rz=0){const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,segments),m);o.position.set(x,y,z);o.rotation.x=rx;o.rotation.z=rz;o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function addGable(T,g,m,x,y,z,w,h,d){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const geo=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.025,bevelThickness:.025});const o=new T.Mesh(geo,m);o.position.set(x,y,z-d/2);o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function addRoof(T,g,m,x,y,z,w,d,ridgeH,trim,overhang=.72){
 const run=w/2+overhang,rise=ridgeH,len=Math.hypot(run,rise),angle=Math.atan2(rise,run),roofDepth=d+overhang*1.5;
 for(const side of [-1,1]){
  const panel=addBox(T,g,m,x+side*run/2,y+rise/2,z,len,.22,roofDepth,0,0,-side*angle);
  panel.receiveShadow=true;
  // Thick timber fascia follows each sloping gable edge.
  for(const endZ of [-1,1]){
   const fascia=addBox(T,g,trim||m,x+side*run/2,y+rise/2,z+endZ*roofDepth/2,len+.12,.22,.2,0,0,-side*angle);
   fascia.castShadow=true;
  }
  // Eaves: a continuous beam under the lower edge.
  addBox(T,g,MATERIAL_ROOF_TRIM||m,x+side*run,y+.02,z, .22,.32,roofDepth+.12);
  // Exposed rafters make the roof edge read as a built structure.
  for(let k=0;k<7;k++){
   const rz=z-roofDepth/2+.18+k*(roofDepth-.36)/6;
   addBox(T,g,MATERIAL_ROOF_TRIM||m,x+side*run/2,y+rise/2-.16,rz,len+.04,.16,.14,0,0,-side*angle);
  }
 }
 // Ridge beam and a raised ridge cap, both running along the roof length.
 addBox(T,g,MATERIAL_ROOF_TRIM||m,x,y+rise+.08,z,.24,.25,roofDepth+.18);
 return {run,len,angle,ridgeH:rise,depth:roofDepth};
}
function addRoofTiles(T,g,M,x,y,z,w,d,roof){
 const rows=7,cols=Math.max(7,Math.round(roof.depth/.48));
 const tileMat=[M.roof,M.roofAlt,M.roof,M.roof].map((m)=>m);
 for(const side of [-1,1]){
  for(let r=0;r<rows;r++){
   const u=(r+.5)/rows;
   for(let col=0;col<cols;col++){
    const v=(col+.5)/cols;
    const px=x+side*(roof.run*u);
    const py=y+roof.ridgeH*(1-u)+.16;
    const pz=z+(v-.5)*roof.depth;
    const tile=addBox(T,g,tileMat[(r+col)%tileMat.length],px,py,pz,roof.len/rows*1.16,.085,roof.depth/cols*.94,0,0,-side*roof.angle);
    tile.castShadow=true;tile.receiveShadow=true;
   }
  }
  // Decorative bargeboard at both triangular ends.
  for(const endZ of [-1,1]){
   addBox(T,g,M.woodDark,x+side*roof.run/2,y+roof.ridgeH/2,z+endZ*(roof.depth/2+.08),roof.len+.2,.2,.16,0,0,-side*roof.angle);
  }
 }
 // Segmented ridge caps overlap like traditional clay or slate ridge tiles.
 const caps=Math.max(5,Math.round(roof.depth/.48));
 for(let i=0;i<caps;i++){
  const pz=z-roof.depth/2+(i+.5)*roof.depth/caps;
  const cap=addCylinder(T,g,M.roofAlt,x,y+roof.ridgeH+.23,pz,.19,.19,roof.depth/caps*1.12,10,Math.PI/2);
  cap.rotation.set(Math.PI/2,0,0);
 }
}
function addWindow(T,g,M,x,y,z,scale=1,glow=false){const wood=M.trim,glass=glow?M.glow:M.glass;const w=.72*scale,h=.92*scale;addBox(T,g,wood,x,y,z,w+.16*scale,h+.16*scale,.13*scale);addBox(T,g,glass,x,y,z+.08*scale,w-.1*scale,h-.1*scale,.035*scale);addBox(T,g,wood,x,y,z+.11*scale,.055*scale,h,.06*scale);addBox(T,g,wood,x,y,z+.11*scale,w,.055*scale,.06*scale);addBox(T,g,wood,x,y,z+.12*scale,.045*scale,h-.1*scale,.055*scale);addBox(T,g,wood,x,y,z+.12*scale,w-.1*scale,.045*scale,.055*scale);addBox(T,g,M.stone,x,y-h/2-.09*scale,z+.12*scale,w+.22*scale,.12*scale,.22*scale);if(scale>.85){[-1,1].forEach(side=>{addBox(T,g,wood,x+side*(w/2+.11*scale),y,z-.02*scale,.18*scale,h,.10*scale);for(let k=0;k<3;k++)addBox(T,g,M.trim,x+side*(w/2+.11*scale),y-h/2+(k+.5)*h/3,z-.075*scale,.14*scale,.035*scale,.025*scale);});}}
function addDoor(T,g,M,x,y,z,scale=1){const w=.9*scale,h=1.65*scale;addBox(T,g,M.trim,x,y,z,w+.2*scale,h+.22*scale,.18*scale);addBox(T,g,M.wood,x,y,z+.1*scale,w,h,.12*scale);for(let i=0;i<4;i++)addBox(T,g,M.woodLight,x-w*.36*scale+i*w*.24*scale,y,z+.17*scale,.045*scale,h*.88,.035*scale);addBox(T,g,M.woodDark,x,y-h*.28*scale,z+.19*scale,w*.78,.07*scale,.04*scale);addCylinder(T,g,M.metal,x+w*.32*scale,y-.02*scale,z+.23*scale,.045*scale,.045*scale,.08*scale,8,Math.PI/2);addBox(T,g,M.stone,x,y-h/2-.1*scale,z+.18*scale,w+.38*scale,.16*scale,.5*scale);}
function addChimney(T,g,M,x,y,z){addBox(T,g,M.brick,x,y,z,.48,.95,.48);addBox(T,g,M.brickDark,x,y+.5,z,.62,.12,.62);addBox(T,g,M.sooth,x,y+.57,z,.36,.025,.36);}
function addRoofTiles(T,g,M,x,y,z,w,d,roof){const rows=5,cols=Math.max(5,Math.round(d/.42));for(const side of [-1,1])for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const u=(r+.5)/rows,v=(c+.5)/cols;const px=x+side*(roof.run*u),py=y+roof.ridgeH*(1-u)+.13,pz=z+(v-.5)*d;const tile=addBox(T,g,(r+c)%5===0?M.roofAlt:M.roof,px,py,pz,roof.len/rows*.94,.055,d/cols*.88,0,0,-side*roof.angle);tile.position.y=py;}}
function addYard(T,g,M,rand,x,z,wealth=1){const fenceM=M.woodDark;for(let i=0;i<7;i++){const p=-3.2+i*1.05;addBox(T,g,fenceM,x+p,.48,z-3.1,.1,.95,.1);addBox(T,g,fenceM,x+p,.48,z+3.1,.1,.95,.1);}[-2.8,2.8].forEach(p=>{addBox(T,g,fenceM,x-3.2,.48,z+p,.1,.95,.1);addBox(T,g,fenceM,x+3.2,.48,z+p,.1,.95,.1);});[-2.8,2.8].forEach(p=>{addBox(T,g,M.wood,x,.52,z+p,6.2,.1,.12);addBox(T,g,M.wood,x+p,.52,z, .12,.1,6.2);});addBox(T,g,M.path,x,.035,z+3.8,1.4,.07,4.2);addCylinder(T,g,M.stone,x-2.2,.55,z+1.9,.55,.55,.9,12);addCylinder(T,g,M.wood,x-2.2,1.04,z+1.9,.64,.64,.12,12);addBox(T,g,M.wood,x-2.2,1.55,z+1.9,.12,.9,.12);addBox(T,g,M.wood,x-2.2,2,z+1.9,1.2,.12,.12);for(let i=0;i<3;i++){const bx=x+1.6+(rand()-.5)*.8,bz=z+1.5+(rand()-.5)*.8;addCylinder(T,g,M.woodDark,bx,.28+i*.1,bz,.18,.18,.42,8,Math.PI/2); }for(let i=0;i<8;i++){const bx=x+(rand()-.5)*5,bz=z+(rand()-.5)*5;addCylinder(T,g,rand()>.5?M.leaf:M.flower,bx,.22,bz,.18,.12,.36,7); }if(wealth>1){addBox(T,g,M.wood,x+2.6,.7,z-1.6,1.4,1.2,1.3);addBox(T,g,M.roof,x+2.6,1.35,z-1.6,1.6,.12,1.5);addCylinder(T,g,M.metal,x-2.5,.65,z-1.5,.35,.35,.7,12);}}
function surfaceTexture(T,kind,seed){const canvas=document.createElement("canvas");canvas.width=canvas.height=128;const ctx=canvas.getContext("2d"),rand=rng(seed);const palettes={wood:["#63452f","#876044","#a07850"],stone:["#66665e","#89877a","#aaa596"],brick:["#784738","#a55f48","#c17a5d"],roof:["#34383a","#56504b","#75665a"],straw:["#79663a","#a18a4d","#c0a766"]};const p=palettes[kind]||palettes.stone;ctx.fillStyle=p[0];ctx.fillRect(0,0,128,128);if(kind==="wood"){for(let i=0;i<95;i++){ctx.strokeStyle=p[Math.floor(rand()*p.length)];ctx.globalAlpha=.12+rand()*.28;ctx.lineWidth=.4+rand()*2;const y=rand()*128;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(35,y-5,85,y+5,128,y+(rand()-.5)*8);ctx.stroke();}}else if(kind==="brick"){for(let y=0;y<128;y+=20){const off=(Math.floor(y/20)%2)*30;for(let x=-30;x<150;x+=60){ctx.fillStyle=p[Math.floor(rand()*p.length)];ctx.globalAlpha=.85;ctx.fillRect(x+off+1,y+1,57,17);}}}else if(kind==="roof"||kind==="straw"){for(let y=0;y<128;y+=12)for(let x=0;x<128;x+=18){ctx.fillStyle=p[Math.floor(rand()*p.length)];ctx.globalAlpha=.75;ctx.beginPath();ctx.roundRect(x+(y/12%2)*9,y,17,11,3);ctx.fill();}}else{for(let i=0;i<1700;i++){ctx.fillStyle=p[Math.floor(rand()*p.length)];ctx.globalAlpha=.08+rand()*.24;const x=rand()*128,y=rand()*128;ctx.fillRect(x,y,1+rand()*4,1+rand()*4);}}ctx.globalAlpha=1;const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(kind==="wood"?1.5:2,kind==="wood"?1:2);return tex;}
function materials(T,style,seed){const r=rng(seed);const timber=[0x76513a,0x684b39,0x8b6242,0x5d4939][Math.floor(r()*4)];const wood=mat(T,timber),stone=mat(T,0x817d70),brick=mat(T,0x965b43),roof=mat(T,style==="timber-cottage"?0x9a7951:0x514b49),straw=mat(T,0x9b874d);wood.map=surfaceTexture(T,"wood",seed+1);stone.map=surfaceTexture(T,"stone",seed+2);brick.map=surfaceTexture(T,"brick",seed+3);roof.map=surfaceTexture(T,"roof",seed+4);straw.map=surfaceTexture(T,"straw",seed+5);return {stone,stoneDark:mat(T,0x56574f),wood,woodLight:mat(T,0xa77b50),woodDark:mat(T,0x382d27),trim:mat(T,0x3e3027),brick,brickDark:mat(T,0x593b32),roof,roofAlt:mat(T,0x786052),glass:mat(T,0x8bb4bd,.22,.15),glow:new T.MeshStandardMaterial({color:0xffc66f,emissive:0xff8a25,emissiveIntensity:1.2,roughness:.3}),metal:mat(T,0x484b4a,.35,.8),sooth:mat(T,0x252624),path:mat(T,0x8b806b),leaf:mat(T,0x526c42),flower:mat(T,0xa87875),plaster:mat(T,0xc0ad8a),straw};}
export function createHouse(T,{style="timber-cottage",seed=1,stage=5,position=[0,0,0],scale=1,glow=false,yard=true}={}){if(!HOUSE_STYLES.includes(style))style=HOUSE_STYLES[0];const rand=rng(seed),M=materials(T,style,seed),g=new T.Group();g.position.set(...position);g.scale.setScalar(scale);const stoneStyle=["stone-cottage","merchant-house","brick-townhouse","industrial-row"].includes(style),brickStyle=["brick-townhouse","industrial-row"].includes(style),half=style==="half-timbered",industrial=style==="industrial-row",width=style==="merchant-house"?5.8:industrial?6.6:4.8,depth=style==="merchant-house"?5.6:industrial?7:4.5,wallH=industrial?5.4:style==="merchant-house"?5.2:style==="brick-townhouse"?4.8:3.4,levels=industrial?3:style==="brick-townhouse"?2:style==="merchant-house"?2:1,roofH=style==="timber-cottage"?2.5:1.9;const baseY=.35;const progress=clamp(stage,0,5);const visible=(min)=>progress>=min;const ground=mat(T,0x665c4a);addBox(T,g,ground,0,.03,0,9,.12,9);if(!visible(1)){addBox(T,g,M.path,0,.13,0,2.2,.12,2.2);return g;}addBox(T,g,M.stone,0,.25,0,width+.5,.5,depth+.5);if(!visible(2)){for(let i=0;i<8;i++)addBox(T,g,M.stoneDark,(rand()-.5)*width,.52,(rand()-.5)*depth,.6,.18,.5);return g;}const wallMaterial=brickStyle?M.brick:stoneStyle?M.stone:M.wood;const wallTop=baseY+wallH*levels;addBox(T,g,wallMaterial,0,baseY+wallH*levels/2,0,width,wallH*levels,depth);if(!visible(3)){for(let floor=0;floor<levels;floor++){const y=baseY+floor*wallH+wallH*.5;for(let side of [-1,1])addBox(T,g,M.woodDark,side*width*.48,y,0,.16,wallH,.16);addBox(T,g,M.woodDark,0,baseY+floor*wallH,0,width+.1,.18,depth+.1);}return g;}if(levels>1)for(let f=1;f<levels;f++)addBox(T,g,M.woodDark,0,baseY+f*wallH,0,width+.3,.2,depth+.3);if(half){for(let y of [baseY,baseY+wallH,baseY+wallH*2])if(y<=wallTop)addBox(T,g,M.woodDark,0,y,depth/2+.06,width,.17,.14);for(let x of [-width*.42,-width*.14,width*.14,width*.42])addBox(T,g,M.woodDark,x,baseY+wallH/2,depth/2+.08,.16,wallH,.15);}for(let floor=0;floor<levels;floor++){const cy=baseY+floor*wallH+wallH*.58;const n=industrial?4:3;for(let i=0;i<n;i++){const wx=-width*.34+i*(width*.68/(n-1));addWindow(T,g,M,wx,cy,depth/2+.12,industrial?.8:1,glow&&rand()>.35);}}addDoor(T,g,M,style==="merchant-house"?-1.45:0,baseY+.95,depth/2+.15,1);if(style==="merchant-house"){addBox(T,g,M.wood,0,baseY+wallH+.08,depth/2+.65,3,.18,1.25);for(let i=-1;i<=1;i++)addBox(T,g,M.woodDark,i*.9,baseY+wallH+.45,depth/2+1.1,.12,.8,.12);}if(industrial){for(let x of [-2.4,2.4])addBox(T,g,M.stone,x,wallTop-.2,depth/2+.1,.5,.5,.5);}addGable(T,g,brickStyle?M.brick:wallMaterial,0,wallTop,0,width,roofH,depth);const roof=addRoof(T,g,M.roof,0,wallTop+roofH,0,width,depth,roofH+.15,M.woodDark,.72);addRoofTiles(T,g,M,0,wallTop,0,width,depth,roof);addBox(T,g,M.woodDark,0,wallTop+roofH+.12,0,width+.95,.18,.2);addChimney(T,g,M,width*.28,wallTop+roofH*.55,-depth*.18);for(let side of [-1,1]){addBox(T,g,M.woodDark,side*(width/2+.35),wallTop+roofH/2,0,.16,roofH,depth+.9,0,0,-side*roof.angle);}if(visible(4)){for(let side of [-1,1]){addBox(T,g,M.stoneDark,side*(width/2+.05),baseY+.12,0,.18,.24,depth+.35);addBox(T,g,M.stoneDark,0,baseY+.12,side*(depth/2+.05),width+.35,.24,.18);}if(levels>1){addBox(T,g,M.wood,0,baseY+wallH*1.15,depth/2+.7,width*.62,.18,1.35);for(let i=-2;i<=2;i++)addBox(T,g,M.woodDark,i*.55,baseY+wallH*.9,depth/2+1.2,.12,.8,.12);}if(yard)addYard(T,g,M,rand,0,0,style==="merchant-house"?2:1);}if(visible(5)){for(let i=0;i<3;i++)addBox(T,g,M.woodDark,-width/2-.15+i*.15,baseY+wallH*.3,-depth/2-.1,.08,.08,depth*.7);}return g;}
export function createSettlement(T,{seed=42,glow=true}={}){const root=new T.Group();const entries=[["timber-cottage",-8,0,11],["stone-cottage",0,0,22],["half-timbered",8,0,33],["merchant-house",0,-10,44],["brick-townhouse",10,-11,55],["industrial-row",-10,-11,66]];for(const [style,x,z,s] of entries)root.add(createHouse(T,{style,seed:seed+s,stage:5,position:[x,0,z],glow,yard:true,scale:style==="industrial-row"?.9:1}));return root;}
