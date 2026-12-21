import {mainStreet,district,squirrelPark} from '../landmarks/grandCentral';
import {musicTown} from '../landmarks/musicTown';
import {woodwork,freiroom,sneakerCity,honeyHollow,kangarooSprings} from '../landmarks/valley';
import {region,node} from './types';
import {Mesh,rgb,STRIDE} from '../mesh';
import {frontBar} from '../landmarks/kit';
import {MAT} from '../architectureMaterials';
export const valley=region('valley',[
 node('music-town',-.4,-5.15,3.3),node('woodwork',-7,-.4,1.9),node('freiroom',1.1,2.5,1.7),node('sneaker-city',-5.8,5.3,2.3),node('honey-hollow',7.0,5.0,1.9),node('kangaroo-springs',8,-3.7,1.9)
],m=>{
 // Shared terrain-aware groves supply the Valley vegetation.
},undefined,[musicTown,woodwork,freiroom,sneakerCity,honeyHollow,kangarooSprings]);
export const capital=region('grand-central',[
 node('zootown',-4.7,0,3.8),node('main-street',-.1,-.7,4.2),node('squirrel-park',-1.96,-4.8,2.2)
],m=>{
 // Simple low city blocks on the outside of the two urban cores, never in the northern park.
 for(const [x,z,w,h,d] of [[-7.20,-.85,.72,.87,.80],[-7.25,.38,.77,1.10,.79],[-6.98,1.48,.70,.75,.80],[4.45,-1.45,.80,1.30,.84],[4.75,-.35,.86,.97,.86],[4.65,.86,.75,1.23,.79],[3.45,1.92,.78,.91,.72],[2.32,1.98,.78,.68,.65],[.97,1.98,.71,.78,.70]] as const){
  m.box(x,0,z,w,h,d,0xb8b0a0,MAT.stone);m.box(x,h,z,w*1.03,.11,d*1.03,0x8c8e88,MAT.plaster);
 }
 // Bridge is a separate fixed regional component, not rotated with District.
 const base=new Mesh();
 const deck=.48,span=3.50,half=.47;
 base.box(0,deck-.13,0,span,.13,half*2,0xa78c6c,MAT.timber);
 for(const s of [-1,1]){
  base.quad([s*span/2,deck,-half],[s*span/2,deck,half],[s*2.12,.02,half],[s*2.12,.02,-half],rgb(0xb59669),MAT.paving);
  // Twin masonry towers, pointed Gothic arches and main suspension cables.
  const x=s*1.32;
  for(const z of [-.52,.52]){base.box(x,-.56,z,.31,3.06,.29,0xc3b59f,MAT.stone);base.box(x,2.50,z,.39,.14,.37,0xd1c3ad,MAT.stone);base.cone(x,2.64,z,.24,.35,0x9e9987,4,0,MAT.stone)}
  base.box(x,2.24,0,.35,.16,1.2,0xcfc1a8,MAT.stone);
  for(const side of [-1,1])frontBar(base,[x,1.56,side*.50],[x,2.20,0],.12,0xc3b59f,MAT.stone);
 }
 for(const z of [-.52,.52]){
  for(let i=0;i<12;i++){const a=-1+i/6,b=a+1/6,ax=a*1.32,bx=b*1.32,y=.75+1.78*a*a,v=.75+1.78*b*b;
   frontBar(base,[ax,y,z],[bx,v,z],.045,0x8e7051,MAT.brass);base.box(ax,deck,z,.026,y-deck,.026,0x8e7051,MAT.metal)}
  for(const s of [-1,1])frontBar(base,[s*1.32,2.53,z],[s*2.12,.34,z],.045,0x8e7051,MAT.brass);
  base.box(0,deck+.06,z,span,.055,.055,0x78674f,MAT.metal);
 }
 m.append(base,{x:-1.96296,y:0,z:-.148148,yaw:0,scale:1});
 for(let i=0;i<m.data.length;i+=STRIDE)if(m.data[i+8]===MAT.stone){m.data[i+6]*=2.5;m.data[i+7]*=2.5}
},undefined,[district,mainStreet,squirrelPark]);
