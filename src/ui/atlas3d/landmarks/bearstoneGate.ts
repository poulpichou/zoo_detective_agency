import {part,type Landmark} from './types';
import {archPanel,banner,pillar,stairs,disk,frontBar} from './kit';
import {cliff,tree} from '../regions/kit';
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
  // Contiguous rock face, five guardian silhouettes (one dominant), arch and relief stonework.
  for(const [x,z,w,h,d,c] of [[-1.80,-.23,1.87,2.65,1.56,0x999a85],[-.68,-.55,2.38,3.15,1.57,0xaaa68e],[.67,-.52,2.19,3.10,1.65,0x9e9c85],[1.85,-.24,1.76,2.66,1.49,0xa69e86]] as const)cliff(m,x,0,z,w,h,d,c,MAT.cliff);
  for(const d of [-1,1])m.box(d*.77,.0,.51,.32,1.32,.61,0xbcb198,9);
  m.box(0,1.34,.15,1.52,.47,.77,0xb4aa92,9);archPanel(m,0,.08,.84,1.20,1.49,0x3c3329,0xbab399,1,.20);
  // Place the carvings within the rock front, not freestanding on top of a box.
  knight(m,0,1.48,.44,1.36,1);knight(m,-1.19,.82,.40,.83,0);knight(m,1.19,.82,.40,.82,2);knight(m,-2.05,.55,.29,.69,2);knight(m,2.05,.55,.29,.69,1);
  for(const d of [-1,1]){pillar(m,d*.92,.0,.87,.22,1.38,0xb9af93);banner(m,d*.92,.70,1.02,.26,.50,0x49835a)}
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
