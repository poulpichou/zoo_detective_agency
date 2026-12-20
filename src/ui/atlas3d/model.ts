import {cross,dot,sub,unit,type Vec3} from './math';
// Only this file knows the experimental regional geography. No game catalogue/route edits.
export const PILOT_IDS=['toyforge','iron-gate','iron-mine','music-town'] as const;
export type PilotId=typeof PILOT_IDS[number];
type RGB=Vec3;
const color=(hex:number):RGB=>[(hex>>16&255)/255,(hex>>8&255)/255,(hex&255)/255];
const mix=(a:RGB,b:RGB,t:number):RGB=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const rnd=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const landRadius=(x:number,z:number)=>{const a=Math.atan2(z/11.2,x/16.5);return Math.hypot(x/16.5,z/11.2)-.055*Math.sin(3*a)-.065*Math.cos(5*a)-.028*Math.sin(9*a)};
const peaks=[[-9,-4.9,5.6,2.8,2.8],[-4.2,-6.1,7.0,2.7,2.5],[1.0,-5.6,6.2,2.9,2.6],[6.6,-5.7,7.5,2.9,2.6],[10.3,-3.8,4.4,2.3,2.6]] as const;
export function ground(x:number,z:number){
 const r=landRadius(x,z),land=Math.min(1,Math.max(0,(1-r)*4));
 const base=(1-r)*1.5-.12+land*(.12*Math.sin(x*.7)*Math.cos(z*.6));
 let mountain=0;for(const [px,pz,h,sx,sz] of peaks){const d=((x-px)/sx)**2+((z-pz)/sz)**2;mountain=Math.max(mountain,h*Math.exp(-d))}
 return base+land*mountain*(.91+.09*Math.sin(x*3.2+z*1.5)*Math.cos(z*2.1));
}
const surface=(x:number,z:number,offset=.07):Vec3=>[x,ground(x,z)+offset,z];
const positions:Record<PilotId,readonly [number,number]>={'toyforge':[-7.5,-1.65],'iron-gate':[-.4,-1.5],'iron-mine':[7.0,-1.6],'music-town':[.2,5.1]};
const pilotRecord=(fn:(id:PilotId)=>Vec3):Record<PilotId,Vec3>=>({'toyforge':fn('toyforge'),'iron-gate':fn('iron-gate'),'iron-mine':fn('iron-mine'),'music-town':fn('music-town')});
export const pilotStops=pilotRecord(id=>{const [x,z]=positions[id];return surface(x,z)});
export const pilotLabels=pilotRecord(id=>{const [x,y,z]=pilotStops[id];return [x,y+(id==='music-town'?1.8:2.35),z+.4]});
// Visual prototype road network. The actual cost still comes from the game engine.
const junctions:Record<PilotId,readonly [number,number]>={'toyforge':[-7.5,1.2],'iron-gate':[-.4,1.7],'iron-mine':[7,1.2],'music-town':[.2,3.0]};
const center:readonly [number,number]=[-.4,1.7];
const pathBetween=(a:readonly [number,number],b:readonly [number,number])=>{
 const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.28));return Array.from({length:n+1},(_,i)=>surface(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,.12));
};
export function pilotRoute(from:string|null,to:PilotId):Vec3[]{
 if(from===to||!PILOT_IDS.includes(from as PilotId))return [];
 const a=from as PilotId,points=[positions[a],junctions[a],center,junctions[to],positions[to]],route:Vec3[]=[];
 for(let i=1;i<points.length;i++){const segment=pathBetween(points[i-1],points[i]);route.push(...(i===1?segment:segment.slice(1)))}
 return route;
}
export function pointOnRoute(points:readonly Vec3[],progress:number):Vec3|null{
 if(!points.length)return null;if(progress<=0)return points[0];if(progress>=1)return points[points.length-1];
 const lengths=points.slice(1).map((p,i)=>Math.hypot(...sub(p,points[i]))),total=lengths.reduce((a,b)=>a+b,0);let distance=total*Math.max(0,Math.min(1,progress));
 for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]&&lengths[i]>0)return mix(points[i],points[i+1],distance/lengths[i]);distance-=lengths[i]}
 return points[points.length-1];
}
class Mesh{
 data:number[]=[];
 tri(a:Vec3,b:Vec3,c:Vec3,tint:RGB,unlit=false){
  const n=unit(cross(sub(b,a),sub(c,a))),light=unlit?1:.67+.33*Math.max(0,dot(n,unit([-.5,1,.75])));
  for(const p of [a,b,c])this.data.push(...p,tint[0]*light,tint[1]*light,tint[2]*light);
 }
 quad(a:Vec3,b:Vec3,c:Vec3,d:Vec3,tint:RGB,unlit=false){this.tri(a,b,c,tint,unlit);this.tri(a,c,d,tint,unlit)}
 box(x:number,y:number,z:number,w:number,h:number,d:number,hex:number){
  const a=x-w/2,b=x+w/2,c=y+h,l=z-d/2,r=z+d/2,t=color(hex);
  this.quad([a,y,r],[b,y,r],[b,c,r],[a,c,r],t);
  this.quad([b,y,l],[a,y,l],[a,c,l],[b,c,l],t);
  this.quad([a,y,l],[a,y,r],[a,c,r],[a,c,l],t);
  this.quad([b,y,r],[b,y,l],[b,c,l],[b,c,r],t);
  this.quad([a,c,r],[b,c,r],[b,c,l],[a,c,l],t);
 }
 cone(x:number,y:number,z:number,r:number,h:number,hex:number,sides=7,topRadius=0){
  const tint=color(hex);
  for(let i=0;i<sides;i++){const a=i*2*Math.PI/sides,b=(i+1)*2*Math.PI/sides;
   const p:Vec3=[x+r*Math.cos(a),y,z+r*Math.sin(a)],q:Vec3=[x+r*Math.cos(b),y,z+r*Math.sin(b)],u:Vec3=[x+topRadius*Math.cos(a),y+h,z+topRadius*Math.sin(a)],v:Vec3=[x+topRadius*Math.cos(b),y+h,z+topRadius*Math.sin(b)];
   this.tri(p,u,q,tint);if(topRadius){this.tri(q,u,v,tint);this.tri([x,y+h,z],v,u,tint)}
  }
 }
 ribbon(a:Vec3,b:Vec3,width:number,tint:RGB){
  const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1,ox=-dz/l*width/2,oz=dx/l*width/2;
  this.quad(surface(a[0]+ox,a[2]+oz,.09),surface(b[0]+ox,b[2]+oz,.09),surface(b[0]-ox,b[2]-oz,.09),surface(a[0]-ox,a[2]-oz,.09),tint,true);
 }
}
function terrain(mesh:Mesh){
 const step=.5,tints={sand:color(0xd4bc81),grass:color(0x86a05d),dark:color(0x607b48),stone:color(0x92928a),snow:color(0xe6e9df)};
 const face=(a:Vec3,b:Vec3,c:Vec3,i:number)=>{
  const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3,y=(a[1]+b[1]+c[1])/3;
  const grass=mix(tints.grass,tints.dark,rnd(i)*.55),t=y<.26?tints.sand:y>5.8?tints.snow:y>2.3?mix(tints.stone,tints.snow,Math.max(0,(y-4.8)/1.6)):grass;
  mesh.tri(a,b,c,mix(t,color(0xbbc6a2),rnd(i+32)*.10));
 };
 for(let ix=0;ix<76;ix++)for(let iz=0;iz<56;iz++){
  const x=-19+ix*step,z=-14+iz*step,i=ix*56+iz,a=surface(x,z,0),b=surface(x,z+step,0),c=surface(x+step,z+step,0),d=surface(x+step,z,0);
  if(Math.max(a[1],b[1],c[1],d[1])<-.4)continue;
  face(a,b,c,i);face(a,c,d,i+8192);
 }
}
function portal(mesh:Mesh,id:Exclude<PilotId,'music-town'>){
 const [x,y,z]=pilotStops[id],w=id==='iron-gate'?1.5:1.25,h=id==='iron-gate'?1.5:1.10,r=w/2,trim=id==='toyforge'?0xc08b48:id==='iron-mine'?0x9d7950:0xa0a29c,front=z+.05;
 // The dark opening and arch are at the front of the natural slope; no city buildings.
 const stone=0x878a7f;
 for(const side of [-1,1]){mesh.box(x+side*(r+.22),y-.18,z,.43,h+.3,.62,trim);mesh.cone(x+side*(r+.7),y-.24,z-.36,.66,1.5,stone,5,.22)}
 mesh.quad([x-r,y-.14,front],[x+r,y-.14,front],[x+r,y+h,front],[x-r,y+h,front],color(0x2f3230),true);
 for(let i=0;i<10;i++){
  const a=i*Math.PI/10,b=(i+1)*Math.PI/10,inner=(t:number):Vec3=>[x+r*Math.cos(t),y+h+r*Math.sin(t),front],outer=(t:number):Vec3=>[x+(r+.24)*Math.cos(t),y+h+(r+.24)*Math.sin(t),front+.05];
  mesh.tri([x,y+h,front],inner(a),inner(b),color(0x292c2c),true);mesh.quad(inner(a),outer(a),outer(b),inner(b),color(trim));
 }
 // Rock cap ties the facade into the mountain above it.
 mesh.cone(x,y+h+r+.08,z-.42,w*.7,.65,stone,5,.20);
 if(id==='iron-gate'){for(let i=-3;i<=3;i++)mesh.box(x+i*.19,y-.08,z+.14,.07,h+.47,.08,0x8f7549);mesh.box(x,y+.30,z+.16,w,.07,.08,0xa58b54)}
 else{for(const side of [-1,1])mesh.box(x+side*(r+.30),y+.55,z+.33,.13,.21,.13,0xf0b34f)}
 if(id==='iron-mine')for(const side of [-1,1]){const a=surface(x+side*.26,z+.2,.14),b=surface(x+side*.26,z+1.45,.14);mesh.ribbon(a,b,.07,color(0x6f6b60))}
 if(id==='toyforge')mesh.box(x,y+.17,z+.12,.68,.23,.06,0xb76536);
}
function house(mesh:Mesh,x:number,z:number,w:number,d:number,h:number,wall:number,roof:number){
 const y=ground(x,z)-.15;mesh.box(x,y,z,w,h,d,wall);
 const a=x-w*.58,b=x+w*.58,l=z-d*.58,r=z+d*.58,t=y+h,top=t+w*.43,rc=color(roof);
 mesh.quad([a,t,r],[x,top,r],[x,top,l],[a,t,l],rc);mesh.quad([x,top,r],[b,t,r],[b,t,l],[x,top,l],rc);
 mesh.tri([a,t,r],[b,t,r],[x,top,r],color(wall));mesh.tri([b,t,l],[a,t,l],[x,top,l],color(wall));
 mesh.box(x,y+.04,z+d/2+.025,w*.23,h*.63,.05,0x715641);
 for(const side of [-1,1])mesh.box(x+side*w*.31,y+h*.54,z+d/2+.025,w*.16,h*.25,.05,0xe6c87e);
}
function musicTown(mesh:Mesh){
 house(mesh,-2.1,4.3,1.3,1.0,.95,0xd7b887,0xa7583e);
 house(mesh,-.15,4.5,1.7,1.35,1.15,0xe8ca92,0x50766c);
 house(mesh,2.05,4.3,1.15,1.0,.85,0xd4aa76,0xab674b);
 house(mesh,-2.5,6.05,.9,.8,.75,0xe4c79a,0x81664b);
 house(mesh,2.4,6.15,1.0,.8,.8,0xdcc09b,0x7d5846);
 // A tiny contest lawn and brass acoustic horn motif.
 const x=.1,z=6.45,y=ground(x,z);mesh.box(x,y-.10,z,2.45,.14,1.05,0xb1bd78);
 for(let i=-1;i<=1;i++)mesh.box(x+i*.65,y+.05,z,.035,.012,.85,0xe4dfc8);
 mesh.cone(-.9,ground(-.9,3.65),3.65,.15,1.0,0xb69a54,7,.10);
 mesh.cone(-.9,ground(-.9,3.65)+.9,3.65,.11,.44,0xcfa75d,9,.36);
}
export function makePilotMesh(){
 const mesh=new Mesh(),water=color(0x387e98);
 mesh.quad([-110,0,110],[110,0,110],[110,0,-110],[-110,0,-110],water,true);
 terrain(mesh);
 // Pale near-shore rock clusters, sparse static water glints, and faceted conifers.
 for(let i=0;i<165;i++){const x=(rnd(i+101)-.5)*48,z=(rnd(i+561)-.5)*34,y=ground(x,z);
  if(y<-.24&&y>-.65&&rnd(i+2)>.6)mesh.cone(x,-.06,z,.24+rnd(i+8)*.33,.2+rnd(i+3)*.35,0x9b9e8d,5,.05);
  if(y<-.36&&rnd(i+99)>.7){const w=.20+rnd(i+29)*.5;mesh.quad([x-w,.012,z+.035],[x+w,.012,z+.035],[x+w,.012,z-.035],[x-w,.012,z-.035],color(0x78adbb),true)}
 }
 for(const id of PILOT_IDS){const a=positions[id],b=junctions[id],segments=[pathBetween(a,b),pathBetween(b,center)];for(const s of segments)for(let i=1;i<s.length;i++)mesh.ribbon(s[i-1],s[i],.38,color(0xc8b486))}
 for(let i=0;i<125;i++){
  const x=(rnd(i+701)-.5)*30,z=(rnd(i+911)-.5)*19,y=ground(x,z);
  if(y<.33||y>2.25||z>-2.7&&z<3.5&&Math.abs(x)<9||z>3.2&&z<7.5&&Math.abs(x)<4)continue;
  const h=.55+rnd(i+12)*.64;mesh.box(x,y-.05,z,.09,h*.43,.09,0x765d42);
  mesh.cone(x,y+h*.19,z,h*.30,h*.72,0x3e674b,6);mesh.cone(x,y+h*.49,z,h*.23,h*.62,0x527c55,6);
 }
 portal(mesh,'toyforge');portal(mesh,'iron-gate');portal(mesh,'iron-mine');musicTown(mesh);
 return new Float32Array(mesh.data);
}
