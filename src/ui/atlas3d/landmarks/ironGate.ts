import {part,type Landmark} from './types';
import {archPanel,frontBar,wheel,MAT,pillar,stairs} from './kit';
import {cliff} from '../regions/kit';
import {rgb} from '../mesh';
export const ironGate:Landmark={id:'iron-gate',reference:'assets/cities/iron-gate.webp',parts:[
 {...part('iron-door',0,-.15,m=>{
  // Rocky shoulders mask the sides/back, anchoring the door in the mountain.
  cliff(m,-1.58,-.25,-.40,1.1,2.65,1.4,0x98917d,MAT.cliff);cliff(m,1.57,-.20,-.47,1.14,2.44,1.35,0x9c9580,MAT.cliff);
  cliff(m,0,-.45,-1.65,3.55,3.15,2.65,0x9b927c,MAT.cliff);cliff(m,1.44,-.45,-2.30,1.9,2.65,2.1,0x9d937f,MAT.cliff);cliff(m,0,-.58,-3.0,3.7,3.25,3.7,0x98917c,MAT.cliff);
  // Stone piers against the ridge, dark arch recess and two massive timber/iron leaves.
  for(const d of [-1,1]){m.box(d*1.22,0,-.41,.60,2.2,.91,0xa69379,9);m.box(d*.95,0,.07,.22,1.95,.27,0xa47a47,MAT.brass);m.box(d*.95,1.7,.07,.36,.14,.36,0xe4ae59,MAT.brass)}
  m.box(0,2.21,-.4,2.96,.42,.82,0x967955,9);
  archPanel(m,0,.07,.1,2.06,2.36,0x392920,0xb4a18b,11,.25);
  for(const d of [-1,1]){
   m.box(d*.51,.08,.16,.98,1.57,.105,0xa26a32,11);
   for(const y of [.18,.86,1.52])m.box(d*.51,y,.23,1.0,.085,.035,0x514a3d,14);
   frontBar(m,[d*.10,.25,.25],[d*.93,1.55,.25],.10,0x51483a,14);
   wheel(m,d*.56,1.06,.255,.10,8);
   m.box(d*.96,.04,.285,.085,1.65,.05,0x463a2d,14);
  }
  // True curved arch with an open dark seam, and cog trio set in a timber pediment.
  frontBar(m,[-1.42,2.41,.26],[0,2.96,.26],.14,0x9d6c3a,MAT.panel);frontBar(m,[0,2.96,.26],[1.42,2.41,.26],.14,0x9d6c3a,MAT.panel);
  wheel(m,0,2.51,.30,.33,12);wheel(m,-.65,2.41,.29,.19,9);wheel(m,.66,2.41,.29,.19,9);
  for(const d of [-1,1]){m.box(d*1.18,.82,.36,.18,.27,.16,0xe7b75c,MAT.brass);m.box(d*1.18,1.09,.36,.23,.06,.20,0x55432d,14)}
 },[3.25,1.3],0x97836d),settle:'front',foundationShape:'tapered',groundBlend:true},
 {...part('lift-tower',-2.22,-.30,m=>{
  for(const x of [-.45,.45])for(const z of [-.40,.40])m.box(x,0,z,.105,3.18,.105,0x8a5b35,11);
  for(const y of [.18,.97,1.78,2.65,3.08]){m.box(0,y,.42,1.03,.11,.12,0xc28b48,MAT.brass);m.box(0,y,-.40,1.03,.11,.12,0xa87a45,11)}
  for(const y of [.23,1.23,2.23]){frontBar(m,[-.40,y,.425],[.40,y+.67,.425],.075,0x8e6539,11);frontBar(m,[.40,y,.43],[-.40,y+.67,.43],.075,0x8e6539,11)}
  m.box(0,.85,0,.70,1.03,.68,0xb77a34,11);m.box(0,1.89,0,.86,.12,.77,0xd6ae59,MAT.brass);m.box(0,1.11,.35,.55,.55,.05,0xf4c36e,MAT.brass);
  for(const x of [-.22,0,.22])m.box(x,1.06,.39,.035,.65,.035,0x775230,14);
  m.box(0,3.07,0,1.04,.13,.79,0x98713f,MAT.brass);wheel(m,-.36,3.26,.46,.24,10);wheel(m,.38,3.24,.46,.28,10);
 },[1.04,.96],0x907960),settle:'front',foundationShape:'tapered',groundBlend:true},
 part('lock-plinth',1.87,.68,m=>{m.box(0,0,0,.75,.63,.63,0x9d9684,9);m.box(0,.21,.338,.42,.46,.07,0xc38a37,MAT.brass);wheel(m,0,.94,.15,.33,10);m.box(0,.29,.385,.085,.16,.018,0x4a3829,14)},[.78,.66],0x8c816d),
 part('ibex-rock',-3.25,.87,m=>{
  cliff(m,0,0,0,1.15,.56,.77,0x9b8a70,MAT.cliff);m.ellipsoid(0,.59,0,.52,.22,.27,0xb89462,8,4);m.ellipsoid(.35,.69,.10,.25,.17,.19,0xc4a071,8,4);
  for(const d of [-1,1]){m.ellipsoid(.20,.87,d*.13,.16,.13,.09,0x8d704d,6,3);m.ellipsoid(.06,.95,d*.13,.19,.10,.08,0xa2865e,6,3)}
 },[1.3,.8],0x9a8970)
]};
