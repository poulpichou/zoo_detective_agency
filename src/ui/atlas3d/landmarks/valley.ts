// Provisional Valley miniatures based on the working catalogue, not approved city panoramas.
import {Mesh,rgb,type Material} from '../mesh';
import {part,type Landmark,type Part} from './types';
import {MAT,roof,disk,window,wheel,frontBar} from './kit';
import {pond,cliff} from '../regions/kit';
import type {Vec3} from '../math';
const reference='doc/design/world-map.md',wood=0x9d754b,cream=0xe1c99e,slate=0x637b79,brass=0xc09a52;
const base=(...args:Parameters<typeof part>):Part=>({...part(...args),foundationShape:'tapered',groundBlend:true,skirtWidth:.28});
function shed(m:Mesh,w:number,d:number,h:number,wall:number,top:number,mat:Material=MAT.timber){
 m.box(0,0,0,w,h,d,wall,mat);roof(m,0,h,0,w,d,.32,top,MAT.slate);
 m.box(0,.03,d/2+.025,w*.37,h*.75,.045,0x684e37,MAT.panel);window(m,-w*.34,h*.42,d/2+.025,w*.22,h*.31);
}
function awning(m:Mesh,x:number,z:number,w:number,d:number,h:number,color:number){
 for(const dx of [-w*.43,w*.43])for(const dz of [-d*.39,d*.39])m.box(x+dx,0,z+dz,.06,h,.06,wood,MAT.timber);
 m.box(x,.05,z,w*.92,.33,d*.8,wood,MAT.timber);
 for(let i=0;i<4;i++){const a=x-w/2+i*w/4,b=a+w/4;m.quad([a,h+.15,z-d/2],[b,h+.15,z-d/2],[b,h,z+d/2],[a,h,z+d/2],rgb(i%2?cream:color),MAT.cloth,true)}
}
function log(m:Mesh,x:number,y:number,z:number,r:number,d:number){
 const a=[x,y,z] as const;
 for(let i=0;i<7;i++){const l=i*Math.PI*2/7,k=(i+1)*Math.PI*2/7,p=(t:number,zz:number):Vec3=>[x+Math.cos(t)*r,y+Math.sin(t)*r,zz];m.quad(p(l,z-d/2),p(k,z-d/2),p(k,z+d/2),p(l,z+d/2),rgb(0x92663b),MAT.bark);m.tri([a[0],a[1],z+d/2],p(l,z+d/2),p(k,z+d/2),rgb(0xd5b47d),MAT.timber)}
}
export const woodwork:Landmark={id:'woodwork',reference,parts:[
 base('sawmill',-.55,-.56,m=>{
  shed(m,1.46,1.05,.83,0xb08b5c,0x77674e);
  for(const x of [-.45,.45])log(m,x,.17,.83,.16,.82);log(m,0,.36,.83,.14,.82);
  const sawX=.88;for(const z of [-.20,.29])m.box(sawX,.0,z,.075,.77,.075,wood,MAT.timber);
  m.box(sawX,.37,.07,.52,.09,.62,wood,MAT.timber);disk(m,sawX,.50,.36,.25,0x929a91,MAT.metal,10);disk(m,sawX,.50,.366,.07,brass,MAT.brass,7);
 },[2.2,1.7],0xb6aa84,-12),
 base('llama-carving-workshop',1.03,.36,m=>{
  awning(m,0,0,1.26,.84,.86,0x77875a);
  const c=0xc29a64;m.box(0,.02,.83,.86,.12,.43,wood,MAT.timber);
  m.ellipsoid(-.10,.56,.83,.35,.25,.16,c,6,3,undefined,MAT.timber);
  for(const x of [-.28,.12])m.box(x,.14,.83,.10,.38,.14,c,MAT.timber);
  m.box(.15,.53,.83,.15,.60,.15,c,MAT.timber);m.ellipsoid(.25,1.15,.83,.18,.13,.12,c,6,3,undefined,MAT.timber);
  for(const x of [.14,.25])m.box(x,1.24,.83,.06,.19,.08,c,MAT.timber);
 },[1.45,1.55],0xb7a77c,14),
 base('crate-yard',-.67,1.22,m=>{
  for(const [x,z,s] of [[-.40,0,.42],[.05,.08,.35],[.48,-.10,.40],[.05,.08,.25]])m.box(x,s===.25?.35:0,z,s,s,s,0xb28b55,MAT.timber);
  for(const x of [-.55,.53])m.box(x,0,-.30,.09,.62,.09,wood,MAT.bark);
  m.box(0,.59,-.30,1.16,.10,.12,wood,MAT.timber);
 },[1.35,.82],0xb8aa80,-5)
]};
export const freiroom:Landmark={id:'freiroom',reference,parts:[
 base('great-food-court',0,-.55,m=>{
  // Covered dining hall with four stalls under one broad canopy and a tall shared roof.
  for(const x of [-.81,0,.81])for(const z of [-.54,.54])m.box(x,0,z,.09,1.12,.09,wood,MAT.timber);
  for(let i=0;i<8;i++){
   const a=-1+i*.25,b=a+.25,c=rgb(i%2?0xe5d0a3:0xa75f49);
   m.quad([a,1.12,.67],[b,1.12,.67],[b,1.58,0],[a,1.58,0],c,MAT.cloth,true);
   m.quad([a,1.58,0],[b,1.58,0],[b,1.12,-.67],[a,1.12,-.67],c,MAT.cloth,true);
  }
  m.box(0,1.56,0,2.0,.045,.08,wood,MAT.timber);
  for(let i=0;i<4;i++){const x=-.63+i*.42;m.box(x,.0,-.14,.38,.44,.56,i%2?0xb9a17a:0xbf8f55,MAT.timber);m.box(x,.61,.16,.34,.16,.06,[0xa74c40,0x708b58,0xd6a751,0x56898b][i],MAT.cloth)}
  for(const x of [-.48,.48]){m.box(x,.05,.82,.14,.26,.15,wood,MAT.timber);m.box(x,.31,.82,.48,.07,.35,0xbf9867,MAT.timber)}
 },[1.98,1.75],0xbfae82,5),
 base('open-food-stalls',1.17,.78,m=>{
  awning(m,-.48,0,.72,.60,.74,0x668a6e);awning(m,.34,.14,.72,.60,.74,0xc58d40);awning(m,.02,.79,.72,.60,.74,0xb45847);
 },[1.74,1.68],0xbba981,-12),
 base('strawberry-farm',-1.34,.68,m=>{
  for(let i=0;i<3;i++){const x=(i-1)*.34;m.box(x,0,0,.26,.055,.94,0x99764e,MAT.moss);for(let j=0;j<3;j++){const z=(j-1)*.29;m.cone(x,.055,z,.105,.15,0x69934d,4,0,0);m.ellipsoid(x+.07,.12,z+.04,.044,.06,.046,0xbd4f45,5,2,undefined,MAT.plaster)}}
  m.box(0,0,.63,.46,.28,.29,wood,MAT.timber);
 },[1.12,1.48],0xbcac86,11)
]};
function highTop(m:Mesh){
 // Original simple leather high-top, built from a continuous stepped profile with no branding.
 const profile=[[-.80,.82,.30],[-.30,.95,.32],[-.08,.69,.34],[.24,.38,.36],[.66,.31,.33],[.83,.20,.24]] as const;
 const sole=.14,body=0x567e76,light=0xd9caad;
 for(let i=1;i<profile.length;i++){
  const [x,h,w]=profile[i-1],[u,k,v]=profile[i];
  for(const s of [-1,1]){
   m.quad([x,sole,s*w],[u,sole,s*v],[u,k,s*v],[x,h,s*w],rgb(body),MAT.plaster,true);
   m.quad([x,.05,s*w],[u,.05,s*v],[u,sole,s*v],[x,sole,s*w],rgb(light),MAT.plaster,true);
  }
  m.quad([x,h,-w],[x,h,w],[u,k,v],[u,k,-v],rgb(0x72988e),MAT.plaster);
 }
 for(const [x,h,w] of [profile[0],profile.at(-1)!])m.quad([x,.05,-w],[x,.05,w],[x,h,w],[x,h,-w],rgb(body),MAT.plaster,true);
 for(let i=0;i<3;i++){const x=-.14+i*.13,y=.66-i*.10;frontBar(m,[x-.065,y-.025,.37],[x+.065,y+.055,.37],.055,light,MAT.plaster)}
 m.ellipsoid(-.55,.95,0,.15,.027,.19,0x4b463a,6,2,undefined,MAT.panel);
 m.quad([.24,.391,-.36],[.24,.391,.36],[.66,.321,.33],[.66,.321,-.33],rgb(light),MAT.plaster,true);
}
export const sneakerCity:Landmark={id:'sneaker-city',reference,parts:[
 base('high-top-museum',-.28,-.45,m=>{
  m.box(0,0,0,1.47,.80,.97,0xc5c1b1,MAT.stone);roof(m,0,.8,0,1.47,.97,.22,slate,MAT.slate);
  m.box(0,.04,.51,.62,.60,.06,0x655444,MAT.panel);for(const x of [-.48,.48])window(m,x,.29,.51,.23,.29);
  m.box(0,1.02,0,1.82,.13,.76,0xb9ad94,MAT.paving);
  const boot=new Mesh();highTop(boot);m.append(boot,{x:0,y:1.15,z:0,yaw:8,scale:1.06});
 },[1.7,1.12],0xb5aa90,-7),
 base('cobblers-and-sneaker-market',1.04,.44,m=>{
  shed(m,.89,.72,.72,cream,slate,MAT.plaster);
  awning(m,-.04,.56,.88,.45,.66,0x70918a);
  const shoe=new Mesh();highTop(shoe);m.append(shoe,{x:-.20,y:.37,z:.67,yaw:8,scale:.26});m.append(shoe,{x:.19,y:.37,z:.67,yaw:-9,scale:.26});
 },[1.04,1.54],0xb9ac90,15),
 base('comfort-contest',-.82,.9,m=>{
  for(const x of [-.40,.40]){m.box(x,.06,0,.54,.19,.60,wood,MAT.timber);m.box(x,.25,0,.47,.12,.53,0x9db19b,MAT.cloth);m.box(x,.36,-.24,.50,.37,.13,0x9db19b,MAT.cloth)}
 },[1.44,.73],0xb9ae92,9)
]};
// Honey Hollow's art production is explicitly paused. This is a small removable confectionery reservation.
export const honeyHollow:Landmark={id:'honey-hollow',reference:'doc/design/world-identity.md',parts:[
 base('confectionery-factory',-.36,-.48,m=>{
  m.box(0,0,0,1.37,.85,1.0,0xd5b98c,MAT.plaster);roof(m,0,.85,0,1.37,1,.32,0x956b5b,MAT.terracotta);
  for(const x of [-.46,.46])window(m,x,.35,.52,.24,.30);
  m.box(0,0,.52,.40,.65,.055,0x765546,MAT.panel);
  m.cone(-.53,.90,-.26,.14,.87,0xb69a72,6,.16,MAT.stone);m.cone(-.53,1.77,-.26,.19,.09,0xe0c399,6,.16,MAT.brass);
  // Large candy-swirl sign and striped shop awning, restrained warm colors.
  disk(m,0,1.31,.65,.35,0xe4b58b,MAT.plaster,10);
  for(let i=0;i<10;i++){const a=i*.58,r=.030+i*.029;disk(m,r*Math.cos(a),1.31+r*Math.sin(a),.658,.046,0xa96c65,MAT.cloth,5)}
 },[1.57,1.3],0xbba983,6),
 base('sweet-shop',.80,.60,m=>{shed(m,.88,.74,.67,0xdcc39e,0x956b5b,MAT.plaster);awning(m,0,.52,.87,.43,.65,0xc18b70)},[1.08,1.32],0xbba783,-12),
 base('confectionery-garden',-.78,1.0,m=>{for(const [x,z,h] of [[-.32,-.05,.75],[.35,.06,.91]]){m.box(x,0,z,.06,h,.06,0xb28d65,MAT.timber);m.ellipsoid(x,h,z,.24,.24,.12,0xd7ac7d,7,3,undefined,MAT.plaster);disk(m,x,h,z+.13,.12,0xb97869,MAT.cloth,8)}},[1.14,.66],0xb9a980,8)
]};
export const kangarooSprings:Landmark={id:'kangaroo-springs',reference,parts:[
 base('engineering-laboratory',-.70,-.55,m=>{
  m.box(0,0,0,1.28,.94,.94,0xb4a184,MAT.stone);roof(m,0,.94,0,1.28,.94,.31,0x85725c,MAT.slate);
  m.box(0,.05,.48,.57,.65,.05,0x775d41,MAT.panel);wheel(m,0,.93,.51,.25,8);
  m.cone(-.48,.94,-.29,.13,.68,0x977b57,6,.13,MAT.metal);m.cone(-.48,1.62,-.29,.17,.09,brass,6,.14,MAT.brass);
 },[1.50,1.12],0xb4aa85,8),
 base('clockwork-test-yard',.88,.06,m=>{
  // A small whimsical brass automaton, neither futuristic nor a playable character.
  m.box(0,0,0,.83,.09,.70,0xb59f78,MAT.paving);
  for(const x of [-.19,.19]){m.box(x,.09,0,.14,.38,.17,0x837258,MAT.metal);m.box(x,.09,.10,.23,.09,.28,brass,MAT.brass)}
  m.box(0,.47,0,.58,.48,.35,0xae8f53,MAT.brass);wheel(m,0,.69,.19,.14,6);
  m.ellipsoid(0,1.16,0,.32,.25,.25,0xe4bd73,7,3,undefined,MAT.brass);
  for(const x of [-.11,.11])disk(m,x,1.16,.257,.075,0x504c43,MAT.metal,7);
  for(const x of [-.40,.40]){m.box(x,.5,0,.12,.37,.14,0x887451,MAT.metal);m.ellipsoid(x,.49,0,.09,.09,.09,brass,5,2,undefined,MAT.brass)}
 },[1.12,.95],0xb5a781,-12),
 {...base('hot-springs',-.15,1.03,m=>{
  pond(m,0,.035,0,.79,.49,0x6cb6ad);
  for(const [x,z] of [[-.66,-.34],[.62,.31],[.12,-.46]])cliff(m,x,-.04,z,.34,.20,.26,0xa99d7e,MAT.cliff);
  m.box(0,.02,.49,.67,.075,.17,wood,MAT.timber);
 },[1.76,1.12],0xb9ac83),foundationShape:'ellipse'}
]};
