// Provisional Deadlands landmark: recognizable tall whimsical manor, no new city art.
import {part,type Landmark} from './types';
import {roof,window,MAT} from './kit';
import {pond} from '../regions/kit';
import {rgb,type Mesh} from '../mesh';
function pumpkin(m:Mesh,x:number,z:number,r:number){
 m.ellipsoid(x,r*.69,z,r,r*.66,r,0xd28a3f,7,3,0xb86b32,MAT.plaster);m.box(x,r*1.29,z,.09,r*.36,.09,0x69734c,MAT.timber);
}
export const pumpkinHollow:Landmark={id:'pumpkin-hollow',reference:'doc/design/world-map.md',parts:[
 {...part('haunted-manor',-.48,-.38,m=>{
  const wall=0x898074,dark=0x4e424b;
  m.box(0,0,0,1.38,1.76,1.05,wall,MAT.stone);roof(m,0,1.76,0,1.38,1.05,.66,dark,MAT.slate);
  m.box(-.67,0,-.15,.62,2.37,.64,0x968778,MAT.stone);m.cone(-.67,2.37,-.15,.48,.93,dark,4,.035,MAT.slate);
  m.box(.52,1.76,-.26,.16,.66,.17,0x716056,MAT.stone);
  for(const x of [-.42,.41])for(const y of [.52,1.19])window(m,x,y,.55,.23,.34);
  m.box(0,.06,.55,.41,.71,.065,0x554737,MAT.panel);
  window(m,-.67,1.78,.19,.15,.32);m.box(0,.0,.69,.68,.09,.33,0x958777,MAT.paving);
 },[1.94,1.48],0x8d8674,-9),foundationShape:'tapered',groundBlend:true,skirtWidth:.35},
 part('abandoned-workshop',1.03,.02,m=>{
  m.box(0,0,0,.94,.83,.84,0x8e8269,MAT.plaster);roof(m,0,.83,0,.94,.84,.41,0x554a49,MAT.slate);m.box(0,.02,.44,.44,.62,.04,0x504b40,MAT.panel);
  m.box(.39,.85,-.16,.14,.48,.14,0x82725e,MAT.metal);m.box(0,.71,.45,.48,.055,.045,0x796956,MAT.timber);
 },[1.07,.95],0x8b826b,12),
 {...part('pumpkin-square',0,1.12,m=>{
  pumpkin(m,-.59,.0,.35);pumpkin(m,.08,.17,.42);pumpkin(m,.62,-.12,.28);
  m.quad([-.91,.016,-.32],[.90,.016,-.32],[.90,.016,.53],[-.91,.016,.53],rgb(0x9a8c72),MAT.paving);
 },[1.88,.94],0x8f846d),foundationShape:'tapered',groundBlend:true,skirtWidth:.25},
 {...part('marsh-pool',-2.45,1.43,m=>{
  pond(m,0,.025,0,1.10,.60,0x425e59);
  for(const x of [-.82,.83]){m.box(x,0,-.39,.10,.83,.10,0x514a3d,MAT.bark);m.box(x+.17,.54,-.39,.34,.075,.075,0x665741,MAT.bark)}
 },[2.27,1.31],0x81856c),foundationShape:'ellipse',groundBlend:true,skirtWidth:.3},
 {...part('marsh-pool-east',2.3,1.57,m=>{pond(m,0,.025,0,.87,.45,0x405b56)},[1.85,1.02],0x81856c),foundationShape:'ellipse',groundBlend:true,skirtWidth:.3}
]};
