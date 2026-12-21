import {pandaVillage} from '../landmarks/pandaVillage';
import {bearstoneGate,acropolis} from '../landmarks/bearstoneGate';
import {tropico,bananaFalls,canopyCity} from '../landmarks/tropical';
import {stoneworks,pilgrimVillage} from '../landmarks/bearstoneSettlements';
import {region,node} from './types';
import {trees} from './kit';
export const jungle=region('mango-jungle',[
 node('panda-village',7.7,2.7,2.5),node('tropico',1.1,-2,2.8),node('banana-falls',4.5,2.7,1.7),node('canopy-city',1,5,3.1)
],m=>{
 trees(m,[[-7,-1],[-5.8,-1.5],[-7.1,2.2],[-3,3.3],[3,-3.4],[5,-1.2],[6,2],[6,4.2],[.2,6.5],[3,6.6]],'palm',1.3);
},undefined,[pandaVillage,tropico,bananaFalls,canopyCity]);
export const bearstone=region('bearstone',[
 node('bearstone-gate',-3,1.3,2.4),node('acropolis',-3,-3.7,2.8),node('stoneworks',-9.0,-2.4,2.5),node('pilgrim-village',4.5,3.2,2.1)
],m=>{
 trees(m,[[-6,3.2],[-5,4.4],[-1.5,4.3],[1.3,4.8],[.8,3.0],[1.5,5.5],[6,1],[5.5,-3.5],[.5,-3.5]],'palm',1.4);
},undefined,[bearstoneGate,acropolis,stoneworks,pilgrimVillage]);
