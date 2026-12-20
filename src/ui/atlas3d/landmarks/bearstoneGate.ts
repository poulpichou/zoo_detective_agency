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

// Five temples on the same continuous terrain as Bearstone Gate, individually movable.
export const acropolis:Landmark={id:'acropolis',reference:'doc/world-consolidation.md',parts:[
 ...([[0,-.62,1.15],[-1.36,-.54,.84],[1.36,-.54,.84],[-.84,.70,.76],[.84,.70,.76]] as const).map(([x,z,s],i)=>part('temple-'+(i+1),x,z,m=>{
  m.box(0,0,0,1.08*s,.14*s,.91*s,0xb5ad91,MAT.paving);
  m.box(0,.15*s,-.03*s,.74*s,.79*s,.63*s,0xc6bda2,MAT.stone);
  for(const d of [-1,1])pillar(m,d*.39*s,.13*s,.38*s,.11*s,.84*s,0xd1c8ae);
  archPanel(m,0,.19*s,.31*s,.28*s,.54*s,0x615e51,0xc4b89b,MAT.carvedStone,.06*s);
  m.box(0,.95*s,0,1.05*s,.13*s,.85*s,0xc0b69a,MAT.stone);
  m.cone(0,1.08*s,0,.64*s,.43*s,0xbaad8e,4,.12*s,MAT.carvedStone);
  stairs(m,0,.52*s,.49*s,.30*s,.14*s,3);
 },[1.15*s,1.25*s],0xb8ac90,i%2?7:-7))
]};
