import {mainStreet,district,squirrelPark} from '../landmarks/grandCentral';
import {musicTown} from '../landmarks/musicTown';
import {woodwork,freiroom,sneakerCity,honeyHollow,kangarooSprings} from '../landmarks/valley';
import {region,node} from './types';
import {MAT} from '../architectureMaterials';
import {trees} from './kit';
export const valley=region('valley',[
 node('music-town',-.4,-5.15,3.3),node('woodwork',-7,-.4,1.9),node('freiroom',1.1,2.5,1.7),node('sneaker-city',-5.8,5.3,2.3),node('honey-hollow',7.0,5.0,1.9),node('kangaroo-springs',8,-3.7,1.9)
],m=>{
 trees(m,[[-5,-2],[2,-1],[4,5],[5,-5],[8,2],[-4,3]],'round',1.1);
},undefined,[musicTown,woodwork,freiroom,sneakerCity,honeyHollow,kangarooSprings]);
export const capital=region('grand-central',[
 node('zootown',-4.2,0,3.8),node('main-street',-.1,-.7,4.2),node('squirrel-park',-1.96,-4.8,2.2)
],m=>{
 // Simple low city blocks on the outside of the two urban cores, never in the northern park.
 for(const [x,z,w,h,d] of [[-6.15,-.85,.72,.87,.80],[-6.15,.38,.77,1.10,.79],[-5.90,1.48,.70,.75,.80],[4.45,-1.45,.80,1.30,.84],[4.75,-.35,.86,.97,.86],[4.65,.86,.75,1.23,.79],[3.45,1.92,.78,.91,.72],[2.32,1.98,.78,.68,.65],[.97,1.98,.71,.78,.70]] as const){
  m.box(x,0,z,w,h,d,0xb8b0a0,MAT.stone);m.box(x,h,z,w*1.03,.11,d*1.03,0x8c8e88,MAT.plaster);
 }
},undefined,[district,mainStreet,squirrelPark]);
