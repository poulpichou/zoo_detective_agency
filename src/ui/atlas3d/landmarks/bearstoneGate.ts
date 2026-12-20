import {part,type Landmark} from './types';
import {archPanel,banner,pillar,stairs,disk,roof} from './kit';
import {cliff,tree} from '../regions/kit';
import type {Vec3} from '../math';
import {Mesh,rgb} from '../mesh';
import {MAT} from '../architectureMaterials';
// Scale-independent carved knight: stone helmet, round ears, muzzle, layered armour, shield.
function knight(m:Mesh,x:number,y:number,z:number,s:number,variant=0){
 const stone=0xb6ae98,shade=0x8b8879,edge=0xc7bea8;
 m.box(x,y-.04*s,z,1.05*s,.19*s,.62*s,shade,MAT.plaster);
 for(const d of [-1,1]){m.box(x+d*.22*s,y+.11*s,z,.34*s,.51*s,.39*s,stone,MAT.plaster);m.ellipsoid(x+d*.29*s,y+.68*s,z+.04*s,.19*s,.16*s,.21*s,edge,7,3,undefined,MAT.plaster)}
 m.ellipsoid(x,y+1.03*s,z,.49*s,.50*s,.32*s,stone,10,5,undefined,MAT.plaster);
 m.box(x,y+.94*s,z+.29*s,.71*s,.13*s,.08*s,shade,MAT.plaster);
 m.ellipsoid(x,y+1.71*s,z,.38*s,.34*s,.33*s,edge,10,5,undefined,MAT.plaster);
 for(const d of [-1,1]){m.ellipsoid(x+d*.27*s,y+1.96*s,z,.135*s,.15*s,.12*s,stone,7,3,undefined,MAT.plaster);m.ellipsoid(x+d*.50*s,y+1.12*s,z,.17*s,.31*s,.16*s,stone,7,4,undefined,MAT.plaster)}
 m.ellipsoid(x,y+1.63*s,z+.29*s,.255*s,.15*s,.115*s,edge,8,4,undefined,MAT.plaster);
 m.box(x,y+1.84*s,z+.30*s,.64*s,.09*s,.15*s,shade,MAT.plaster);
 for(const d of [-1,1])m.ellipsoid(x+d*.13*s,y+1.74*s,z+.32*s,.037*s,.038*s,.026*s,0x625d50,6,3);
 m.ellipsoid(x,y+1.66*s,z+.40*s,.08*s,.05*s,.035*s,0x756b59,6,3);
 const shieldX=x+(variant===1?.31:-.36)*s,shieldY=y+.99*s,front=z+.37*s;
 disk(m,shieldX,shieldY,front,.36*s,shade,MAT.carvedStone,12);disk(m,shieldX,shieldY,front+.012*s,.31*s,edge,MAT.carvedStone,12);
 disk(m,shieldX,shieldY,front+.025*s,.105*s,shade,MAT.carvedStone,10);for(let i=0;i<6;i++){let a=i*Math.PI/3;disk(m,shieldX+Math.cos(a)*.23*s,shieldY+Math.sin(a)*.23*s,front+.025*s,.031*s,shade,MAT.carvedStone,6)}
 const weapon=x+(variant===1?-.55:.54)*s;m.box(weapon,y+.18*s,z+.26*s,.074*s,1.24*s,.065*s,edge,MAT.carvedStone);m.box(weapon,y+.93*s,z+.28*s,.30*s,.075*s,.08*s,shade,MAT.carvedStone);
 if(variant===2)m.ellipsoid(weapon,y+1.46*s,z+.28*s,.19*s,.21*s,.07*s,edge,6,3,undefined,MAT.carvedStone);
}
export const bearstoneGate:Landmark={id:'bearstone-gate',reference:'assets/cities/bearstone-gate.webp',parts:[
 part('carved-cliff',0,-.79,m=>{
  // Open rock portal: sides and lintel are volumetric, with a real passage between them.
  for(const [x,z,w,h,d,c] of [[-1.8,-.26,1.9,2.65,1.85,0x999a85],[1.8,-.26,1.9,2.65,1.85,0xa69e86],[-1.08,-.52,1.10,2.90,2.0,0xaaa68e],[1.08,-.52,1.10,2.90,2.0,0x9e9c85]] as const)cliff(m,x,0,z,w,h,d,c,MAT.cliff);
  const r=.65,top=.83;
  for(let i=0;i<10;i++){const a=i*Math.PI/10,b=(i+1)*Math.PI/10,pt=(t:number,rr:number,z:number):Vec3=>[rr*Math.cos(t),top+rr*Math.sin(t),z];
   const tint=rgb(i%2?0xb0aa91:0xa49e88);m.quad(pt(a,r,.87),pt(a,r+.36,.74),pt(b,r+.36,.74),pt(b,r,.87),tint,MAT.cliff);m.quad(pt(a,r,.87),pt(b,r,.87),pt(b,r,-.88),pt(a,r,-.88),rgb(0x817c6a),MAT.cliff);
  }
  m.box(0,1.49,-.35,1.72,.58,2.20,0xaaa18b,MAT.cliff);
  for(const d of [-1,1])m.box(d*.79,0,.02,.28,.91,1.80,0xa6a089,MAT.cliff);
  // Steps begin in the actual aperture and climb towards the shared Acropolis plateau.
  stairs(m,0,-3.4,1.20,4.20,.72,12);
  knight(m,0,1.84,.39,1.25,1);knight(m,-1.31,.73,.48,.78,0);knight(m,1.31,.73,.48,.78,2);
  for(const d of [-1,1]){pillar(m,d*.96,0,.91,.18,1.17,0xb9af93);banner(m,d*.96,.56,1.02,.23,.46,0x49835a)}

 },[5.00,2.13],0xa39c85),
 part('sacred-stairway',0,.85,m=>{
  stairs(m,0,-.42,1.55,1.16,.27,7);
  // Gold-lit stone braziers, paw-mark plaza, and short carved posts.
  m.box(0,.015,.77,1.95,.07,.85,0xc6b99d,13);
  m.ellipsoid(0,.099,.77,.21,.025,.16,0x877c66,10,3,undefined,9);
  for(let i=0;i<4;i++)m.ellipsoid(-.18+i*.12,.10,.94+Math.abs(i-1.5)*-.035,.062,.019,.056,0x877c66,6,3,undefined,9);
  for(const s of [-1,1]){for(const z of [-.10,.54])pillar(m,s*.91,0,z,.13,.33,0xb6aa8e);m.box(s*.91,.28,.22,.12,.10,.76,0xc5b99c,9);m.cone(s*1.03,.02,-.34,.16,.19,0xa59a83,8,.19,9);m.cone(s*1.03,.21,-.34,.20,.13,0x987642,8,.10,MAT.brass);m.cone(s*1.03,.29,-.34,.105,.20,0xe7b45d,7,.022,MAT.brass)}
 },[2.11,1.70],0xb4a78b),
 part('sealed-passage',2.17,.54,m=>{
  cliff(m,0,0,-.18,1.14,1.11,.82,0x999482,MAT.moss);archPanel(m,0,.02,.28,.61,.82,0x575447,0xc3b79b,9,.13);
  for(const [x,y] of [[-.18,.15],[.15,.15],[-.05,.33],[.11,.50]] as const)m.ellipsoid(x,y,.33,.19,.13,.09,0xa69e87,6,3,undefined,9);
 },[1.19,.92],0xa79c81),
 part('stone-garden',-2.15,.94,m=>{
  m.box(0,.02,0,.63,.18,.49,0xb5ad95,9);for(const x of [-.37,.37])pillar(m,x,.0,-.25,.12,.73,0xb9b19a);
  m.box(0,.68,-.25,.90,.10,.13,0xa69573,9);
  for(let i=0;i<3;i++)m.cone(-.25+i*.25,.43,-.20,.07,.16,0xc99c52,7,.10,MAT.brass);
  for(const [x,z] of [[-.45,.32],[.42,.34]])m.ellipsoid(x,.10,z,.19,.11,.14,0x82994e,7,3,0xd09776,0);
 },[1.10,.9],0xa89d83)
]};

// Reference-based five-part Acropolis: central stepped Sun temple, Wise/Protector,
// ancient library and solar observatory. All share the existing raised natural plateau.
export const acropolis:Landmark={id:'acropolis',reference:'assets/cities/acropolis.webp',parts:[
 part('temple-1',0,-.72,m=>{
  for(let i=0;i<4;i++)m.box(0,i*.24,-i*.075,1.51-i*.26,.25,1.14-i*.12,0xc8b89a,i%2?MAT.carvedStone:MAT.stone);
  m.box(0,.96,-.21,.72,.45,.63,0xd0bfa0,MAT.stone);
  m.box(0,1.41,-.21,.82,.10,.71,0xbbae8c,MAT.carvedStone);
  archPanel(m,0,.33,.58,.47,.59,0x745e3d,0xdacaac,MAT.carvedStone,.07);
  disk(m,0,1.04,.27,.22,0xd9ae53,MAT.brass,12);
  for(let i=0;i<8;i++){const a=i*Math.PI/4,r=.245;const x=r*Math.cos(a),y=1.04+r*Math.sin(a);disk(m,x,y,.278,.035,0xe2b95a,MAT.brass,5)}
  stairs(m,0,.62,.70,.69,.34,5);
  for(const d of [-1,1])banner(m,d*.51,.43,.50,.17,.40,0x54844c);
 },[1.56,1.82],0xb8ac90),
 ...([-1,1] as const).map((side,i)=>part('temple-'+(i+2),side*1.40,-.55,m=>{
  m.box(0,0,0,.91,.14,.87,0xb4a98e,MAT.paving);
  m.box(0,.14,-.10,.73,.73,.65,0xc2b496,MAT.stone);
  for(let j=0;j<3;j++)m.box(0,.87+j*.12,-.10,.85-j*.18,.12,.74-j*.15,0xc4b797,MAT.carvedStone);
  archPanel(m,0,.18,.25,.30,.55,0x665c47,0xcac0a4,MAT.carvedStone,.055);
  // Small carved guardian on a raised plinth in front of the side sanctuary.
  m.box(side*.25,.05,.40,.48,.21,.49,0xb6ab90,MAT.carvedStone);
  m.ellipsoid(side*.25,.53,.41,.24,.29,.15,0xc1b79c,7,3,undefined,MAT.carvedStone);
  m.ellipsoid(side*.25,.87,.42,.23,.20,.16,0xc8bfa3,7,3,undefined,MAT.carvedStone);
  for(const d of [-1,1])m.ellipsoid(side*.25+d*.17,.99,.42,.067,.08,.06,0xc8bfa3,5,3,undefined,MAT.carvedStone);
  m.ellipsoid(side*.25,.82,.55,.13,.08,.055,0xd0c7aa,6,3,undefined,MAT.carvedStone);
  disk(m,side*.25,.52,.58,.17,0xac9e80,MAT.carvedStone,9);banner(m,-side*.29,.42,.28,.14,.30,0x54844c);
 },[1.12,1.25],0xb8ac90,side*6)),
 part('temple-4',-.91,.94,m=>{
  // Ancient Library is the rounded, vaulted foreground portal.
  m.cone(0,0,0,.52,.60,0xbfb297,12,.52,MAT.stone);
  m.cone(0,.60,0,.59,.12,0xcac0a3,12,.53,MAT.carvedStone);
  archPanel(m,0,.05,.49,.46,.53,0x69533d,0xd1c5a7,MAT.carvedStone,.08);
  stairs(m,0,.52,.53,.31,.11,3);
 },[1.18,1.15],0xb8ac90,-4),
 part('temple-5',.91,.94,m=>{
  // Round solar observatory with a brass sundial and a green standard.
  m.cone(0,0,0,.53,.53,0xbeb294,12,.53,MAT.stone);
  m.cone(0,.53,0,.58,.12,0xcfc4a6,12,.55,MAT.carvedStone);
  m.tri([-.15,.66,-.10],[.18,.66,.11],[.18,1.09,.11],rgb(0xc4a14c),MAT.brass,true);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const x=.39*Math.cos(a),z=.39*Math.sin(a);m.box(x,.65,z,.055,.025,.055,0xb5934d,MAT.brass)}
  archPanel(m,0,.02,.51,.25,.39,0x6a604a,0xcfc4a6,MAT.carvedStone,.04);banner(m,.32,.21,.46,.17,.29,0x54844c);
 },[1.15,1.13],0xb8ac90,5)
]};
