import {region,node} from './types';
import {house,pavilion,trees,tree,pond,platform,cliff,arch} from './kit';
import {rgb} from '../mesh';
export const jungle=region('mango-jungle',[
 node('panda-village',7.7,2.7,1.8),node('tropico',1.1,-2,2.3),node('banana-falls',4.5,2.7,2.8),node('canopy-city',1,5,2.5)
],m=>{
 // Bamboo and thatched villages, not temples.
 pavilion(m,7.7,0,2.7,1.1,.88,0xbba65b);house(m,6.5,0,1.6,1.2,.88,.75,0xb99a62,0xc4af6c,2);pavilion(m,8.9,0,3.2,.65,.63,0xb4a159);
 for(let i=0;i<8;i++)m.box(6.4+i*.32,0,4.2,.075,.95+(i%3)*.25,.075,0x6b9c41,0);
 // Tropico timber and thatch, some elevated stilt structures.
 pavilion(m,.3,0,-2.6,1.0,.9);pavilion(m,1.9,.55,-2.2,.85,.85);m.box(1.9,0,-2.2,.17,.65,.17,0x82613e,2);house(m,1.2,0,-.9,1.4,.8,.72,0xae8050,0xc0a369,2);
 // Banana Falls remains a placeholder village; the waterfall moves to Bearstone terrain.
 pavilion(m,4.5,0,2.7,.95,.85,0xd5b85e);trees(m,[[3.8,3.6],[5.5,3.8]],'palm',1.3);
 for(const x of [.1,1.8]){tree(m,x,0,5,1.8,'round');pavilion(m,x,1.05,5,.64,.55,0xb9a15c)}
 trees(m,[[-7,-1],[-5.8,-1.5],[-7.1,2.2],[-3,3.3],[3,-3.4],[5,-1.2],[6,2],[6,4.2],[.2,6.5],[3,6.6]],'palm',1.3);
});
function guardian(m:import('../mesh').Mesh,x:number,y:number,z:number,s=1){
 // Recognizable stylized armored bear, rounded helmet/ears, breastplate and shield.
 m.box(x,y-.10,z,1.25*s,.18*s,.84*s,0xb2a893);
 for(const d of [-1,1])m.box(x+d*.28*s,y+.07*s,z,.30*s,.69*s,.40*s,0x9d9787);
 m.ellipsoid(x,y+1.06*s,z,.55*s,.58*s,.35*s,0xb4a994,8,4);m.ellipsoid(x,y+1.72*s,z,.39*s,.38*s,.36*s,0xc1b49b,8,4);
 for(const d of [-1,1]){m.ellipsoid(x+d*.28*s,y+1.94*s,z,.16*s,.18*s,.16*s,0xb6aa96,6,3);m.ellipsoid(x+d*.55*s,y+1.05*s,z,.19*s,.42*s,.20*s,0xa99e89,6,4)}
 m.ellipsoid(x,y+1.64*s,z+.31*s,.25*s,.14*s,.15*s,0xc4b8a1,6,3);m.ellipsoid(x+.47*s,y+.97*s,z+.30*s,.28*s,.51*s,.10*s,0x9b9079,8,4);
 m.box(x-.54*s,y+.3*s,z+.27*s,.09*s,1.28*s,.08*s,0xb2a791);
 // Helmet brim, eyes and nose read as a bear even in the simplified world silhouette.
 m.box(x,y+1.87*s,z+.33*s,.66*s,.10*s,.18*s,0x99968a);for(const d of [-1,1])m.ellipsoid(x+d*.13*s,y+1.75*s,z+.343*s,.045*s,.044*s,.025*s,0x746f61,6,3);
 m.ellipsoid(x,y+1.64*s,z+.45*s,.085*s,.055*s,.045*s,0x777266,6,3);
 m.box(x+.47*s,y+.70*s,z+.395*s,.075*s,.50*s,.035*s,0xc7bda5);m.box(x+.47*s,y+.96*s,z+.395*s,.39*s,.075*s,.035*s,0xc7bda5);
}
export const bearstone=region('bearstone',[
 node('bearstone-gate',-3,1.3,3.0),node('acropolis',2.8,-2.1,2.7),node('stoneworks',-5.5,-3.5,2.0),node('pilgrim-village',4.5,3.2,1.7)
],m=>{
 // Rock-cut gate, sculpted knights and tropical sanctuary; no classical Greek colonnade.
 cliff(m,-3,0,-.35,6.3,3.8,3.5,0x9f9f8b);cliff(m,-1.2,0,-.8,3.8,3.1,3.4,0xa7a08e);
 arch(m,-3,.02,1.45,1.9,1.25,0xd0ba95,true);guardian(m,-3,2.05,.32,1.95);
 for(let i=0;i<6;i++)m.box(-3,.05+i*.115,3.35-i*.22,2.15,.18,.31,0xc0b9a2);

 platform(m,2.8,0,-2.2,3.3,2.6,0xc5b795);m.box(2.8,.05,-2.55,2.4,1.24,1.5,0xd8cba9);arch(m,2.8,.05,-1.78,1.0,.64,0xb8aa8b);m.box(2.8,1.28,-2.55,2.6,.18,1.7,0xb5a483);m.cone(2.8,1.45,-2.55,1.22,.7,0xc0ad8e,4,.55);
 cliff(m,-5.5,0,-4.0,2.7,1.55,2.15,0xc3b59a);m.box(-4.3,0,-3.3,.11,1.7,.11,0x8a6a46,2);m.box(-4.85,1.6,-3.3,1.25,.10,.10,0x8a6a46,2);
 for(const [x,z] of [[3.5,3.0],[4.7,2.4],[5.6,3.4]])house(m,x,0,z,1,.8,.75,0xd2c1a0,0xba9f69);
 trees(m,[[-6,1],[-5,3.2],[-1.5,3.7],[1.3,4.8],[.8,3.0],[1.5,5.5],[6,1],[5.5,-3.5],[.5,-3.5]],'palm',1.4);
});
