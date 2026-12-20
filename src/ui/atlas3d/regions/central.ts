import {region,node} from './types';
import {house,pavilion,tower,pond,trees,tree,platform,boat,cliff,arch} from './kit';
import {rgb} from '../mesh';
export const valley=region('valley',[
 node('music-town',-.4,-5.15,3.0),node('woodwork',-7,-.4,1.8),node('freiroom',1.1,2.5,1.7),node('sneaker-city',-5.8,5.3,1.8),node('honey-hollow',7.0,5.0,1.5),node('kangaroo-springs',8,-3.7,1.2)
],m=>{
 // Music Town: miniature opera, workshop horn and flying-harmonica field.
 house(m,-2.8,0,-5.2,1.05,1,.95,0xe4c18d,0xb66a46);m.box(-.4,0,-5.5,3.35,1.65,1.65,0xe6c28f);m.box(-.4,1.65,-5.5,3.55,.18,1.85,0xd5ab6b);
 m.cone(-.4,1.83,-5.5,1.75,.67,0x717a71,4,.60,2);arch(m,-.4,0,-4.61,1.04,1.14,0xc49044,true);
 for(const x of [-1.62,.82]){m.box(x,.5,-4.64,.30,.72,.13,0x795d40);m.box(x,.35,-4.55,.09,1.13,.12,0xd5ac69)}
 for(let i=0;i<4;i++)m.box(-.4,i*.10,-3.96-i*.19,1.65,.13,.26,0xc5ac7f);
 house(m,2.0,0,-5.15,1.05,.9,.83,0xd8b98c,0xa45c3c);
 platform(m,-.7,0,-3.75,2.5,1.20,0x86a35b);for(const x of [-1.4,-.7,0])m.box(x,.08,-3.75,.035,.02,1.1,0xe7e8d6);
 m.cone(-1.7,0,-4.45,.13,.83,0xa98546,7,.10);m.cone(-1.7,.82,-4.45,.11,.42,0xd7b15a,8,.34);
 // Woodworks: simple lumber workshop plus carved tree trunk.
 house(m,-7,0,-.4,1.85,1.2,1.05,0xa47b50,0xc39859,2);for(let i=0;i<3;i++)m.box(-7.9+i*.6,0,.62,.46,.22,.94,0x946338,2);
 pavilion(m,1.1,0,2.5,1.25,.9,0xb55f46);pavilion(m,-.6,0,2.7,.70,.6,0x7c9a73);
 house(m,-5.8,0,5.3,1.7,1.15,1.25,0xd9cbad,0xc76d4d);m.box(-5.8,1.15,5.95,1.2,.2,.13,0x538b87);
 for(const [x,z] of [[6.6,4.8],[7.5,5.1],[7,5.9]]){m.cone(x,0,z,.48,.70,0xc79b52,8,.32,2);m.cone(x,.70,z,.33,.34,0xcfac62,8,0,2)}
 pond(m,8,.12,-3.7,1.55,1.05,0x5cb7b6);trees(m,[[6.8,-4.8],[9.3,-4.3],[8.7,-2.4]],'palm',1);
 trees(m,[[-8,1],[-5,-2],[2,-1],[4,5],[5,-5],[8,2],[-4,3]],'round',1.1);
});
export const capital=region('grand-central',[
 node('zootown',-4.5,0,2.8),node('main-street',.3,-.7,3.5),node('squirrel-park',4.3,1.7,1.25)
],m=>{
 // District harbour, Art Deco ZDA headquarters, streets and bridge.
 platform(m,-4.5,0,1.45,5.1,1.8,0xcfb895);house(m,-5.8,0,-.1,1.4,1.25,1.35,0xd9b274,0xb66c45);
 tower(m,-4.3,0,-.5,1.12,2.4,0xe7c386,0x6d998b);house(m,-2.95,0,.05,1.4,1.1,1.25,0xd8b97d,0xb26041);
 m.box(-5.2,0,2.2,1.7,.17,1.0,0x947149,2);boat(m,-5.3,.1,3.1,.52,0xd7c6a4);
 // Stepped Art Deco towers, colored shop awnings rather than modern vehicles.
 for(const [x,z,h,col] of [[-1.2,-.9,2.7,0xc9a174],[.25,-1.1,3.4,0xe2bd7e],[1.55,-.7,2.25,0xd1b088]] as const){
  m.box(x,0,z,1.05,h,1.1,col);m.box(x,h,z,.72,.40,.75,col);m.box(x,h+.4,z,.42,.22,.44,0xa68555);
  for(let j=0;j<3;j++)m.box(x,.75+j*.48,z+.565,.64,.18,.035,0x6a756b);m.box(x,.43,z+.65,1.15,.13,.35,0xb76349,2);
 }
 platform(m,.4,0,.6,3.6,1.05,0xc4a379);
 // Squirrel Park: stone pickle, pond, trees.
 pond(m,4.7,.08,2.2,1.05,.75,0x5e9f9e);m.cone(3.7,0,1.3,.48,.22,0xbab29a,8,.42);m.ellipsoid(3.7,.8,1.3,.24,.62,.24,0x939b75,8,5);
 trees(m,[[3,-.2],[5.5,.4],[5.8,2.9],[3.2,3.1]],'round',1.2);
});
