import {part,type Landmark,type Part} from './types';
import {Mesh,rgb,type Material} from '../mesh';
import {roof,cabin,window,archPanel,disk,frontBar,MAT} from './kit';
import {cliff,tree} from '../regions/kit';
import type {Vec3} from '../math';
const wood=0x8b5b35,planks=0xa87948,dark=0x62432c,thatch=0xb89753,brass=0xc79d50,canvas=0xe3d2a5;
const maritime=(floor:number,p:Part):Part=>({...p,fixedFloor:floor});
function beam(m:Mesh,a:Vec3,b:Vec3,w:number,color=wood,mat:Material=MAT.timber){
 // Square beam between arbitrary endpoints: vertical pilings, inclined braces and stays.
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dy,dz)||1;
 const n=Math.hypot(dx,dz)||1,u:Vec3=Math.abs(dy/l)>.99?[w/2,0,0]:[-dz/n*w/2,0,dx/n*w/2],v:Vec3=[(dy*u[2]-dz*u[1])/l,(dz*u[0]-dx*u[2])/l,(dx*u[1]-dy*u[0])/l];
 const corners=(p:Vec3)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[p[0]+s*u[0]+t*v[0],p[1]+s*u[1]+t*v[1],p[2]+s*u[2]+t*v[2]] as Vec3);
 const A=corners(a),B=corners(b);for(let i=0;i<4;i++){const j=(i+1)%4;m.quad(A[i],A[j],B[j],B[i],rgb(color),mat)}
}
function awning(m:Mesh,x:number,y:number,z:number,w:number,d:number){
 for(let i=0;i<6;i++){const a=x-w/2+i*w/6,b=a+w/6;m.quad([a,y,z],[b,y,z],[b,y-.17,z+d],[a,y-.17,z+d],rgb(i%2?0xd9c294:0xa65739),MAT.cloth,true)}
 for(const s of [-1,1])m.box(x+s*w*.45,0,z+d,.055,y-.17,.055,wood,MAT.timber);
}
function jetty(m:Mesh,w:number,d:number){
 m.box(0,-.13,0,w,.13,d,planks,MAT.timber);
 for(const x of [-w*.42,w*.42])for(const z of [-d*.42,0,d*.42]){
  m.box(x,-.85,z,.13,.98,.13,dark,MAT.timber);
  m.box(x,.0,z,.10,.23,.10,wood,MAT.timber);
 }
 for(let i=0;i<5;i++)m.box(0,-.005,-d/2+i*d/5,w,.018,.025,0x91673f,MAT.timber);
}
export const pirateVillage:Landmark={id:'pirate-village',reference:'assets/cities/pirate-village.webp',parts:[
 part('harbor-inn',-.78,-.76,m=>{
  cabin(m,1.36,1.02,.96,0xb38a58,thatch,true);
  m.box(0,.93,-.06,1.0,.66,.74,0xb38b5f,MAT.timber);roof(m,0,1.59,-.06,1.02,.8,.34,thatch,MAT.thatch);
  m.box(0,.92,.49,1.24,.10,.34,planks,MAT.timber);
  for(const x of [-.55,0,.55])m.box(x,.99,.65,.055,.28,.055,wood,MAT.timber);m.box(0,1.25,.65,1.2,.06,.065,wood,MAT.timber);
  window(m,0,1.15,.33,.28,.31);awning(m,0,.82,.54,1.24,.47);
 },[1.48,1.50],0xa88c61,-9),
 part('tavern',.94,-.85,m=>{
  cabin(m,1.18,.99,1.04,0xb58a59,thatch,true);
  m.box(0,.23,.53,.38,.34,.06,dark,MAT.panel);disk(m,0,.43,.57,.10,brass,MAT.brass,8);
  m.box(-.45,1.11,-.23,.19,.62,.20,0x9b866c,MAT.stone);
 },[1.27,1.30],0xa88c61,14),
 part('market-stalls',-.92,.95,m=>{
  cabin(m,1.2,.82,.72,0xb79260,thatch,true);awning(m,0,.69,.44,1.2,.55);
  for(const x of [-.38,.31])m.box(x,0,.80,.23,.25,.22,0xab7b47,MAT.timber);
 },[1.3,1.42],0xb39b70,5),
 part('open-shipyard',.92,.93,m=>{
  const w=1.18,d=.95;
  for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])m.box(x,0,z,.10,1.02,.10,wood,MAT.timber);
  roof(m,0,1.02,0,w,d,.38,thatch,MAT.thatch);
  // Unfinished small hull under the open workshop, not a second ship destination.
  m.ellipsoid(0,.30,0,.47,.23,.28,0xa27849,8,3,undefined,MAT.timber);
  for(const x of [-.35,.35])m.box(x,0,0,.09,.25,.66,wood,MAT.timber);
  m.box(.39,0,.48,.30,.21,.25,planks,MAT.timber);
 },[1.30,1.09],0xb39b70,-8),
 part('watchtower',2.14,.12,m=>{
  for(const x of [-.27,.27])for(const z of [-.27,.27])m.box(x,0,z,.09,1.53,.09,wood,MAT.timber);
  for(const z of [-.28,.28]){beam(m,[-.27,.18,z],[.27,1.17,z],.055);beam(m,[.27,.18,z],[-.27,1.17,z],.055)}
  m.box(0,1.14,0,.67,.12,.67,planks,MAT.timber);roof(m,0,1.54,0,.72,.72,.33,thatch,MAT.thatch);
  for(const z of [-.29,.29])m.box(0,1.34,z,.62,.07,.06,wood,MAT.timber);
 },[.67,.67],0xb39b70,10),
 maritime(.52,part('waterfront-quay',.30,2.25,m=>jetty(m,2.85,.76))),
 maritime(.51,part('landing-pier',1.55,3.18,m=>jetty(m,.65,1.42))),
 part('harbor-palms',-2.15,-.18,m=>{tree(m,0,0,0,1.50,'palm');tree(m,-.48,0,-.50,1.14,'palm')})
]};
function shipHull(m:Mesh){
 const sections=[[-1.65,.02,.45],[-1.30,.35,.36],[-.70,.49,.37],[.35,.48,.38],[1.0,.39,.46],[1.38,.31,.64]] as const;
 for(let i=1;i<sections.length;i++){const [x,w,h]=sections[i-1],[u,v,k]=sections[i];
  for(const s of [-1,1]){
   m.quad([x,-.16,s*w*.46],[u,-.16,s*v*.46],[u,.13,s*v],[x,.13,s*w],rgb(0x65452d),MAT.timber);
   m.quad([x,.13,s*w],[u,.13,s*v],[u,k,s*v*.92],[x,h,s*w*.92],rgb(0x96633b),MAT.timber);
   m.quad([x,h-.08,s*w*.94],[u,k-.08,s*v*.94],[u,k,s*v*.95],[x,h,s*w*.95],rgb(brass),MAT.brass);
  }
  m.quad([x,h,-w*.92],[u,k,-v*.92],[u,k,v*.92],[x,h,w*.92],rgb(planks),MAT.timber);
 }
 m.quad([1.38,-.16,-.14],[1.38,-.16,.14],[1.38,.64,.29],[1.38,.64,-.29],rgb(dark),MAT.timber);
 for(const x of [-.86,-.40,.06,.52])for(const s of [-1,1])m.box(x,.20,s*.456,.15,.14,.04,dark,MAT.panel);
 // Tall ornate stern cabin and high curved prow.
 m.box(.98,.43,0,.69,.43,.64,dark,MAT.timber);m.box(.98,.82,0,.75,.10,.72,planks,MAT.timber);
 for(const z of [-.33,.33])for(const x of [.77,.99,1.21])m.box(x,.55,z,.116,.19,.032,brass,MAT.brass);
 m.box(1.34,.58,0,.035,.23,.44,brass,MAT.brass);
 for(const s of [-1,1]){beam(m,[-1.28,.40,s*.30],[-1.67,.75,0],.085,brass,MAT.brass);beam(m,[-1.67,.75,0],[-2.03,.89,0],.065,wood,MAT.timber)}
}
function mast(m:Mesh,x:number,h:number,w:number,main=false){
 m.box(x,.38,0,.085,h,.085,wood,MAT.timber);
 for(const z of [-w*.45,w*.45])beam(m,[x,.52,z*.95],[x,.38+h*.90,0],.015,0x735b3e,MAT.timber);
 for(const [f,r] of [[.64,1],[.94,.77]]){const y=.38+h*f,span=w*r;beam(m,[x,y,-span/2],[x,y,span/2],.045,wood,MAT.timber);
  // A furled cream sail, with a small hanging sail on the central mast for recognition.
  for(let j=0;j<4;j++){const a=-span/2+j*span/4,b=a+span/4;
   if(main&&f===.64){const u=(a/span)*2,v=(b/span)*2;m.quad([x,y,a],[x,y,b],[x-.20*(1-v*v),y-.48,b*.87],[x-.20*(1-u*u),y-.48,a*.87],rgb(canvas),MAT.cloth,true)}
   else m.quad([x-.025,y+.045,a],[x-.025,y+.045,b],[x-.045,y-.065,b],[x-.045,y-.065,a],rgb(canvas),MAT.cloth,true);
  }
 }
 if(main){const y=.38+h+.02;m.quad([x,y,0],[x+.44,y-.05,0],[x+.44,y-.26,0],[x,y-.20,0],rgb(0x35322e),MAT.cloth,true);
  // Tiny pale skull emblem, painted on the flag rather than new geometry on the hull.
  disk(m,x+.23,y-.125,.008,.055,0xeaddbb,MAT.plaster,8);
  frontBar(m,[x+.15,y-.20,.009],[x+.31,y-.23,.009],.021,0xeaddbb,MAT.plaster);frontBar(m,[x+.31,y-.20,.009],[x+.15,y-.23,.009],.021,0xeaddbb,MAT.plaster);
 }
}
export const pirateShip:Landmark={id:'pirate-ship',reference:'assets/cities/pirate-ship.webp',parts:[
 maritime(.015,part('three-masted-ship',0,0,m=>{shipHull(m);mast(m,-.80,1.54,1.04);mast(m,0,2.10,1.24,true);mast(m,.92,1.66,.93)},undefined,undefined,7))
]};
export const turtleBay:Landmark={id:'turtle-bay',reference:'assets/cities/turtle-bay.webp',parts:[
 part('raised-turtle-hut',-.65,-.62,m=>{
  for(const x of [-.48,.48])for(const z of [-.36,.36])m.box(x,0,z,.105,.72,.105,wood,MAT.timber);
  m.box(0,.62,0,1.18,.13,1.0,planks,MAT.timber);
  const hut=new Mesh();cabin(hut,1.0,.73,.76,0xb18d56,thatch,true);m.append(hut,{x:0,y:.75,z:-.10,yaw:0,scale:1});
  for(const x of [-.51,.51])m.box(x,.75,.45,.065,.28,.065,wood,MAT.timber);
  m.box(0,.98,.45,1.1,.055,.055,wood,MAT.timber);
  for(let i=0;i<5;i++)m.box(0,0,.48+i*.115,.46,.65-i*.125,.14,planks,MAT.timber);
 },[1.24,1.38],0xad956b,-12),
 part('palm-rocks',-.95,1.02,m=>{cliff(m,-.25,-.07,0,.88,.55,.68,0xa99b7c,MAT.cliff);tree(m,.13,0,0,1.42,'palm');tree(m,-.44,0,-.52,1.0,'palm')}),
 part('hidden-coastal-cave',1.52,-.48,m=>{
  // Small entrance into the cliff, looking east toward the submerged secret complex.
  cliff(m,-.51,-.14,0,.72,1.01,.85,0xa59d80,MAT.cliff);cliff(m,.54,-.12,-.10,.72,1.10,.84,0xaaa086,MAT.cliff);
  cliff(m,0,.64,-.13,1.29,.45,.68,0xa39a7d,MAT.cliff);
  archPanel(m,0,.04,.32,.52,.58,0x3c4137,0xa8a088,MAT.cliff,.08);
  m.box(.55,.27,.42,.15,.17,.045,0xa47742,MAT.timber);
 },[1.4,.80],0xc0a57a,90),
 maritime(.48,part('lagoon-boardwalk',.74,.18,m=>jetty(m,.64,1.88),undefined,undefined,90)),
 part('beached-rowboat',.20,1.03,m=>{m.ellipsoid(0,.10,0,.59,.14,.23,planks,8,3,undefined,MAT.timber);m.box(0,.22,0,.61,.055,.14,dark,MAT.timber)},[1.1,.45],0xc5ab7c,-22)
]};
export const secretDock:Landmark={id:'secret-dock',reference:'assets/cities/secret-dock.webp',parts:[
 // The approved scene is an interior beneath the ocean. Keep the entrance on Turtle Bay.
 maritime(-.47,part('submerged-dock',0,0,m=>{m.box(0,0,0,1.2,.28,.85,0x67786b,MAT.metal);m.box(1.02,.08,0,.87,.14,.34,0x73694f,MAT.brass)}))
]};
export const spyTurtleLab:Landmark={id:'spy-turtle-lab',reference:'assets/cities/spy-turtle-lab.webp',parts:[
 // The aquarium laboratory remains hidden below the opaque ocean; only its discreet periscope emerges.
 maritime(-.94,part('submerged-laboratory',0,0,m=>{m.ellipsoid(0,.18,0,.66,.38,.54,0x657e75,8,3,undefined,MAT.metal);m.box(-.24,.17,0,.34,.16,.38,brass,MAT.brass)})),
 maritime(-.02,part('periscope',0,0,m=>{m.box(0,0,0,.075,.25,.075,0x617d76,MAT.metal);m.box(.065,.20,0,.19,.085,.08,0x617d76,MAT.metal);m.box(.164,.211,0,.025,.054,.056,0xb9b48f,MAT.brass)}))
]};
