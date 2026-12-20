import {region,node} from './types';
import {pirateVillage,pirateShip,turtleBay,secretDock,spyTurtleLab} from '../landmarks/pirateTurtle';
// Preserve the existing travel anchors and coastline; each exterior or hidden structure is movable.
export const pirates=region('pirate-isles',[
 node('pirate-village',1.5,1.1,2.25),node('pirate-ship',5.0,4.7,2.7,-.25)
],()=>{},undefined,[pirateVillage,pirateShip]);
export const turtle=region('turtle-bay-cluster',[
 node('turtle-bay',-2.6,.0,1.9),node('secret-dock',.5,.35,1.45,-.32),node('spy-turtle-lab',2.65,.45,1.0,-1.05)
],()=>{},undefined,[turtleBay,secretDock,spyTurtleLab]);
