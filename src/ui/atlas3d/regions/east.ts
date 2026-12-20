import {oasisTown,dinoValley,desertsBird} from '../landmarks/desert';
import {region,node} from './types';
import {house,tower,platform,cliff,arch,trees,pond} from './kit';
import {rgb,Mesh} from '../mesh';
export const desert=region('golden-dunes',[
 node('oasis-town',-4,1.8,2.0),node('dino-valley',.6,1.1,2.2),node('lions-rock',4.8,-1.5,3.3)
],m=>{},undefined,[oasisTown,dinoValley,desertsBird]);
export const wastelands=region('deadlands',[node('pumpkin-hollow',0,0,3.4)],m=>{
 house(m,-.7,0,.0,1.45,1.05,1.75,0x70645b,0x4c4148);tower(m,-1.27,0,-.25,.68,2.38,0x817262,0x50404b);house(m,.9,0,-.4,.85,.85,.76,0x82795f,0x514d42);
 for(const [x,z,s] of [[-.4,1.1,.36],[.45,1.25,.40],[1.1,.8,.30]]){m.ellipsoid(x,s*.7,z,s,s*.74,s,0xd38738,9,4);m.box(x,s*1.4,z,.08,.15,.08,0x596940,2)}
 // Marsh pools and bare twisted trees are small local objects.
 for(const [x,z,rx,rz] of [[-2.7,1.8,1.2,.65],[2.5,1.7,1.1,.65],[.8,-2.1,.9,.55]]){m.cone(x,-.06,z,rx,.12,0x59644e,10,rx*.9);pond(m,x,.085,z,rx*.85,rz,0x405d58)}
 for(const x of [-2,2]){m.box(x,0,-.4,.13,1.2,.13,0x4e4739,2);m.box(x+.25,.77,-.4,.5,.10,.10,0x72614e,2)}
});
export const circus=region('piou-circus',[],m=>{
 // Airborne visual module only until the three scene destinations are authored.
 const ship=(x:number,y:number,z:number,s:number,flagship=false)=>{
  m.ellipsoid(x,y+1.45*s,z,2.15*s,.92*s,.82*s,0xa34f4c,14,7,0xe9d6ab,2);
  m.ellipsoid(x,y+.17*s,z,1.45*s,.38*s,.52*s,0x865b3f,10,5,undefined,2);
  for(const dx of [-.75,.75])m.box(x+dx*s,y+.36*s,z,.055*s,1.0*s,.055*s,0xa17a44,2);
  m.cone(x-.45*s,y+.5*s,z,.40*s,.44*s,0xb65d51,8,.03,2);
  if(flagship){m.ellipsoid(x+1.35*s,y+.72*s,z,.20*s,.66*s,.18*s,0xe0bf92,8,4);m.ellipsoid(x+1.60*s,y+1.24*s,z,.34*s,.20*s,.22*s,0xe0bf92,8,4)}
 };
 ship(-1.9,0,.4,1.05,true);ship(2.35,.5,-1.25,.76);
 for(const [x,z] of [[-3.6,-1.8],[2.6,1.6],[.2,2.3]])ship(x,-.18,z,.31);
});
