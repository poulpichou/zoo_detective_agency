import {part as rigidPart,type Landmark,type Part} from './types';
import {Mesh,rgb} from '../mesh';
import {archPanel,roof,pillar,stairs,window,MAT} from './kit';
import {cliff,pond,tree} from '../regions/kit';
const part=(...args:Parameters<typeof rigidPart>):Part=>({...rigidPart(...args),foundationShape:'tapered',groundBlend:true});
const draft='doc/design/world-consolidation.md',sand=0xd7b37e,cream=0xe9cda0,roofTint=0xb98e62;
function sandstoneHouse(m:Mesh,w:number,d:number,h:number){
 m.box(0,0,0,w,h,d,sand,MAT.plaster);m.box(0,h-.03,0,w*1.07,.12,d*1.08,cream,MAT.stone);
 for(const x of [-w*.38,w*.38])m.box(x,h+.08,0,.11,.12,d*.95,cream,MAT.stone);
 archPanel(m,0,.02,d/2+.02,w*.30,h*.70,0x785b41,cream,MAT.panel,.05);
 for(const x of [-w*.32,w*.32])window(m,x,h*.47,d/2+.025,w*.16,h*.26);
}
export const oasisTown:Landmark={id:'oasis-town',reference:draft,parts:[
 part('sandstone-market-hall',-.42,-.55,m=>{
  m.box(0,0,0,1.76,.94,.92,cream,MAT.plaster);roof(m,0,.94,0,1.76,.96,.33,roofTint,MAT.terracotta);
  for(const x of [-.56,0,.56])archPanel(m,x,.06,.48,.35,.72,0x8e6747,0xe9cda0,MAT.carvedStone,.07);
  for(const d of [-1,1])m.box(d*.85,0,.37,.12,1.06,.16,0xe4c89a,MAT.stone);
 },[1.90,1.1],sand,-4),
 part('oasis-houses',.87,.31,m=>{sandstoneHouse(m,.81,.74,.89);m.append(houseMesh(),{x:.91,y:0,z:-.25,yaw:9,scale:.81})},[2.6,1.0],sand,8),
 part('water-courtyard',-.72,1.02,m=>{
  pond(m,0,.04,0,.60,.40,0x56a9ab);
  for(const [x,z,h] of [[-.65,.18,1.25],[.58,-.28,1.17],[-.58,-.39,.95]])tree(m,x,0,z,h,'palm');
  m.box(0,.02,.48,.70,.08,.20,0xd3b78b,MAT.paving);
 },[1.5,1.05],0xd6b881)
]};
function houseMesh(){const m=new Mesh();sandstoneHouse(m,.82,.78,.85);return m}
export const dinoValley:Landmark={id:'dino-valley',reference:draft,parts:[
 part('natural-history-gallery',0,-.38,m=>{
  m.box(0,0,0,2.83,1.18,1.34,cream,MAT.stone);
  m.box(0,1.17,0,2.99,.13,1.47,0xd9b787,MAT.carvedStone);
  roof(m,0,1.30,0,2.86,1.34,.49,0x9c9075,MAT.metal);
  // Repeated high gallery windows, a sandstone portico, and a central pediment.
  for(const x of [-1.09,-.70,.70,1.09]){archPanel(m,x,.35,.69,.25,.68,0xb5a48c,cream,MAT.brass,.045);pillar(m,x+.16,.02,.70,.09,1.08,cream)}
  m.box(0,0,.73,.95,1.37,.35,0xe6c99b,MAT.stone);
  roof(m,0,1.37,.73,1.07,.43,.28,roofTint,MAT.stone);
  archPanel(m,0,.08,.92,.47,1.05,0x795b44,cream,MAT.carvedStone,.08);stairs(m,0,1.0,.98,.37,.17,4);
 },[3.06,2.35],0xcbb283),
 part('dinosaur-monument',0,1.25,m=>{
  // Long-necked dinosaur in front of the gallery, rendered as a single recognizable silhouette.
  m.box(0,0,0,1.50,.10,.61,0xc8ab80,MAT.paving);
  const bronze=0x9e8965;
  m.ellipsoid(-.16,.58,0,.52,.28,.23,bronze,8,4,undefined,MAT.carvedStone);
  for(const x of [-.43,.13])for(const z of [-.15,.15])m.box(x,.10,z,.11,.43,.11,bronze,MAT.carvedStone);
  m.ellipsoid(.20,.73,0,.17,.35,.16,bronze,7,4,undefined,MAT.carvedStone);
  m.ellipsoid(.33,1.04,0,.12,.36,.12,bronze,7,4,undefined,MAT.carvedStone);
  m.ellipsoid(.49,1.32,0,.21,.11,.12,bronze,7,3,undefined,MAT.carvedStone);
  m.ellipsoid(-.63,.54,0,.31,.10,.09,bronze,7,3,undefined,MAT.carvedStone);
  m.ellipsoid(-.88,.46,0,.24,.055,.06,bronze,6,3,undefined,MAT.carvedStone);
 },[1.52,.64],0xd2b888,-22)
]};
export const desertsBird:Landmark={id:'lions-rock',reference:draft,parts:[
 part('carved-desert-bird',0,0,m=>{
  const rock=0xb79462,light=0xd3ad77;
  cliff(m,0,-.20,-.20,3.0,2.16,2.4,rock,MAT.cliff);
  m.ellipsoid(0,1.70,.23,.47,.80,.43,light,8,4,undefined,MAT.carvedStone);
  m.ellipsoid(0,2.55,.40,.33,.43,.31,light,8,4,undefined,MAT.carvedStone);
  // Falcon beak and open wings, all carved from the same sandstone.
  m.tri([-.20,2.60,.62],[.20,2.60,.62],[0,2.38,1.05],rgb(0x977548),MAT.carvedStone,true);
  m.tri([-.20,2.60,.62],[0,2.71,.69],[0,2.38,1.05],rgb(0xb28a58),MAT.carvedStone,true);
  m.tri([.20,2.60,.62],[0,2.71,.69],[0,2.38,1.05],rgb(0xa78452),MAT.carvedStone,true);
  for(const d of [-1,1]){
   const p=[d*.34,2.03,.21] as const,q=[d*1.50,2.14,.04] as const,r=[d*.96,1.24,.43] as const;
   m.tri(p,q,r,rgb(light),MAT.cliff,true);m.tri(p,r,[d*.24,1.23,.58],rgb(rock),MAT.cliff,true);
   m.ellipsoid(d*.17,2.60,.64,.045,.044,.025,0x776044,5,3,undefined,MAT.carvedStone);
  }
  archPanel(m,0,.02,1.08,.59,.66,0x69503d,light,MAT.cliff,.10);stairs(m,0,1.16,.63,.45,.17,4);
 },[3.1,2.6],0xbf9e70),
 part('rock-side-house',-1.45,1.1,m=>sandstoneHouse(m,.79,.65,.64),[.84,.78],sand,-12)
]};

// Compact provisional atlas miniatures; the approved full-resolution city illustrations are unchanged.
function workshop(id:string,glass:boolean):Landmark{return {id,reference:'doc/design/sand-world-release-v01.md',parts:[
 part(id+'-hall',0,0,m=>{
  m.box(0,0,0,1.55,.74,1.06,cream,MAT.stone);
  roof(m,0,.74,0,1.65,1.12,.36,0x9badae,MAT.metal);
  for(const x of [-.49,0,.49])archPanel(m,x,.06,.55,.34,.57,0x6d5140,cream,MAT.carvedStone,.05);
  if(glass)m.box(.49,.75,-.30,.22,.47,.22,0xb38a65,MAT.carvedStone);
  else{m.box(0,.75,.38,.42,.37,.12,0xa5845c,MAT.brass);m.ellipsoid(0,.93,.46,.14,.14,.04,0xe5cc98,8,4,undefined,MAT.brass)}
 },[1.65,1.12],sand)
]}}
export const crystalWorks=workshop('crystal-works',true),compassWorks=workshop('compass-works',false);
export const quietRock:Landmark={id:'quiet-rock',reference:'doc/design/sand-world-release-v01.md',parts:[
 part('rock-refuge',0,0,m=>{
  cliff(m,0,-.18,0,2.1,1.55,1.6,0xb99a72,MAT.cliff);
  archPanel(m,0,0,.70,.48,.67,0x70533b,cream,MAT.carvedStone,.08);
 },[2.2,1.7],sand)
]};
