import {region,node} from './types';
import {house,arch,tower,pond,trees,ridge,ridgeHeight,cliff,rails,platform} from './kit';
// Each region uses local coordinates; changing its world placement never edits these meshes.
const icePeaks=[[-3,-4.5,4.9,3.1,2.6],[3,-5.7,6.1,3.1,3.0],[7,-3.5,4,2.6,2.4]] as const;
const iceHeight=(x:number,z:number)=>ridgeHeight(icePeaks,x,z);
export const frost=region('frostlands',[
 node('penguin-port',-15.2,1.6,1.6,-2.14),node('snowflake',-2,2.1,1.7),node('iceberg-bay',3,2.5,1.8),
 node('snowpeak',3,-5.6,2.8,iceHeight(3,-5.6)),node('pine-valley',7,1.7,1.5),node('marmot-hill',7,-1,1.5,iceHeight(7,-1))
],m=>{
 ridge(m,icePeaks,[-10,12,-11,1]);
 for(const [x,z] of [[-3.5,1.1],[-.5,1.1],[-3.2,3.3],[-.5,3.3]])house(m,x,0,z,1.2,1,.85,0xb99163,0xcedcdb,2);
 pond(m,-2,.11,2.1,1.52,.95,0x8ac1d0);m.box(-2,.13,2.1,.04,.02,1.55,0xe9e9de);
 for(const x of [-1, -3])m.box(x,.14,2.1,.05,.03,1.0,0xb7624a);
 house(m,-15.2,-2.14,1.6,1.35,.95,.85,0xd5b99b,0x668f96);m.box(-16.5,-2.38,1.6,2.6,.20,.50,0x8c674c,2);
 for(let i=0;i<3;i++)house(m,2+i*.8,0,2.5+(i%2)*.4,.8,.9,1,0xe4c692,[0xa7634b,0x668b96,0xd5a452][i]);
 const sy=iceHeight(3,-5.6);m.box(3,sy-.08,-5.6,2.1,1.35,1.35,0xd1c9af);tower(m,2.1,sy-.10,-5.6,.65,1.9,0xd1c9af,0x6b777f);tower(m,3.9,sy-.10,-5.6,.65,1.9,0xd1c9af,0x6b777f);
 trees(m,[[6.1,1],[7.6,1],[8,2.8],[6.5,3.0],[-5,0],[-4,4.5]],'pine',1.4);
 arch(m,7,iceHeight(7,-1),-1,1.0,.65,0x99907e);
},iceHeight);
const ironPeaks=[[-6,-3.9,5.8,3.0,2.5],[-1,-4.5,6.8,3.2,2.9],[4,-4.2,6.4,3.0,2.6],[7,-3.2,4.5,2.1,2.3]] as const;
const ih=(x:number,z:number)=>ridgeHeight(ironPeaks,x,z);
export const iron=region('iron-hollow',[
 node('toyforge',-5.8,.2,2.3,ih(-5.8,.2)),node('iron-gate',-.4,.4,2.7,ih(-.4,.4)),node('iron-mine',5,.25,2.2,ih(5,.25))
],m=>{
 ridge(m,ironPeaks,[-12,12,-12,.95]);for(const [x,z,w,h,trim,closed] of [[-5.8,.2,1.55,1.06,0xa7824f,false],[-.4,.4,1.8,1.5,0xb19a73,true],[5,.25,1.45,1.0,0x99744a,false]] as const){const y=ih(x,z);arch(m,x,y,z,w,h,trim,closed);cliff(m,x-w*.8,y-.2,z-.45,.8,1.45,.9);cliff(m,x+w*.8,y-.2,z-.45,.8,1.5,.9)}
 rails(m,5,ih(5,.25),1.1,1.3);
 m.box(-5.8,ih(-5.8,.2)+.15,.34,.75,.23,.07,0xb26939);
},ih);
