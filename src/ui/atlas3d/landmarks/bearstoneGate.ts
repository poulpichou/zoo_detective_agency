import {part,type Landmark,type Part} from './types';
import {archPanel,banner,pillar,stairs,disk,roof} from './kit';
import {cliff,tree} from '../regions/kit';
import {Mesh,rgb} from '../mesh';
import {MAT} from '../architectureMaterials';
// Scale-independent carved knight: stone helmet, round ears, muzzle, layered armour, shield.
function knight(m:Mesh,x:number,y:number,z:number,s:number,variant=0){
 const stone=0xd1c8b0,shade=0x89806d,edge=0xe5dbc3;
 m.box(x,y-.04*s,z,1.05*s,.19*s,.62*s,shade,MAT.carvedStone);
 for(const d of [-1,1]){m.box(x+d*.22*s,y+.11*s,z,.34*s,.51*s,.39*s,stone,MAT.carvedStone);m.ellipsoid(x+d*.29*s,y+.68*s,z+.04*s,.19*s,.16*s,.21*s,edge,7,3,undefined,MAT.carvedStone)}
 m.ellipsoid(x,y+1.03*s,z,.49*s,.50*s,.32*s,stone,10,5,undefined,MAT.carvedStone);
 m.box(x,y+.94*s,z+.29*s,.71*s,.13*s,.08*s,shade,MAT.carvedStone);
 m.ellipsoid(x,y+1.71*s,z,.43*s,.37*s,.35*s,edge,10,5,undefined,MAT.carvedStone);
 for(const d of [-1,1]){m.ellipsoid(x+d*.31*s,y+2.00*s,z+.04*s,.18*s,.19*s,.15*s,stone,7,3,undefined,MAT.carvedStone);m.ellipsoid(x+d*.50*s,y+1.12*s,z,.17*s,.31*s,.16*s,stone,7,4,undefined,MAT.carvedStone)}
 m.ellipsoid(x,y+1.63*s,z+.29*s,.29*s,.17*s,.145*s,edge,8,4,undefined,MAT.carvedStone);
 m.box(x,y+1.84*s,z+.30*s,.64*s,.09*s,.15*s,shade,MAT.carvedStone);
 for(const d of [-1,1])m.ellipsoid(x+d*.15*s,y+1.74*s,z+.38*s,.048*s,.048*s,.026*s,0x625d50,6,3);
 m.ellipsoid(x,y+1.66*s,z+.45*s,.10*s,.06*s,.035*s,0x756b59,6,3);
 const shieldX=x+(variant===1?.31:-.36)*s,shieldY=y+.99*s,front=z+.37*s;
 disk(m,shieldX,shieldY,front,.36*s,shade,MAT.carvedStone,12);disk(m,shieldX,shieldY,front+.012*s,.31*s,edge,MAT.carvedStone,12);
 disk(m,shieldX,shieldY,front+.025*s,.105*s,shade,MAT.carvedStone,10);for(let i=0;i<6;i++){let a=i*Math.PI/3;disk(m,shieldX+Math.cos(a)*.23*s,shieldY+Math.sin(a)*.23*s,front+.025*s,.031*s,shade,MAT.carvedStone,6)}
 const weapon=x+(variant===1?-.55:.54)*s;m.box(weapon,y+.18*s,z+.26*s,.074*s,1.24*s,.065*s,edge,MAT.carvedStone);m.box(weapon,y+.93*s,z+.28*s,.30*s,.075*s,.08*s,shade,MAT.carvedStone);
 if(variant===2)m.ellipsoid(weapon,y+1.46*s,z+.28*s,.19*s,.21*s,.07*s,edge,6,3,undefined,MAT.carvedStone);
}
export const bearstoneGate:Landmark={id:'bearstone-gate',reference:'assets/cities/bearstone-gate.webp',parts:[
 part('carved-cliff',0,.35,m=>{
  // Low stone reliefs at the toe of the native Acropolis escarpment, no freestanding gate.
  for(const [x,z,w,h,d] of [[-1.45,-.65,2.05,1.62,2.3],[0,-.70,2.5,1.88,2.6],[1.45,-.65,2.05,1.62,2.3]] as const)cliff(m,x,-.26,z,w,h,d,0x989583,MAT.cliff);
  for(const [x,scale,variant] of [[-1.28,.61,0],[0,.91,1],[1.28,.61,2]] as const){
   const figure=new Mesh();knight(figure,0,0,0,scale,variant);
   m.append(figure,{x,y:-.16,z:.65,yaw:0,scale:1},p=>[p[0],p[1],.65+(p[2]-.65)*.65]);
  }
 })

]};

// Reference-based five-part Acropolis: central stepped Sun temple, Wise/Protector,
// ancient library and solar observatory. All share the existing raised natural plateau.
const templePart=(...args:Parameters<typeof part>):Part=>({...part(...args),foundationShape:'tapered',groundBlend:true,skirtWidth:.25});
export const acropolis:Landmark={id:'acropolis',reference:'assets/cities/acropolis.webp',parts:[
 templePart('temple-1',0,-.72,m=>{
  for(let i=0;i<4;i++)m.box(0,i*.24,-i*.075,1.51-i*.26,.25,1.14-i*.12,0xe1d3b9,i%2?MAT.carvedStone:MAT.stone);
  m.box(0,.96,-.21,.72,.45,.63,0xe0d2b6,MAT.stone);
  m.box(0,1.41,-.21,.82,.10,.71,0xbbae8c,MAT.carvedStone);
  archPanel(m,0,.33,.58,.47,.59,0x745e3d,0xdacaac,MAT.carvedStone,.07);
  disk(m,0,1.04,.27,.22,0xd9ae53,MAT.brass,12);
  for(let i=0;i<8;i++){const a=i*Math.PI/4,r=.245;const x=r*Math.cos(a),y=1.04+r*Math.sin(a);disk(m,x,y,.278,.035,0xe2b95a,MAT.brass,5)}
  stairs(m,0,.62,.70,.69,.34,5);
  for(const d of [-1,1])banner(m,d*.51,.43,.50,.17,.40,0x54844c);
 },[1.56,1.82],0xb8ac90),
 ...([-1,1] as const).map((side,i)=>templePart('temple-'+(i+2),side*1.40,-.55,m=>{
  m.box(0,0,0,.91,.14,.87,0xb4a98e,MAT.paving);
  m.box(0,.14,-.10,.73,.73,.65,0xdcd0b4,MAT.stone);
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
 templePart('temple-4',-.91,.94,m=>{
  // Ancient Library is the rounded, vaulted foreground portal.
  m.cone(0,0,0,.52,.60,0xdad0b9,12,.52,MAT.stone);
  m.cone(0,.60,0,.59,.12,0xcac0a3,12,.53,MAT.carvedStone);
  archPanel(m,0,.05,.49,.46,.53,0x69533d,0xd1c5a7,MAT.carvedStone,.08);
  stairs(m,0,.52,.53,.31,.11,3);
 },[1.18,1.15],0xb8ac90,-4),
 templePart('temple-5',.91,.94,m=>{
  // Round solar observatory with a brass sundial and a green standard.
  m.cone(0,0,0,.53,.53,0xd9cdb4,12,.53,MAT.stone);
  m.cone(0,.53,0,.58,.12,0xcfc4a6,12,.55,MAT.carvedStone);
  m.tri([-.15,.66,-.10],[.18,.66,.11],[.18,1.09,.11],rgb(0xc4a14c),MAT.brass,true);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const x=.39*Math.cos(a),z=.39*Math.sin(a);m.box(x,.65,z,.055,.025,.055,0xb5934d,MAT.brass)}
  archPanel(m,0,.02,.51,.25,.39,0x6a604a,0xcfc4a6,MAT.carvedStone,.04);banner(m,.32,.21,.46,.17,.29,0x54844c);
 },[1.15,1.13],0xb8ac90,5)
]};
