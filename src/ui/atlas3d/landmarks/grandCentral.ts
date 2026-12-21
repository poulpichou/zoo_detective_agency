import {Mesh,rgb} from '../mesh';
import {part,type Landmark} from './types';
import {MAT,archPanel,banner,roof,window,disk,frontBar,stairs,wheel} from './kit';
import {pond,cliff,tree} from '../regions/kit';
const sandstone=0xc2bdb1,cream=0xd4cec0,brick=0xb5a99a,gold=0xbfa66f,slate=0x62635e;
function deco(m:Mesh,w:number,d:number,h:number,color=sandstone,rows=3){
 m.box(0,0,0,w,h,d,color,MAT.stone);
 m.box(0,h,0,w*.81,.34,d*.81,color,MAT.stone);
 m.box(0,h+.34,0,w*.55,.22,d*.56,cream,MAT.carvedStone);
 for(const x of [-w*.44,w*.44])m.box(x,0,d/2+.02,.085,h+.22,.08,cream,MAT.stone);
 for(let i=0;i<rows;i++){const y=.90+i*(h-.95)/rows;for(const x of [-w*.23,w*.23]){m.box(x,y,d/2+.02,w*.21,.28,.035,gold,MAT.brass);m.box(x,y+.28,d/2+.04,w*.25,.045,.06,cream,MAT.stone)}} 
}
function awning(m:Mesh,w:number,y:number,z:number,color=0x82766a){
 for(let i=0;i<6;i++){const a=-w/2+w*i/6,b=a+w/6;m.quad([a,y,z],[b,y,z],[b,y-.12,z+.25],[a,y-.12,z+.25],rgb(i%2?0xe6cfab:color),MAT.cloth)}
}
function shop(m:Mesh,w:number,d:number,h:number,color:number,accent:number,rows=3){
 deco(m,w,d,h,color,rows);archPanel(m,0,0,d/2+.04,w*.38,.82,0xc58a43,cream,MAT.brass,.05);
 for(const x of [-w*.34,w*.34])window(m,x,.19,d/2+.036,w*.20,.41);
 awning(m,w*.95,.82,d/2+.04,accent);
}
function clock(m:Mesh,x:number,y:number,z:number,r:number){
 disk(m,x,y,z,r*1.1,0x8f6b36,MAT.brass,16);disk(m,x,y,z+.014,r,0xf4e3ae,MAT.plaster,16);
 for(let i=0;i<12;i++){const a=i*Math.PI/6;frontBar(m,[x+r*.75*Math.sin(a),y+r*.75*Math.cos(a),z+.024],[x+r*.92*Math.sin(a),y+r*.92*Math.cos(a),z+.024],r*.075,0x664e37,MAT.metal)}
 frontBar(m,[x,y,z+.028],[x-r*.34,y+r*.32,z+.028],r*.08,0x4e4338,MAT.metal);frontBar(m,[x,y,z+.028],[x+r*.12,y+r*.66,z+.028],r*.055,0x4e4338,MAT.metal)
}
function lamp(m:Mesh,x:number,z:number,h=.50){m.box(x,0,z,.045,h,.045,0x59483d,MAT.metal);m.box(x,h,z,.10,.11,.10,gold,MAT.brass);m.cone(x,h+.11,z,.08,.07,0x59483d,4,0,MAT.metal)}
export const mainStreet:Landmark={id:'main-street',yaw:-90,reference:'assets/cities/main-street.webp',parts:[
 part('department-store',-1.03,-2.17,m=>{shop(m,1.06,1.0,2.42,sandstone,0x817b73);m.box(0,2.95,0,.37,.43,.38,0xb9b3a6,MAT.stone);m.cone(0,3.38,0,.28,.63,0x858783,4,0,MAT.metal);banner(m,-.42,1.15,.55,.15,.62,0x85776b)},[1.26,1.12]),
 part('show-theater',.10,-3.12,m=>{deco(m,1.04,1.0,2.85,0xcac3b6,4);m.box(0,3.40,0,.36,.43,.38,0xc0b9af,MAT.stone);m.cone(0,3.83,0,.27,.59,0x858580,4,0,MAT.metal);archPanel(m,0,.05,.55,.58,1.12,0xa96938,gold,MAT.brass,.09);m.box(0,1.15,.61,.83,.27,.18,0x76706b,MAT.cloth);for(const x of [-.25,.25])m.ellipsoid(x,1.50,.66,.13,.17,.045,gold,7,3,undefined,MAT.brass);stairs(m,0,.65,.60,.35,.15,3,true)},[1.18,1.50]),
 part('candy-and-lights',1.31,-2.12,m=>{shop(m,1.07,.90,2.31,0xbdbbb4,0x827a73);m.cone(0,2.86,0,.37,.65,0x858783,4,0,MAT.metal);for(const [x,c] of [[-.22,0xa5a098],[.02,0xd7a649],[.25,0x75b2a1]] as const)disk(m,x,1.05,.52,.12,c,MAT.cloth,10);for(const x of [-.39,.39])banner(m,x,1.46,.51,.15,.48,0x85776b)},[1.18,1.05]),
 part('high-top-shop',-1.30,.77,m=>{shop(m,1.02,.72,1.32,cream,0x857d70,1);m.box(0,1.91,.17,.48,.14,.26,0x807975,MAT.cloth);m.box(-.13,2.03,.17,.23,.28,.26,0x807975,MAT.cloth);m.box(0,1.87,.17,.51,.055,.29,cream,MAT.plaster)},[1.17,.86]),
 part('toy-store',1.39,.72,m=>{shop(m,1.05,.75,1.4,cream,0x857d70,1);m.ellipsoid(-.04,2.02,.14,.23,.16,.12,gold,8,3,undefined,MAT.brass);m.ellipsoid(.17,2.15,.14,.11,.14,.10,gold,7,3,undefined,MAT.brass);m.cone(-.28,1.94,.14,.075,.17,gold,6,0,MAT.brass)},[1.17,.90]),
 part('metro-entrance',.10,1.18,m=>{m.box(0,0,0,.58,.47,.58,cream,MAT.stone);m.ellipsoid(0,.48,0,.36,.23,.34,slate,8,4,undefined,MAT.brass);archPanel(m,0,0,.31,.37,.43,0xc59549,gold,MAT.brass,.04);stairs(m,0,.36,.42,.24,.10,2);lamp(m,-.38,.26);lamp(m,.38,.26)},[.84,.91]),
 part('cobbled-avenue',.12,-.83,m=>{m.box(0,-.02,0,1.12,.025,4.45,0x9b958b,MAT.paving);for(const z of [-1.65,-.7,.45,1.65])for(const x of [-.53,.53])lamp(m,x,z)},[1.14,4.48],0xb4afa3),
 part('mid-rise-blocks',0,-.67,m=>{for(const [x,z,h] of [[-1.25,0,1.8],[1.29,0,1.93],[-1.40,-3.05,1.44],[1.38,-2.9,1.51]] as const){m.box(x,0,z,.82,h,.82,0xb7b3aa,MAT.stone);m.box(x,h,z,.68,.18,.70,0xaba9a2,MAT.plaster);for(let i=0;i<3;i++)m.box(x,.35+i*.42,z+.42,.59,.14,.035,0x8c8a7f,MAT.metal)}})
]};
export const district:Landmark={id:'zootown',reference:'assets/cities/district.webp',parts:[
 part('zda-headquarters',.15,-.57,m=>{deco(m,1.48,1.08,1.73,cream,3);roof(m,0,2.02,0,1.10,.86,.21,slate,MAT.slate);m.box(0,1.69,.02,.50,1.18,.52,sandstone,MAT.stone);m.ellipsoid(0,2.87,.02,.28,.23,.29,slate,8,4,undefined,MAT.brass);clock(m,0,2.53,.30,.17);archPanel(m,0,.10,.57,.55,1.07,0xc69449,cream,MAT.brass,.08);disk(m,0,1.27,.61,.18,0x79583a,MAT.brass,12);for(const [x,y] of [[0,1.22],[-.08,1.34],[0,1.38],[.08,1.34]])disk(m,x,y,.63,.044,gold,MAT.brass,7);for(const x of [-.56,.56])banner(m,x,.60,.59,.17,.65,0x9b3439);stairs(m,0,.63,.65,.39,.20,3)},[1.65,1.63]),
 part('hospital',-1.20,-.86,m=>{deco(m,1.04,.90,1.37,cream,2);roof(m,0,1.92,0,.85,.75,.18,slate,MAT.slate);disk(m,0,1.65,.45,.17,cream,MAT.plaster);m.box(0,1.53,.48,.07,.24,.04,0xb53a38,MAT.cloth);m.box(0,1.61,.48,.22,.07,.04,0xb53a38,MAT.cloth)},[1.14,1.04]),
 part('boxing-gym',-1.15,.62,m=>{m.box(0,0,0,1.28,.85,.94,brick,MAT.stone);roof(m,0,.85,0,1.28,.94,.30,slate,MAT.slate,true);archPanel(m,0,0,.51,.49,.73,gold,cream,MAT.brass);for(const x of [-.42,.42])window(m,x,.23,.49,.25,.43,true);for(const x of [-.10,.10])m.ellipsoid(x,1.08,.53,.095,.13,.052,0xb54a3d,7,3,undefined,MAT.cloth)},[1.42,1.10]),
 part('burger-restaurant',.15,.89,m=>{shop(m,.89,.73,.82,cream,0xb84d43,1);for(const [y,r,c] of [[1.48,.19,0xd9a95a],[1.54,.20,0x805235],[1.60,.20,0x8d9d4e],[1.68,.19,0xd9a95a]] as const)m.ellipsoid(0,y,.42,r,.048,.08,c,8,3,undefined,MAT.plaster)},[1.0,.88]),
 part('fire-station',1.22,.65,m=>{m.box(0,0,0,.94,1.02,.85,brick,MAT.stone);roof(m,0,1.02,0,.94,.85,.30,slate,MAT.slate);archPanel(m,0,0,.46,.55,.80,0x8d4b36,cream,MAT.panel,.06);frontBar(m,[-.12,.91,.47],[.12,1.10,.47],.045,gold,MAT.brass);frontBar(m,[.12,.91,.48],[-.12,1.10,.48],.045,gold,MAT.brass)},[1.09,1.03]),
 part('warehouse-and-crane',-.73,1.80,m=>{m.box(0,0,0,1.02,.73,.66,brick,MAT.stone);roof(m,0,.73,0,1.02,.66,.27,slate,MAT.slate);archPanel(m,0,0,.35,.54,.62,0x519078,cream,MAT.panel,.055);m.box(.78,0,.10,.11,.98,.11,woodColor,MAT.timber);frontBar(m,[.78,.95,.10],[1.41,1.33,.10],.085,gold,MAT.brass);frontBar(m,[.78,.45,.10],[1.41,1.33,.10],.055,woodColor,MAT.timber);m.box(1.41,.74,.10,.025,.59,.025,0x7c6851,MAT.metal);m.box(1.41,.59,.10,.21,.15,.18,woodColor,MAT.timber)},[1.25,.82]),
 {...part('harbor-pier',-.8,2.87,m=>{m.box(0,0,0,1.56,.12,1.26,0xb39364,MAT.timber);for(const x of [-.67,.67])for(const z of [-.53,.53])m.box(x,-.37,z,.105,.58,.105,0x77583c,MAT.timber)}),fixedFloor:.36},
 // Suspension bridge joins District and Main Street across a short estuary inlet.
 {...part('great-bridge',2.24,-.15,m=>{m.box(0,.60,0,2.65,.16,.72,0xa77d56,MAT.timber);for(const s of [-1,1])m.quad([s*1.31,.76,-.36],[s*1.31,.76,.36],[s*1.74,.27,.36],[s*1.74,.27,-.36],rgb(0xb59669),MAT.paving);for(const x of [-.99,.99]){for(const z of [-.38,.38])m.box(x,-.15,z,.20,1.96,.19,sandstone,MAT.stone);m.box(x,1.75,0,.24,.15,.94,cream,MAT.stone)}
 for(const z of [-.39,.39])for(let i=0;i<10;i++){const a=-1+i*.2,b=a+.2,y=.88+.92*a*a,v=.88+.92*b*b;frontBar(m,[a,y,z],[b,v,z],.035,gold,MAT.brass);m.box(a,.77,z,.026,y-.77,.026,gold,MAT.brass)} for(const z of [-.35,.35])m.box(0,.76,z,2.65,.055,.055,0x78674f,MAT.metal) }),fixedFloor:.05},
 part('urban-backblocks',.02,-2.04,m=>{for(const [x,z,h] of [[-1.25,0,1.32],[0,0,1.03],[1.15,0,1.25],[1.94,-.35,1.45]] as const){m.box(x,0,z,.86,h,.80,0xc3b7a6,MAT.stone);m.box(x,h,z,.91,.13,.85,0xa6a198,MAT.plaster);for(let i=0;i<2;i++)m.box(x,.35+i*.38,z+.41,.62,.14,.035,0x928875,MAT.metal)}}),
 {...part('harbor-boat',-1.70,3.35,m=>{m.ellipsoid(0,.15,0,.28,.24,.59,0x9a6d42,9,4,undefined,MAT.timber);m.box(0,.27,-.13,.34,.34,.32,0xb29767,MAT.timber);roof(m,0,.61,-.13,.39,.36,.10,slate,MAT.slate);window(m,0,.39,.04,.16,.15);m.cone(0,.26,.29,.055,.50,0x755a42,6,.045,MAT.metal)}),fixedFloor:.04}
]};
const woodColor=0x976f48;
export const squirrelPark:Landmark={id:'squirrel-park',reference:'assets/cities/squirrel-park.webp',parts:[
 part('pickle-monument',-.20,-.13,m=>{m.box(0,0,0,.75,.16,.64,0xb1ae96,MAT.stone);m.box(0,.16,0,.52,.34,.48,0xc4bea4,MAT.carvedStone);m.ellipsoid(.05,1.04,0,.24,.61,.20,0x93977e,9,5,undefined,MAT.cliff);for(let i=0;i<7;i++)m.ellipsoid((i%2?.13:-.10),.65+i*.115,.17,.05,.045,.035,0x777b68,5,3,undefined,MAT.cliff)},[.85,.73]),
 part('park-groves',-.52,-.64,m=>{for(const [x,z,h] of [[-.63,-.24,1.30],[-.13,-.37,1.05],[.46,-.18,1.28],[-.80,.54,.96],[.70,.51,1.05],[.26,.82,.92]])tree(m,x,0,z,h,'round')}),
 {...part('duck-pond',.75,.37,m=>{pond(m,0,.028,0,.70,.51,0x589ba4)},[1.48,1.10],0x87a15f),foundationShape:'ellipse'},
 part('granite-and-meadow',.92,-.95,m=>{for(const [x,z,w,h] of [[-.35,.03,.80,.48],[.20,.23,.64,.36],[.45,-.19,.68,.51]])cliff(m,x,-.12,z,w,h,w*.75,0xa69f88,MAT.cliff);m.box(-.78,.01,.32,.62,.025,.42,0x90a76c,0)})
]};
