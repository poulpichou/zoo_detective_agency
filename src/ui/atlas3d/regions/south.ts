import {pandaVillage} from '../landmarks/pandaVillage';
import {bearstoneGate} from '../landmarks/bearstoneGate';
import {region,node} from './types';
import {house,pavilion,trees,tree,pond,platform,cliff,arch} from './kit';
import {rgb} from '../mesh';
export const jungle=region('mango-jungle',[
 node('panda-village',7.7,2.7,2.5),node('tropico',1.1,-2,2.3),node('banana-falls',4.5,2.7,2.8),node('canopy-city',1,5,2.5)
],m=>{
 // Tropico timber and thatch, some elevated stilt structures.
 pavilion(m,.3,0,-2.6,1.0,.9);pavilion(m,1.9,.55,-2.2,.85,.85);m.box(1.9,0,-2.2,.17,.65,.17,0x82613e,2);house(m,1.2,0,-.9,1.4,.8,.72,0xae8050,0xc0a369,2);
 // Banana Falls remains a placeholder village; the waterfall moves to Bearstone terrain.
 pavilion(m,4.5,0,2.7,.95,.85,0xd5b85e);trees(m,[[3.8,3.6],[5.5,3.8]],'palm',1.3);
 for(const x of [.1,1.8]){tree(m,x,0,5,1.8,'round');pavilion(m,x,1.05,5,.64,.55,0xb9a15c)}
 trees(m,[[-7,-1],[-5.8,-1.5],[-7.1,2.2],[-3,3.3],[3,-3.4],[5,-1.2],[6,2],[6,4.2],[.2,6.5],[3,6.6]],'palm',1.3);
},undefined,[pandaVillage]);
export const bearstone=region('bearstone',[
 node('bearstone-gate',-3,1.3,4.4),node('acropolis',2.8,-2.1,2.7),node('stoneworks',-5.5,-3.5,2.0),node('pilgrim-village',4.5,3.2,1.7)
],m=>{
 platform(m,2.8,0,-2.2,3.3,2.6,0xc5b795);m.box(2.8,.05,-2.55,2.4,1.24,1.5,0xd8cba9);arch(m,2.8,.05,-1.78,1.0,.64,0xb8aa8b);m.box(2.8,1.28,-2.55,2.6,.18,1.7,0xb5a483);m.cone(2.8,1.45,-2.55,1.22,.7,0xc0ad8e,4,.55);
 cliff(m,-5.5,0,-4.0,2.7,1.55,2.15,0xc3b59a);m.box(-4.3,0,-3.3,.11,1.7,.11,0x8a6a46,2);m.box(-4.85,1.6,-3.3,1.25,.10,.10,0x8a6a46,2);
 for(const [x,z] of [[3.5,3.0],[4.7,2.4],[5.6,3.4]])house(m,x,0,z,1,.8,.75,0xd2c1a0,0xba9f69);
 trees(m,[[-6,3.2],[-5,4.4],[-1.5,4.3],[1.3,4.8],[.8,3.0],[1.5,5.5],[6,1],[5.5,-3.5],[.5,-3.5]],'palm',1.4);
},undefined,[bearstoneGate]);
