import {part,type Landmark,type Part} from './types';
import {Mesh,rgb} from '../mesh';
import {MAT,roof,cabin,window,wheel,frontBar,stairs,archPanel} from './kit';
import {tree,pond,cliff} from '../regions/kit';
const wood=0x966638,planks=0xb18a55,thatch=0xc7a45c,canvas=0xe4cda0,stone=0xb3ad89;
const groundPart=(...args:Parameters<typeof part>):Part=>({...part(...args),foundationShape:'tapered'});
function canopy(m:Mesh,x:number,y:number,z:number,w:number,d:number,h:number){
 for(const s of [-1,1])for(const t of [-1,1])m.box(x+s*w*.43,y,z+t*d*.43,.065,h,.065,wood,MAT.timber);
 // Beige fabric in the approved Tropico overview, no striped pirate awnings.
 m.quad([x-w*.53,y+h-.12,z+d*.57],[x+w*.53,y+h-.12,z+d*.57],[x+w*.53,y+h+.14,z],[x-w*.53,y+h+.14,z],rgb(canvas),MAT.cloth,true);
 m.quad([x-w*.53,y+h+.14,z],[x+w*.53,y+h+.14,z],[x+w*.53,y+h-.12,z-d*.57],[x-w*.53,y+h-.12,z-d*.57],rgb(0xd8bd8b),MAT.cloth,true);
}
function fruitCrates(m:Mesh,x:number,y:number,z:number,banana=false){
 m.box(x,y,z,.36,.13,.29,planks,MAT.timber);
 for(const [u,v,c] of [[-.10,-.055,banana?0xe6be42:0xdf9733],[.04,-.06,0xe7ba48],[.10,.06,0xd6a53a],[-.06,.08,banana?0xe7c448:0x91a84d]] as const)
  m.ellipsoid(x+u,y+.14,z+v,.075,.045,.055,c,5,3);
}
function woodenTreehouse(m:Mesh,x:number,z:number,h:number){
 m.box(x,0,z,.19,h+.26,.19,wood,MAT.bark);
 m.ellipsoid(x,h+.62,z-.12,.69,.58,.56,0x658f46,7,3,0x497b43);
 m.box(x,h-.09,z,.83,.13,.72,planks,MAT.timber);
 m.box(x,h+.04,z,.61,.42,.53,0xb99660,MAT.timber);
 roof(m,x,h+.46,z,.71,.61,.27,thatch,MAT.thatch,true);
 m.box(x,h+.11,z+.28,.19,.30,.03,0x745337,MAT.panel);
 for(const s of [-1,1])m.box(x+s*.34,h+.02,z+.32,.045,.23,.05,wood,MAT.timber);
 m.box(x,h+.25,z+.32,.73,.04,.05,wood,MAT.timber);
}
export const tropico:Landmark={id:'tropico',reference:'assets/cities/tropico.webp',parts:[
 groundPart('fruit-market',0,.38,m=>{
  m.box(0,0,0,1.60,.14,1.05,0xb19563,MAT.paving);
  for(const x of [-.44,.44]){canopy(m,x,.14,-.17,.76,.68,.66);m.box(x,.14,.12,.65,.21,.35,planks,MAT.timber);fruitCrates(m,x,.35,.17)}
  stairs(m,0,.58,.83,.46,.14,3);
 },[1.74,1.46],0xa99868),
 groundPart('mango-juice-factory',-1.30,-.40,m=>{
  cabin(m,1.14,.91,.92,0xc1a16a,thatch,true);
  m.cone(-.31,.91,-.1,.25,.48,0xb97a46,9,.25,MAT.brass);m.ellipsoid(-.31,1.39,-.1,.25,.12,.25,0xd19858,8,3,undefined,MAT.brass);
  m.box(-.31,1.43,-.1,.09,.25,.09,0xad7448,MAT.brass);m.box(-.16,1.63,-.1,.36,.075,.075,0xb97a46,MAT.brass);
  wheel(m,.35,.53,.48,.19,8);fruitCrates(m,-.3,.0,.60);
 },[1.30,1.25],0xb2a16a,-10),
 groundPart('canopy-treehouses',-.22,-1.42,m=>{
  woodenTreehouse(m,-.57,-.02,1.17);woodenTreehouse(m,.57,.02,1.29);
  for(let i=0;i<6;i++){const x=-.35+i*.14,y=1.17+.018*Math.abs(i-2.5);m.box(x,y,.13,.15,.055,.30,planks,MAT.timber)}
  for(const z of [-.045,.305])m.box(0,1.38,z,.93,.04,.04,wood,MAT.timber);
 },[1.95,.90],0x77934e,5),
 groundPart('monkey-inventors-workshop',1.33,-.43,m=>{
  cabin(m,1.13,.91,.88,0xb49b65,thatch,true);m.box(0,.88,-.04,.83,.52,.69,0xb8965a,MAT.timber);roof(m,0,1.40,-.04,.96,.77,.31,thatch,MAT.thatch);
  // Small original wooden glider displayed beside the workshop.
  m.ellipsoid(.31,.23,.72,.11,.12,.36,wood,6,3,undefined,MAT.timber);m.box(.31,.32,.72,.79,.06,.26,0xd6b884,MAT.timber);m.box(.31,.22,.96,.32,.045,.13,wood,MAT.timber);
  m.box(.31,.31,.37,.44,.045,.06,wood,MAT.timber);
 },[1.35,1.45],0xbaa36d,12),
 groundPart('banana-warehouse',1.23,1.05,m=>{
  m.box(0,0,0,1.09,.67,.81,0xb58c51,MAT.timber);roof(m,0,.67,0,1.13,.88,.39,thatch,MAT.thatch);
  m.box(0,.04,.42,.54,.53,.035,0x63492f,MAT.panel);
  // Large banana emblem, with a curved silhouette of three flat colored segments.
  for(let i=0;i<6;i++){const a=(i*.17+.14)*Math.PI,b=((i+1)*.17+.14)*Math.PI;const pt=(t:number,r:number)=>[.01+r*Math.cos(t),.80-r*Math.sin(t),.47] as const;m.quad(pt(a,.19),pt(b,.19),pt(b,.10),pt(a,.10),rgb(0xe5bf41),MAT.brass,true)}
  fruitCrates(m,-.40,0,.59,true);fruitCrates(m,.39,0,.58,true);
  m.box(.65,0,-.08,.075,1.15,.075,wood,MAT.timber);m.box(.43,1.10,-.08,.48,.07,.07,wood,MAT.timber);m.box(.23,.78,-.08,.025,.34,.025,0x886841,MAT.metal);
 },[1.45,1.15],0xb29a66,-8)
]};
// Provisional city reservation: waterfall remains in the Bearstone landscape per P3.29.
export const bananaFalls:Landmark={id:'banana-falls',reference:'doc/design/world-map.md',parts:[
 groundPart('jungle-ruin',0,-.15,m=>{
  for(let i=0;i<3;i++)m.box(0,i*.18,0,1.33-i*.28,.19,1.12-i*.20,stone,MAT.moss);
  m.box(0,.54,0,.55,.36,.47,0xb0a58d,MAT.carvedStone);m.box(0,.62,.25,.19,.27,.035,0x56543f,MAT.stone);
  stairs(m,0,.46,.42,.43,.52,5);
  tree(m,-.76,0,.26,1.1,'palm');tree(m,.75,0,-.27,1.24,'palm');
 },[1.45,1.3],0x9e9b73,9)
]};
// Concept-only floating settlement: magical island above luminous spring, no new playable scenes.
export const canopyCity:Landmark={id:'canopy-city',reference:'doc/design/world.md',parts:[
 {...part('luminous-spring',0,0,m=>{
  pond(m,0,.034,0,.88,.62,0x65c7c5);
  for(const [x,z] of [[-.75,-.24],[.71,.25],[.18,.57]])cliff(m,x,-.04,z,.36,.20,.25,0x9da78a,MAT.moss);
 },[1.90,1.36],0x77935f),foundationShape:'ellipse'},
 groundPart('floating-market-and-library',0,0,m=>{
  // Underside is a tapered suspended rock, with clear air below it, not a stilt building.
  m.ellipsoid(0,1.35,0,.99,.34,.72,0xa39d7d,9,3,undefined,MAT.cliff);m.cone(0,1.63,0,1.02,.10,0x7b9d55,9,.93,0);
  const hut=new Mesh();cabin(hut,.66,.59,.59,0xc0ae78,thatch,true);m.append(hut,{x:-.38,y:1.73,z:-.08,yaw:-10,scale:1});
  canopy(m,.41,1.73,.08,.66,.63,.59);fruitCrates(m,.41,1.73,.12);
  // Narrow skyport deck and bronze-turquoise observatory.
  m.box(.91,1.68,0,.73,.08,.40,planks,MAT.timber);
  m.box(.02,1.73,-.38,.38,.59,.34,0xb9a97a,MAT.plaster);m.ellipsoid(.02,2.31,-.38,.25,.18,.23,0x62a5a1,7,3,undefined,MAT.brass);
  tree(m,-.83,1.60,-.04,.85,'round');
 },undefined,undefined,0)
]};
