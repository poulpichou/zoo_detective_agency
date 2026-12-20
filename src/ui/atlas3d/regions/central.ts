import {mainStreet,district,squirrelPark} from '../landmarks/grandCentral';
import {musicTown} from '../landmarks/musicTown';
import {region,node} from './types';
import {house,pavilion,tower,pond,trees,tree,platform,boat,cliff,arch} from './kit';
import {rgb} from '../mesh';
export const valley=region('valley',[
 node('music-town',-.4,-5.15,3.3),node('woodwork',-7,-.4,1.8),node('freiroom',1.1,2.5,1.7),node('sneaker-city',-5.8,5.3,1.8),node('honey-hollow',7.0,5.0,1.5),node('kangaroo-springs',8,-3.7,1.2)
],m=>{
 // Woodworks: simple lumber workshop plus carved tree trunk.
 house(m,-7,0,-.4,1.85,1.2,1.05,0xa47b50,0xc39859,2);for(let i=0;i<3;i++)m.box(-7.9+i*.6,0,.62,.46,.22,.94,0x946338,2);
 pavilion(m,1.1,0,2.5,1.25,.9,0xb55f46);pavilion(m,-.6,0,2.7,.70,.6,0x7c9a73);
 house(m,-5.8,0,5.3,1.7,1.15,1.25,0xd9cbad,0xc76d4d);m.box(-5.8,1.15,5.95,1.2,.2,.13,0x538b87);
 for(const [x,z] of [[6.6,4.8],[7.5,5.1],[7,5.9]]){m.cone(x,0,z,.48,.70,0xc79b52,8,.32,2);m.cone(x,.70,z,.33,.34,0xcfac62,8,0,2)}
 pond(m,8,.12,-3.7,1.55,1.05,0x5cb7b6);trees(m,[[6.8,-4.8],[9.3,-4.3],[8.7,-2.4]],'palm',1);
 trees(m,[[-8,1],[-5,-2],[2,-1],[4,5],[5,-5],[8,2],[-4,3]],'round',1.1);
},undefined,[musicTown]);
export const capital=region('grand-central',[
 node('zootown',-4.2,0,3.8),node('main-street',-.1,-.7,4.2),node('squirrel-park',4.3,1.7,2.2)
],()=>{},undefined,[district,mainStreet,squirrelPark]);
