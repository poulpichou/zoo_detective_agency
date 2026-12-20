import {region,node} from './types';
import {house,tower,platform,cliff,arch,trees,pond} from './kit';
import {rgb,Mesh} from '../mesh';
export const desert=region('golden-dunes',[
 node('oasis-town',-4,1.8,2.0),node('dino-valley',.6,1.1,2.2),node('lions-rock',4.8,-1.5,3.3,1.15)
],m=>{
 // Compact warm sandstone city and adjacent natural-history museum.
 for(const [x,z] of [[-5.3,1],[-4,1],[-2.8,1.2],[-5,2.6],[-3.5,2.6]])house(m,x,0,z,1.05,.92,.95,0xe4c593,0xb77949);
 tower(m,-4.2,0,.35,.65,1.65,0xe6cb9b,0xbe8f53);
 m.box(.65,0,1.0,2.3,1.35,1.55,0xe1c79b);arch(m,.65,.03,1.82,1.05,.72,0xbaa073);m.box(.65,1.35,1.0,2.5,.17,1.8,0xcdae7c);m.cone(.65,1.52,1,1.28,.55,0xd0ab74,8,.13);
 // Small curved fossil motif above the museum entrance.
 for(let i=0;i<5;i++)m.ellipsoid(.1+i*.22,1.47+(i%2)*.06,1.85,.13,.09,.08,0xeee0b6,6,3);
 const lion=new Mesh();m.cone(4.8,-.09,-1.3,2.6,1.24,0xbd9660,9,2.15,8);m.cone(4.8,1.12,-1.3,2.15,.04,0xd4af77,9,2.15,8);
 cliff(lion,4.9,0,-2.3,4.0,3.1,2.8,0xb78d59);arch(lion,4.8,.03,-.87,1.15,.85,0xcda572);
 lion.ellipsoid(4.8,2.22,-.95,.83,.9,.52,0xb48752,9,5);lion.ellipsoid(4.8,2.24,-.52,.47,.56,.37,0xd6ad6a,8,4);lion.ellipsoid(4.8,2.05,-.23,.33,.18,.19,0xd9b77d,7,3);
 for(const d of [-1,1])lion.ellipsoid(4.8+d*.36,2.72,-.66,.17,.18,.14,0xc49a5b,6,3);
 house(lion,3,0,.2,1.25,.9,.75,0xd2ab77,0xbf9059);house(lion,5.7,0,.3,1.12,.9,.7,0xd9b681,0xc09759);
 m.append(lion,{x:0,y:1.15,z:0,yaw:0,scale:1});
 pond(m,-6,.08,3.4,.78,.5,0x5db0ae);trees(m,[[-6.5,2.9],[-5.4,3.7],[2.4,2.1]],'palm',1.15);
});
export const wastelands=region('deadlands',[node('pumpkin-hollow',0,0,2)],m=>{
 house(m,-.7,0,.0,1.45,1.05,1.10,0x706b54,0x4f4b40);house(m,.9,0,-.4,.85,.85,.76,0x82795f,0x514d42);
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
