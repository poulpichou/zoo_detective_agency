import {part,type Landmark,type Part} from './types';
import {Mesh,rgb} from '../mesh';
import {MAT,disk,archPanel,roof,banner,pillar,stairs,wheel} from './kit';
import {cliff,tree} from '../regions/kit';
import type {Vec3} from '../math';
const stone=0xc3b89c,edge=0xd0c5aa,shade=0x9b947d,wood=0x8e653b,green=0x547d46,gold=0xc49c47;
const groundPart=(...args:Parameters<typeof part>):Part=>({...part(...args),foundationShape:'tapered',groundBlend:true});
// Reusable simplified relief heads based on the fictional Bearstone guardians, not standalone statues.
export function bearRelief(m:Mesh,x:number,y:number,z:number,s:number){
 m.ellipsoid(x,y+.34*s,z,.31*s,.36*s,.18*s,stone,8,3,undefined,MAT.carvedStone);
 for(const d of [-1,1])m.ellipsoid(x+d*.22*s,y+.61*s,z,.085*s,.09*s,.08*s,edge,5,3,undefined,MAT.carvedStone);
 m.ellipsoid(x,y+.26*s,z+.16*s,.18*s,.106*s,.085*s,edge,7,3,undefined,MAT.carvedStone);
 m.box(x,y+.46*s,z+.12*s,.54*s,.085*s,.10*s,shade,MAT.carvedStone);
 for(const d of [-1,1])m.ellipsoid(x+d*.11*s,y+.37*s,z+.17*s,.025*s,.025*s,.018*s,0x77715e,5,3);
}
function beam(m:Mesh,a:Vec3,b:Vec3,w:number){
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz)||1,n=Math.hypot(dx,dz)||1;
 const u:Vec3=Math.abs(dy/l)>.99?[w/2,0,0]:[-dz/n*w/2,0,dx/n*w/2],v:Vec3=[(dy*u[2]-dz*u[1])/l,(dz*u[0]-dx*u[2])/l,(dx*u[1]-dy*u[0])/l];
 const corners=(p:Vec3)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[p[0]+s*u[0]+t*v[0],p[1]+s*u[1]+t*v[1],p[2]+s*u[2]+t*v[2]] as Vec3);
 const A=corners(a),B=corners(b);for(let i=0;i<4;i++){const j=(i+1)%4;m.quad(A[i],A[j],B[j],B[i],rgb(wood),MAT.timber)}
}
function carvedHall(m:Mesh,w:number,d:number,h:number){
 m.box(0,0,0,w,h,d,stone,MAT.stone);
 m.box(0,h-.09,0,w*1.10,.10,d*1.09,edge,MAT.carvedStone);
 roof(m,0,h,0,w,d,.23,0xb6a37e,MAT.stone);
 archPanel(m,0,.07,d/2+.025,w*.45,h*.70,0x6f5f48,edge,MAT.carvedStone,.07);
 for(const s of [-1,1]){pillar(m,s*w*.39,0,d/2+.02,.10,h,edge);banner(m,s*w*.36,h*.38,d/2+.12,.16,.34,green)}
}
export const stoneworks:Landmark={id:'stoneworks',reference:'assets/cities/stoneworks.webp',parts:[
 groundPart('unfinished-guardian',-1.03,-.61,m=>{
  // Terraced quarry wall, with the Curieux emerging from rough natural stone.
  for(let i=0;i<3;i++)m.box(0,i*.51,-.35-i*.13,2.15-i*.20,.54,1.17-i*.13,i%2?0xb4ae95:stone,MAT.stone);
  cliff(m,-.85,-.12,-.14,.83,1.67,1.2,0xa6a187,MAT.cliff);
  cliff(m,.80,-.10,-.18,.86,1.62,1.2,0xa9a489,MAT.cliff);
  m.ellipsoid(0,.84,.25,.49,.61,.26,stone,8,4,undefined,MAT.carvedStone);
  bearRelief(m,0,1.12,.34,1.18);disk(m,-.13,.88,.52,.31,shade,MAT.carvedStone,10);disk(m,-.13,.88,.535,.25,edge,MAT.carvedStone,10);
  for(const x of [-.58,.46])m.box(x,0,.68,.07,1.05,.07,wood,MAT.timber);
  m.box(-.05,.65,.68,1.24,.075,.39,wood,MAT.timber);
  beam(m,[-.58,.08,.68],[.46,.67,.68],.05);beam(m,[.46,.08,.68],[-.58,.67,.68],.05);
 },[2.24,1.64],0xb2a78f,-7),
 groundPart('great-crane',.10,.16,m=>{
  for(const z of [-.32,.32]){beam(m,[-.40,.08,z],[0,1.42,z],.10);beam(m,[.32,.08,z],[0,1.42,z],.10);beam(m,[0,1.42,z],[.90,1.96,z*.67],.095);beam(m,[-.38,.25,z],[.53,1.68,z],.065)}
  beam(m,[0,1.42,-.32],[0,1.42,.32],.10);beam(m,[.90,1.96,-.21],[.90,1.96,.21],.075);
  wheel(m,-.23,.47,.36,.26,10);
  m.box(.90,.56,0,.025,1.38,.025,wood,MAT.metal);m.box(.90,.29,0,.37,.29,.37,stone,MAT.stone);
 },[.84,.83],0xb2a78f,90),
 groundPart('sculptors-workshop',-1.30,1.12,m=>{
  for(const x of [-.41,.41])for(const z of [-.29,.29])m.box(x,0,z,.085,.68,.085,wood,MAT.timber);
  roof(m,0,.68,0,.94,.70,.24,0xb5a17c,MAT.thatch);
  m.box(0,.02,.20,.61,.27,.40,stone,MAT.stone);m.box(-.18,.30,.24,.22,.21,.21,edge,MAT.carvedStone);
  bearRelief(m,.28,.12,.35,.40);
 },[1.0,.90],0xb5aa92,9),
 groundPart('architects-pavilion',-.10,1.40,m=>{
  carvedHall(m,1.02,.69,.77);m.box(0,.20,.50,.62,.07,.27,0xb8a27a,MAT.timber);
  m.box(0,.27,.45,.49,.028,.19,0xd5c9a2,MAT.panel);stairs(m,0,.42,.62,.32,.14,3);
 },[1.12,1.0],0xb5aa92,-7)
]};
export const pilgrimVillage:Landmark={id:'pilgrim-village',reference:'assets/cities/pilgrim-village.webp',parts:[
 groundPart('hall-of-five-teachings',.67,-.77,m=>{
  m.box(0,0,0,1.55,1.00,1.10,stone,MAT.stone);m.box(0,1.0,0,1.68,.17,1.13,edge,MAT.carvedStone);
  for(let i=0;i<3;i++)m.box(0,1.17+i*.12,-.08,1.58-i*.25,.12,.95-i*.14,stone,MAT.stone);
  archPanel(m,0,.12,.58,.77,.68,0x625743,edge,MAT.carvedStone,.11);
  for(const s of [-1,1])pillar(m,s*.66,.05,.58,.10,.92,edge);
  for(let i=0;i<5;i++)bearRelief(m,-.57+i*.285,1.02,.59,.40);
  stairs(m,0,.61,.91,.50,.13,4);
 },[1.73,1.64],0xb5aa90,-4),
 groundPart('sacred-kitchen',-.88,-.43,m=>{
  carvedHall(m,1.0,.78,.72);m.box(.31,.76,-.17,.18,.43,.18,0xa59a84,MAT.stone);m.cone(.31,1.19,-.17,.15,.11,edge,4,0,MAT.stone);
  m.cone(-.36,.05,.54,.16,.26,0xae8758,7,.10,MAT.brass);
 },[1.12,1.0],0xb5aa90,-10),
 groundPart('terraced-dwellings',-.81,-1.68,m=>{
  for(const [x,z,s,y] of [[-.39,.04,.72,0],[.37,-.19,.61,.13]] as const){const h=new Mesh();carvedHall(h,.83,.68,.56);m.append(h,{x,y,z,yaw:7,scale:s});m.box(x,0,z,.72,y+.025,.59,stone,MAT.stone)}
 },[1.49,.87],0xb5aa90,6),
 {...part('circle-of-five',.48,.82,m=>{
  m.cone(0,0,0,.71,.11,stone,12,.71,MAT.paving);
  for(let i=0;i<5;i++){const a=i*2*Math.PI/5+.30,x=.48*Math.cos(a),z=.48*Math.sin(a);
   m.box(x,.11,z,.20,.17,.19,stone,MAT.carvedStone);m.ellipsoid(x,.38,z,.13,.16,.11,edge,6,3,undefined,MAT.carvedStone);
   m.ellipsoid(x+.09,.48,z,.042,.053,.043,edge,5,3,undefined,MAT.carvedStone);m.ellipsoid(x-.09,.48,z,.042,.053,.043,edge,5,3,undefined,MAT.carvedStone);
   m.tri([0,.125,0],[.24*Math.cos(a-.36),.125,.24*Math.sin(a-.36)],[.38*Math.cos(a),.125,.38*Math.sin(a)],rgb(gold),MAT.carvedStone,true)}
  m.cone(0,.11,0,.15,.13,0xc7b78e,8,.09,MAT.carvedStone);
 },[1.50,1.50],0xb6aa8a),foundationShape:'ellipse'},
 groundPart('amulet-stall',-1.03,.91,m=>{
  m.box(0,.06,0,.76,.16,.56,stone,MAT.stone);for(const x of [-.32,.32])for(const z of [-.25,.25])m.box(x,.19,z,.06,.56,.06,wood,MAT.timber);
  roof(m,0,.75,0,.83,.62,.22,0xbda778,MAT.thatch);
  for(let i=0;i<5;i++)disk(m,-.23+i*.115,.47,.29,.054,gold,MAT.brass,8);
 },[.91,.75],0xb5aa90,11)
]};
