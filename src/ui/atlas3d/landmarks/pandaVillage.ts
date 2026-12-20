import {part,type Landmark} from './types';
import {bamboo,cabin,roof,frontBar,window,disk} from './kit';
import {pond,tree} from '../regions/kit';
import {rgb} from '../mesh';
import {MAT} from '../architectureMaterials';
export const pandaVillage:Landmark={id:'panda-village',reference:'assets/cities/panda-village.webp',parts:[
 part('sushi-house',-.56,-.12,m=>{
  cabin(m,1.05,.83,.74,0xc7a271,0xb69a54,true);
  m.box(0,.32,.455,.56,.19,.045,0xe0c692,MAT.panel);for(const x of [-.15,.15]){m.box(x,.36,.487,.22,.08,.025,0xc46f42,11);m.box(x,.32,.49,.22,.045,.025,0xf0dfb2,11)}
  for(const x of [-.38,.38])m.ellipsoid(x,.64,.49,.07,.095,.065,0xeac16a,6,3,undefined,MAT.brass);
 },[1.20,1.18],0xa3906b,25),
 part('peanut-workshop',1.2,1.02,m=>{
  cabin(m,1.05,.85,.78,0xb58b51,0xb69a54,true);m.ellipsoid(0,1.19,.34,.23,.13,.07,0xd0a367,8,4);m.ellipsoid(.18,1.14,.34,.17,.10,.07,0xd5b47b,8,4);
  m.cone(.35,.78,-.22,.11,.44,0x9d7145,7,.09,14);m.box(.32,.15,.52,.27,.17,.20,0xc9a367,11);
 },[1.20,1.21],0xa48f60,-28),
 part('market',1.20,-.65,m=>{
  m.box(0,.03,0,1.10,.18,.77,0xa9814d,11);for(const x of [-.47,.47])for(const z of [-.30,.30])m.box(x,.20,z,.057,.73,.057,0x9d7543,11);
  roof(m,0,.92,0,1.16,.84,.31,0xbba05a,12,true);m.box(0,.38,.34,1.0,.16,.24,0xa47a42,11);
  for(const [x,c] of [[-.33,0x9eb64f],[0,0xe9b55f],[.32,0xca7745]] as const)m.ellipsoid(x,.58,.33,.125,.09,.10,c,6,3);
  m.box(0,.70,.35,.57,.12,.055,0xd5bd87,11);m.box(0,.76,.49,.93,.08,.22,0x9a5942,11);
 },[1.25,1.05],0xa88e62,16),
 part('treehouses',.24,-1.9,m=>{
  for(const x of [-.64,.62]){
   m.box(x,0,0,.16,1.54,.17,0x745c38,MAT.bark);m.ellipsoid(x,1.66,-.12,.69,.66,.58,0x719545,8,4,0x5b853e,0);
   m.box(x,1.05,.17,.69,.14,.61,0x9a7441,11);m.box(x,1.19,.17,.51,.46,.49,0xc4a268,11);roof(m,x,1.65,.17,.59,.56,.27,0xb69a54,12,true);
   window(m,x,1.32,.43,.18,.19);
  }
  m.box(0,1.14,.27,.68,.07,.28,0xb09057,11);
  for(const z of [.11,.43])m.box(0,1.36,z,.69,.045,.045,0x906735,11);
 },[2.0,1.04],0x76944c),
 part('stream-and-bridge',.35,1.18,m=>{
  // Decorative local stream bed; not a new world river or gameplay feature.
  const pts=[[-.16,-.85],[.09,-.44],[-.11,.10],[.02,.52],[-.27,.89]] as const;
  for(let i=1;i<pts.length;i++){const [x,z]=pts[i-1],[u,v]=pts[i];m.quad([x-.17,.015,z],[x+.17,.015,z],[u+.17,.015,v],[u-.17,.015,v],rgb(0x4c9297),3,true);m.quad([x-.24,.022,z],[x-.17,.022,z],[u-.17,.022,v],[u-.24,.022,v],rgb(0xbab182),9);m.quad([x+.17,.022,z],[x+.24,.022,z],[u+.24,.022,v],[u+.17,.022,v],rgb(0xbab182),9)}
  // Small wooden humpback bridge crosses the stream.
  for(let i=0;i<5;i++){const x=-.47+i*.19,y=.08+.11*Math.sin(i*Math.PI/4);m.box(x,y,0,.20,.065,.38,0xaa8250,11);for(const z of [-.19,.19])m.box(x,y,z,.034,.18,.045,0x94703f,11)}
  for(const z of [-.19,.19])for(let i=0;i<4;i++){const x=-.47+i*.19,u=x+.19,y=.27+.11*Math.sin(i*Math.PI/4),v=.27+.11*Math.sin((i+1)*Math.PI/4);frontBar(m,[x,y,z],[u,v,z],.032,0xa37a3e,11)}
 },[.63,1.84],0x9fa16b),
 part('bamboo-groves',-.62,1.04,m=>{for(let i=0;i<6;i++)bamboo(m,-.36+(i%3)*.28,-.25+Math.floor(i/3)*.38,1.35+(i%3)*.25,i);m.ellipsoid(-.12,1.52,.05,.43,.20,.35,0x7eab48,7,3,0x5c8b47,0);for(const [x,z] of [[-.53,-.34],[.43,.35]])m.ellipsoid(x,.10,z,.14,.11,.14,0xc88776,6,3,0xd29d86)},[1.0,.88],0x80a04f)
]};
