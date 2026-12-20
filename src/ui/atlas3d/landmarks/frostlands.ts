import {Mesh,rgb} from '../mesh';
import {part,type Landmark} from './types';
import {MAT,roof,window,archPanel,frontBar,banner,stairs,disk} from './kit';
import {pond,cliff} from '../regions/kit';
const snow=0xe4edf1,ice=0x91c6d6,stone=0x9da9ae,wood=0x916443,gold=0xe4bc70;
const draft='doc/world.md'; // Concept-only destinations: no approved panorama exists yet.
function snowyCabin(m:Mesh,w:number,d:number,h:number,wall=0xc09569){
 m.box(0,0,0,w,h,d,wall,MAT.timber);
 roof(m,0,h,0,w,d,w*.40,0xe0e8ec,MAT.plaster);
 m.box(0,0,d/2+.018,w*.23,h*.72,.04,0x594638,MAT.panel);
 for(const x of [-w*.31,w*.31])window(m,x,h*.36,d/2+.025,w*.20,h*.39);
 m.box(-w*.28,h*.9,-d*.20,.13,.55,.17,stone,MAT.stone);
 for(const x of [-1,1])m.box(x*w*.43,0,d/2+.02,.07,h,.07,wood,MAT.timber);
}
function pine(m:Mesh,x:number,z:number,h:number){
 m.box(x,0,z,h*.10,h*.62,h*.10,wood,MAT.bark);
 for(let k=0;k<2;k++){const y=h*(.22+.29*k),r=h*(.32-.075*k);m.cone(x,y,z,r,h*.63,0x47705a,7,0,0);m.cone(x,y+h*.18,z,r*.72,h*.47,snow,7,0,MAT.plaster)}
}
function crystal(m:Mesh,x:number,y:number,z:number,w:number,h:number,color=ice){
 m.cone(x,y,z,w,h*.70,color,5,w*.70,MAT.plaster);
 m.cone(x,y+h*.70,z,w*.70,h*.30,0xc1e2e8,5,0,MAT.plaster);
}
function ellipseLine(m:Mesh,rx:number,rz:number,y:number,width:number,color:number,n=24){
 for(let j=0;j<n;j++){const a=j*2*Math.PI/n,b=(j+1)*2*Math.PI/n;m.quad([(rx-width)*Math.cos(a),y,(rz-width)*Math.sin(a)],[(rx+width)*Math.cos(a),y,(rz+width)*Math.sin(a)],[(rx+width)*Math.cos(b),y,(rz+width)*Math.sin(b)],[(rx-width)*Math.cos(b),y,(rz-width)*Math.sin(b)],rgb(color),3,true)}
}
function lamp(m:Mesh,x:number,z:number,h=.52){
 m.box(x,0,z,.06,h,.06,wood,MAT.timber);m.box(x,h,z,.13,.13,.13,gold,MAT.brass);m.cone(x,h+.13,z,.10,.09,0x4b5356,4,0,MAT.metal);
}
export const snowflake:Landmark={id:'snowflake',reference:'assets/cities/snowflake-official.webp',parts:[
 {...part('frozen-hockey-arena',0,.20,m=>{
  pond(m,0,.025,0,1.65,1.08,0x79bedb);
  ellipseLine(m,1.58,1.01,.045,.018,0xe6f1f2);ellipseLine(m,.31,.27,.049,.017,0xf3e7da,16);
  m.box(0,.042,0,.035,.008,1.93,0xb95757,3);
  for(const x of [-.67,.67])m.box(x,.042,0,.032,.008,1.77,0x518bb7,3);
  for(const s of [-1,1]){const x=s*1.27;for(const z of [-.22,.22])m.box(x,.052,z,.032,.23,.032,0xb84640,MAT.metal);m.box(x,.253,0,.04,.035,.47,0xb84640,MAT.metal);m.box(x+s*.13,.054,0,.035,.03,.47,0xd6e3de,MAT.metal)}
  for(let i=0;i<20;i++){const a=i*2*Math.PI/20,b=(i+1)*2*Math.PI/20,x=1.72*Math.cos(a),z=1.15*Math.sin(a),u=1.72*Math.cos(b),v=1.15*Math.sin(b);m.box(x,.015,z,.10,.30,.10,wood,MAT.timber);m.quad([x,.08,z],[u,.08,v],[u,.20,v],[x,.20,z],rgb(0xb18b5e),MAT.timber);if(i%5===0)lamp(m,x,z,.43)}
 },[3.48,2.40],0xc9d6d9),foundationShape:'ellipse'},
 part('hot-dog-kiosk',-1.94,.91,m=>{
  snowyCabin(m,.77,.65,.60,0xb28a5a);
  for(let k=0;k<5;k++){const x=-.36+k*.18;m.quad([x,.60,.34],[x+.18,.60,.34],[x+.18,.48,.60],[x,.48,.60],rgb(k%2?0xe6d7ba:0xaf3d40),MAT.cloth)}
  m.box(0,.28,.37,.63,.08,.24,wood,MAT.timber);
  // Simple oval bun and sausage sign, visible from the map without text.
  m.ellipsoid(0,.94,.34,.25,.085,.045,0xd8a34f,8,3,undefined,MAT.plaster);
  m.ellipsoid(0,.96,.38,.19,.038,.024,0xa74f36,8,3,undefined,MAT.plaster);
 },[.92,.93],0xbbc7c9),
 part('players-locker-room',1.94,.91,m=>{snowyCabin(m,.82,.74,.65);for(const s of [-1,1])frontBar(m,[-.20,.80+.08*s,.40],[.20,.80-.08*s,.40],.025,0xf3d38c,MAT.timber);lamp(m,.47,.39,.35)},[.99,.91],0xbbc7c9),
 part('snowy-chalets',-1.00,-1.33,m=>{
  m.box(0,0,0,1.1,.80,.65,0xa87b50,MAT.timber);roof(m,0,.80,0,1.1,.65,.40,snow,MAT.plaster);
  for(const x of [-.33,0,.33])window(m,x,.38,.345,.19,.25);
  m.box(-.36,.80,-.07,.12,.38,.14,stone,MAT.stone);pine(m,.75,-.03,.95);pine(m,-.76,-.10,1.10);
 },[1.25,.87],0xb6c5c9),
 part('stone-bridge',.89,-1.32,m=>{
  m.box(0,0,0,1.36,.16,.49,stone,MAT.stone);
  for(const z of [-.25,.25]){m.box(0,.16,z,1.40,.10,.075,0xc2ccd0,MAT.stone);for(const x of [-.58,.58])m.box(x,.16,z,.12,.16,.13,snow,MAT.plaster)}
 },[1.40,.55],0xaabcc4)
]};
function academyWing(m:Mesh,x:number,w:number,h:number){
 m.box(x,0,0,w,h,1.25,0xc7dbe0,MAT.stone);
 roof(m,x,h,0,w,1.25,.43,0x789cac,MAT.slate);
 for(let i=0;i<3;i++)archPanel(m,x+(i-1)*w*.27,.48,.64,w*.18,.64,0xf3d797,0xe5edf0,MAT.brass,.035);
}
export const snowpeak:Landmark={id:'snowpeak',reference:draft,parts:[
 part('single-mountaintop-academy',0,0,m=>{
  // One continuous building: central spire and attached refectory/classroom wings.
  academyWing(m,-.79,.90,1.37);academyWing(m,.79,.90,1.37);
  m.box(0,0,0,.80,1.88,1.48,0xc9e0e7,MAT.stone);
  m.cone(0,1.88,0,.61,.99,0x94b7c6,4,.04,MAT.slate);
  archPanel(m,0,.12,.77,.38,1.21,0xd3ac66,0xd8e8ed,MAT.brass,.075);
  for(const x of [-1.12,-.49,.49,1.12]){m.box(x,0,.51,.16,1.66,.21,0xd0e2e7,MAT.stone);m.cone(x,1.66,.51,.15,.50,ice,4,0,MAT.plaster)}
  for(const x of [-.38,.38])banner(m,x,1.05,.78,.15,.46,0x9b4546);
  crystal(m,0,2.83,0,.063,.25,0xb8e2ec);
  stairs(m,0,.86,.60,.46,.14,3);
 },[2.65,1.67],0xabbcc5)
]};
export const penguinPort:Landmark={id:'penguin-port',reference:draft,parts:[
 part('fish-market',.48,.06,m=>{snowyCabin(m,1.05,.88,.68,0x9b8469);m.box(0,.22,.49,.83,.11,.26,wood,MAT.timber);for(const x of [-.22,0,.22])m.ellipsoid(x,.36,.52,.10,.035,.05,0x87b1b7,6,3,undefined,MAT.plaster)},[1.21,.95],0xb3c0c4),
 {...part('wooden-pier',-1.13,.02,m=>{
  m.box(0,0,0,2.45,.14,.65,0xb18a5f,MAT.timber);
  for(const x of [-1.1,-.37,.37,1.1])for(const z of [-.28,.28])m.box(x,-.40,z,.12,.61,.12,0x765b45,MAT.timber);
  lamp(m,-1.05,.29,.39);lamp(m,.94,.29,.39);
 }),fixedFloor:.39},
 {...part('small-icebreaker',-2.23,.91,m=>{
  // Flat-bottomed low-poly hull with pointed bow towards the water (+Z).
  const hull=[[-.43,-.70],[.43,-.70],[.43,.51],[0,.94],[-.43,.51]] as const;
  for(let i=0;i<hull.length;i++){const [x,z]=hull[i],[u,v]=hull[(i+1)%hull.length];m.quad([x*.75,0,z*.85],[u*.75,0,v*.85],[u,.28,v],[x,.28,z],rgb(0x6b5550),MAT.timber);m.tri([0,.28,0],[x,.28,z],[u,.28,v],rgb(0xc7a77c),MAT.timber)}
  m.box(0,.28,-.19,.57,.41,.56,0xe2d6c5,MAT.plaster);roof(m,0,.69,-.19,.65,.64,.09,0xa7393c,MAT.slate);
  for(const x of [-.17,.17])window(m,x,.44,.10,.14,.15);
  m.box(0,.28,-.57,.16,.62,.16,0x574841,MAT.metal);
 }),fixedFloor:.04}
]};
export const icebergBay:Landmark={id:'iceberg-bay',reference:draft,parts:[
 {...part('frozen-inlet',0,.28,m=>{
  pond(m,0,.035,0,1.10,.88,0x75b7c9);
  for(const [x,z,w,h] of [[-.50,.04,.34,.75],[.16,-.33,.44,.98],[.70,.21,.25,.40]])crystal(m,x,.04,z,w,h,0x96cedd);
 },[2.34,1.84],0xc6d5d9),foundationShape:'ellipse'},
 part('shell-museum',-.76,-.89,m=>{snowyCabin(m,.78,.66,.63,0xd6b792);disk(m,0,.81,.36,.12,0xded4b1,MAT.carvedStone,9)},[.93,.82],0xc0c8c6),
 part('lookout',.97,-.61,m=>{m.box(0,0,0,.59,.16,.49,0x957452,MAT.timber);for(const x of [-.24,.24])m.box(x,.16,.17,.06,.33,.06,wood,MAT.timber);m.box(0,.44,.17,.54,.06,.06,wood,MAT.timber);m.box(0,.18,0,.075,.36,.075,wood,MAT.timber);m.box(0,.53,0,.31,.09,.11,0xc49b52,MAT.brass)},[.64,.54],0xaebebd)
]};
export const pineValley:Landmark={id:'pine-valley',reference:draft,parts:[
 part('highland-castle',.14,-.13,m=>{
  m.box(0,0,0,1.37,.90,1.05,0x92998c,MAT.stone);roof(m,0,.90,0,1.42,1.10,.39,0x596f6e,MAT.slate);
  for(const x of [-.79,.79]){m.box(x,0,0,.49,1.42,.79,0xa0a697,MAT.stone);m.box(x,1.40,0,.59,.12,.90,0x9daba2,MAT.stone);for(const z of [-.34,.34])for(const u of [-.21,.21])m.box(x+u,1.52,z,.17,.21,.16,0x9daba2,MAT.stone);m.box(x,.93,.41,.10,.28,.035,0x505d59,MAT.metal)}
  archPanel(m,0,.02,.55,.39,.69,0x564636,0xb9b8a4,MAT.panel,.07);
 },[2.15,1.19],0x9ba79c),
 part('berry-bakery',1.54,.81,m=>{snowyCabin(m,.73,.66,.60,0xb18b5c);disk(m,0,.79,.37,.13,0x8b687f,MAT.plaster,8)},[.85,.78],0xa7b9a4),
 part('highland-pines',-1.17,.79,m=>{for(const [x,z,h] of [[-.25,-.15,1.1],[.22,.17,.83],[.31,-.25,.96]])pine(m,x,z,h)})
]};
export const marmotHill:Landmark={id:'marmot-hill',reference:draft,parts:[
 part('burrow-mouth',0,.20,m=>{
  cliff(m,0,-.55,-.38,1.70,1.26,1.20,0xaaa08c,MAT.cliff);
  archPanel(m,0,0,.27,.70,.63,0x34342e,0xa99c84,MAT.cliff,.12);
  m.box(0,-.04,.44,.73,.07,.37,0xaf9d82,MAT.paving);
 }),
 part('trail-marker',.73,.68,m=>{m.box(0,0,0,.075,.55,.075,wood,MAT.timber);m.box(0,.40,0,.30,.13,.07,0xc29e6b,MAT.timber)},[.17,.16],0xaba79a)
]};
