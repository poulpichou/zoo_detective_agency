import {part,type Landmark} from './types';
import {archPanel,window,roof,stairs,pillar,banner,disk,frontBar,cabin} from './kit';
import {rgb} from '../mesh';
import {MAT} from '../architectureMaterials';
export const musicTown:Landmark={id:'music-town',reference:'assets/cities/music-town.webp',parts:[
 part('opera',-.63,-.64,m=>{
  // The opera dominates the town: slate roof, gilded entrance and warm sandstone wings.
  m.box(0,.08,0,3.75,1.38,1.40,0xd8b184,9);m.box(0,1.45,0,3.92,.13,1.55,0xe7c591,9);
  roof(m,0,1.58,0,3.80,1.48,.62,0x526971,10);
  m.box(0,.10,.60,1.30,1.76,.43,0xe1bb8c,9);roof(m,0,1.86,.60,1.40,.62,.40,0x526971,10);
  archPanel(m,0,.28,.84,.74,1.39,0x7c4e28,0xebc98d,11,.12);
  for(const d of [-1,1]){m.box(d*.15,.30,.875,.26,.87,.035,0xa76d32,11);m.box(d*.10,.52,.90,.035,.06,.022,0xe0b66b,MAT.brass);pillar(m,d*.59,.18,.91,.12,1.63,0xe7cba3);banner(m,d*.45,.92,.945,.15,.49,0xb34b35)}
  for(const x of [-1.53,-1.14,-.77,.77,1.14,1.53]){window(m,x,.65,.722,.23,.62,true);m.box(x,.4,.73,.30,.075,.13,0xe4c18f,9)}
  for(const x of [-1.6,-.95,.95,1.6]){m.box(x,1.63,.1,.19,.47,.20,0xe0ba82,9);roof(m,x,2.06,.1,.30,.30,.18,0x637a7e,10)}
  disk(m,0,1.88,.948,.115,0xe4ba61,MAT.brass,12);stairs(m,0,1.01,1.43,.64,.31,5,true);
 },[3.95,2.52],0xbaa382),
 part('stadium',2.17,1.55,m=>{
  // Covered wooden grandstand, tower and striped grass playing field.
  m.box(0,.015,.64,2.50,.045,1.24,0x72934f,0);
  for(let i=0;i<6;i++){const z=.08+i*.225;m.box(0,.066,z,2.48,.014,.035,0xd8e8b6,0)}
  for(const x of [-1.20,0,1.20])m.box(x,.07,.64,.035,.014,1.24,0xd8e8b6,0);
  for(let i=0;i<4;i++)m.box(0,.025,-.22-i*.16,2.46,.14+i*.15,.18,0xb78a53,11);
  for(const x of [-1.19,-.4,.4,1.19]){m.box(x,0,-.10,.075,1.30,.075,0x99703e,11);m.box(x,0,-.86,.08,1.28,.08,0x8e643a,11);frontBar(m,[x-.27,1.28,-.08],[x,1.50,-.08],.055,0xd1a85e,11);frontBar(m,[x,1.50,-.08],[x+.27,1.28,-.08],.055,0xd1a85e,11)}
  roof(m,0,1.29,-.48,2.60,.88,.29,0x536d71,10);
  m.box(-1.48,0,-.46,.48,1.56,.54,0xc7a374,9);roof(m,-1.48,1.56,-.46,.56,.62,.25,0x62797d,10);window(m,-1.48,.85,-.17,.18,.36,true);
 },[3.18,2.24],0xb4a27b,-12),
 part('instrument-workshops',-2.72,1.38,m=>{
  for(const x of [-.51,.51]){m.box(x,0,0,.91,.78,.78,0xc99a5e,11);roof(m,x,.78,0,.97,.83,.29,x<0?0xa55b3d:0x61767b,x<0?MAT.terracotta:MAT.slate);archPanel(m,x,.10,.406,.61,.62,0x71512e,0xd2a664,11,.075);m.box(x,.18,.48,.67,.08,.24,0xac804a,11)}
  m.cone(-.50,.29,.45,.075,.31,0xc99640,7,.07,MAT.brass);m.cone(-.50,.58,.45,.07,.23,0xe1ba61,8,.21,MAT.brass);
  m.box(0,0,-.50,.39,1.55,.39,0xd8b180,MAT.stone);m.cone(0,1.55,-.50,.29,.42,0x637a7e,4,0,MAT.slate);disk(m,0,1.31,-.29,.13,0xe4bc67,MAT.brass);
  m.box(.51,.42,.46,.42,.10,.045,0xe1c48c,MAT.brass);for(const d of [-1,1])frontBar(m,[.51,.47,.47],[.51+d*.28,.64,.47],.10,0xeccf8d,MAT.brass);
 },[2.10,1.45],0xaf9064,14),
 part('townhouses',2.25,-1.32,m=>{for(const [x,z,c] of [[-.44,0,0xb35b3c],[.52,-.04,0xb57142]] as const){m.box(x,0,z,.84,.79,.79,0xe3c295,MAT.plaster);roof(m,x,.79,z,.87,.84,.39,c,MAT.terracotta);window(m,x,.35,z+.42,.25,.28);m.box(x,.11,z+.42,.23,.23,.045,0x87613a,11)}},[1.95,1.12],0xbba181,10),
 part('western-townhouses',-3.2,-1.2,m=>{for(const x of [-.40,.40]){m.box(x,0,0,.70,.74,.67,0xd5ba91,MAT.plaster);roof(m,x,.74,0,.73,.71,.29,0x9e6549,MAT.terracotta);window(m,x,.34,.35,.21,.25)}},[1.65,.85],0xbba181,-10)
]};
