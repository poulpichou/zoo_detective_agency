import {oasisTown,dinoValley,desertsBird} from '../landmarks/desert';
import {pumpkinHollow} from '../landmarks/pumpkinHollow';
import {region,node} from './types';

export const desert=region('golden-dunes',[
 node('oasis-town',-4,1.8,2.0),node('dino-valley',.6,1.1,2.2),node('lions-rock',4.8,-1.5,3.3)
],m=>{},undefined,[oasisTown,dinoValley,desertsBird]);
export const wastelands=region('deadlands',[node('pumpkin-hollow',0,0,3.6)],()=>{},undefined,[pumpkinHollow]);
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
