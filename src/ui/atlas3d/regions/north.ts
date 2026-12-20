import {snowflake,snowpeak,penguinPort,icebergBay,pineValley,marmotHill} from '../landmarks/frostlands';
import {ironGate} from '../landmarks/ironGate';
import {region,node} from './types';
import {ridge,ridgeHeight} from './kit';
// Each region uses local coordinates; changing its world placement never edits these meshes.
const icePeaks=[[-3,-4.5,4.9,3.1,2.6],[3,-5.7,6.1,3.1,3.0],[7,-3.5,4,2.6,2.4]] as const;
const iceHeight=(x:number,z:number)=>ridgeHeight(icePeaks,x,z);
export const frost=region('frostlands',[
 node('penguin-port',-17.4,1.6,1.6,0),node('snowflake',-2,2.1,1.7),node('iceberg-bay',3,2.5,1.8),
 node('snowpeak',3,-5.6,3.6,iceHeight(3,-5.6)),node('pine-valley',7,1.7,2.4),node('marmot-hill',7,-1,1.5,iceHeight(7,-1))
],m=>{
 ridge(m,icePeaks,[-10,12,-11,1]);
},iceHeight,[snowflake,snowpeak,penguinPort,icebergBay,pineValley,marmotHill]);
const ironPeaks=[[-6,-3.9,5.8,3.0,2.5],[-1,-4.5,6.8,3.2,2.9],[4,-4.2,6.4,3.0,2.6],[7,-3.2,4.5,2.1,2.3]] as const;
const ih=(x:number,z:number)=>ridgeHeight(ironPeaks,x,z);
export const iron=region('iron-hollow',[
 node('toyforge',-5.8,.2,2.3,ih(-5.8,.2)),node('iron-gate',-.4,.4,3.9,ih(-.4,.4)),node('iron-mine',5,.25,2.2,ih(5,.25))
],m=>{
 ridge(m,ironPeaks,[-12,12,-12,.95],false);
},ih,[ironGate]);
