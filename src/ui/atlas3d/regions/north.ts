import {region,node} from './types';
import {house,arch,tower,pond,trees,ridge,ridgeHeight,cliff,rails,platform} from './kit';
// Each region uses local coordinates; changing its world placement never edits these meshes.
const icePeaks=[[-3,-4.5,4.9,3.1,2.6],[3,-5.7,6.1,3.1,3.0],[7,-3.5,4,2.6,2.4]] as const;
const iceHeight=(x:number,z:number)=>ridgeHeight(icePeaks,x,z);
export const frost=region('frostlands',[
 node('penguin-port',-17.4,1.6,1.6,0),node('snowflake',-2,2.1,1.7),node('iceberg-bay',3,2.5,1.8),
 node('snowpeak',3,-5.6,2.8,iceHeight(3,-5.6)),node('pine-valley',7,1.7,1.5),node('marmot-hill',7,-1,1.5,iceHeight(7,-1))
],m=>{
 ridge(m,icePeaks,[-10,12,-11,1]);
 for(const [x,z] of [[-3.5,1.1],[-.5,1.1],[-3.2,3.3],[-.5,3.3]])house(m,x,0,z,1.2,1,.85,0xb99163,0xcedcdb,2);
 pond(m,-2,.11,2.1,1.52,.95,0x8ac1d0);m.box(-2,.13,2.1,.04,.02,1.55,0xe9e9de);
 for(const x of [-1, -3])m.box(x,.14,2.1,.05,.03,1.0,0xb7624a);
 house(m,-17.4,0,1.6,1.35,.95,.85,0xd5b99b,0x668f96);m.box(-18.7,-.24,1.6,2.6,.20,.50,0x8c674c,2);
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
 ridge(m,ironPeaks,[-12,12,-12,.95],false);for(const [x,z,w,h,trim,closed] of [[-.4,.4,2.55,1.85,0xb19a73,true]] as const){const y=ih(x,z);arch(m,x,y,z,w,h,trim,closed);cliff(m,x-w*.8,y-.2,z-.45,.8,1.45,.9);cliff(m,x+w*.8,y-.2,z-.45,.8,1.5,.9)}
 // Single monumental iron door and visible vertical elevator shaft beside it.
 const x=-.4,z=.4,y=ih(x,z),ex=x-2.35;
 m.box(x,y+.04,z+.23,2.32,1.75,.12,0x735036,2);
 for(const d of [-1,1]){m.box(x+d*.55,y+.25,z+.32,.12,1.35,.10,0xc79147,2);m.box(ex+d*.43,y,z,.13,3.45,.42,0x8c6946,2)}
 for(let i=0;i<4;i++)m.box(ex,y+.45+i*.78,z,.98,.13,.35,0xbc9153,2);
 m.box(ex,y+.65,z+.12,.79,.78,.65,0xa07747,2);m.cone(ex,y+3.44,z,.60,.24,0xa88443,8,.5,2);
 m.ellipsoid(x,y+2.58,z+.28,.48,.48,.13,0xc89b4f,10,4);for(let i=0;i<10;i++){const a=i*Math.PI/5;m.box(x+.43*Math.cos(a),y+2.54+.43*Math.sin(a),z+.29,.14,.15,.18,0xa17b3b,2)}

},ih);
