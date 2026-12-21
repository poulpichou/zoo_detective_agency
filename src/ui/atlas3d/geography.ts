// World terrain features, independent of the city meshes. X east, Z south.
import {ISLANDS,INLETS} from './layout';
import type {Vec3} from './math';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const smooth=(a:number,b:number,x:number)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export function shore(x:number,z:number){
 let d=Infinity;
 for(const [cx,cz,rx,rz] of ISLANDS){const dx=(x-cx)/rx,dz=(z-cz)/rz,a=Math.atan2(dz,dx);const r=Math.hypot(dx,dz)-.055*Math.sin(a*3+cx)-.045*Math.cos(a*5+cz)-.022*Math.sin(a*9);d=Math.min(d,(r-1)*Math.min(rx,rz))}
 for(const [cx,cz,rx,rz] of INLETS){const dx=(x-cx)/rx,dz=(z-cz)/rz;d=Math.max(d,(1-Math.hypot(dx,dz))*Math.min(rx,rz))}
 return d+.16*Math.sin(x*.93+z*.7)*Math.sin(z*.8);
}
// Continuous heightfield, with broad uplands, foothills and coast-driven cliffs.
// Coordinates are world geography, never dependent on the placement of a city mesh.
const hill=(x:number,z:number,cx:number,cz:number,rx:number,rz:number)=>Math.exp(-(((x-cx)/rx)**2+((z-cz)/rz)**2));
// Urban ground lies around the two southern city groups, with a green northern park reserve.
export function urbanCover(x:number,z:number){
 const oval=1-smooth(.65,1.2,Math.hypot((x+31.6)/10.3,(z-2.3)/4.5));
 const weight=oval*smooth(-2.1,.2,z);return weight?weight*smooth(.1,1.0,-shore(x,z)):0;
}
export function marsh(x:number,z:number){return hill(x,z,15,-19,8,6)}
// Smooth northern shoulder and irregular, steeper south-facing terrace edge.
export function bearstoneTerrace(x:number,z:number){
 const offset=.45*Math.sin(x*.8)+.22*Math.sin(x*1.6);
 return 1-smooth(.87,1.44,Math.hypot((x-29.65)/3.65,(z-11.63+offset*.25)/3.15));
}
export function rawGround(x:number,z:number){
 const d=shore(x,z),base=d<-1.1?.42:Math.max(-.68,.42-(d+1.1)*.48);
 if(d>=.1)return base;
 const u=x+1.8*Math.sin(z*.18)+.75*Math.sin(z*.63+x*.16),v=z+2.2*Math.sin(x*.15)+.65*Math.cos(x*.55);
 const northern=Math.max(2.6*hill(u,v,-29,-20,25,13),2.65*hill(u,v,-32,-30,21,14))+1.5*hill(u,v,-4,-20,19,11)+.70*hill(u,v,14,-18,10,8);
 const southeast=3.2*hill(u,v,36,21,18,19)+.45*hill(u,v,25,25,11,10)+2.35*bearstoneTerrace(x,z)+1.40*hill(x,z,39.9,-10.85,4.5,3.4);
 const valleyDip=.78*hill(x,z,-30.53,-20.04,3.6,2.4);
 const detail=(.10*Math.sin(u*.53)*Math.cos(v*.39)+.10*Math.sin(u*.24+v*.31))*smooth(.1,1.1,northern+southeast);
 // Inland gradients slope into the lowlands, coastal cliffs retain height until the final few units.
 const coast=-d,high=Math.max(0,northern-valleyDip)*smooth(.1,5.8,coast)+southeast*smooth(.05,1.75+.40*Math.sin(x*.66+z*.3),coast);
 const isles=.85*hill(x,z,-44,34,1.5,1.2)+1.05*hill(x,z,-30,36,2.0,1.2);
 const natural=base+high+detail*smooth(.1,2,coast)+isles*smooth(.05,.8,coast);
 // Low coastal apron from the falls to the sea, with a continuous uphill shoulder.
 const apron=(1-smooth(2.3,5.4,Math.abs(x-37.2)))*smooth(30.7,32.6,z);
 const shelf=Math.min(natural,.42+.60*(1-smooth(33.0,37.0,z)));
 return natural+(shelf-natural)*apron;
}
export type RiverPoint=readonly [number,number,number]; // x,z,half-width
export const RIVERS:readonly (readonly RiverPoint[])[]=[
 // The north-to-south meandering river and a branch toward the capital estuary.
 [[-19,-17,.48],[-21,-11,.68],[-18,-6,.74],[-20,-1,.85],[-16,4,1.0],[-14,10,.95],[-18,16,1.02],[-14,22,1.12],[-12,30,1.46],[-12,37,1.8]],
 [[-16,4,.92],[-22,8.0,.92],[-27,8.0,1.25],[-33,8.5,1.7],[-40,10,2.3],[-48,11,2.7]],
 // Deep Bearstone jungle stream descends to the southern coastal escarpment.
 [[33.5,17.5,.55],[33.5,19.5,.72],[35,23,.82],[33.8,26,.9],[35.5,29.5,1.0],[36.8,31.1,1.05],[37,32.5,1.1],[37.5,35.5,1.2],[37.5,39,1.2]]
];
export type Channel={distance:number;width:number;level:number;river:number};
export function waterLevel(x:number,z:number,river?:number){
 const natural=Math.max(0,rawGround(x,z)-.25);
 // A graded river forms a continuous descending course, with the fall at the coast.
 if(river!==2)return natural;
 const upper=2.85-(z-17.5)*.048,lower=Math.max(0,.69-(z-32.5)*.16);
 const drop=smooth(31.0,32.5,z);
 return Math.min(natural,Math.max(0,upper*(1-drop)+lower*drop));
}
// Warm weathered tropical coastal rock, gradually blended into sand and green terrain.
export function coastalCliff(x:number,z:number,d?:number){
 if(x<=18||z<=22)return 0;d??=shore(x,z);
 return smooth(18,27,x)*smooth(22,28,z)*(1-smooth(-2.8,-.3,d))*smooth(-5,-2.8,d);
}
// Cache only the polyline data, not a fixed terrain bitmap.
export function channelAt(x:number,z:number):Channel|null{
 let nearest:Channel|null=null,score=Infinity,nearX=0,nearZ=0;
 for(let r=0;r<RIVERS.length;r++){const pts=RIVERS[r];for(let i=1;i<pts.length;i++){
  const [ax,az,aw]=pts[i-1],[bx,bz,bw]=pts[i],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz));
  const px=ax+t*dx,pz=az+t*dz,distance=Math.hypot(x-px,z-pz),width=aw+(bw-aw)*t,s=distance-width;
  if(s<score){score=s;nearest={distance,width,level:0,river:r};nearX=px;nearZ=pz}
 }}
 return score<1.0&&nearest?{...nearest,level:waterLevel(nearX,nearZ,nearest.river)}:null;
}
export function ground(x:number,z:number){
 const land=rawGround(x,z),ch=channelAt(x,z);if(!ch)return land;
 const bank=smooth(ch.width*.72,ch.width+.9,ch.distance),bed=ch.level-.35;
 return Math.min(land,bed+(land-bed)*bank);
}
export function wet(x:number,z:number){const ch=channelAt(x,z);return shore(x,z)>-.15||!!ch&&ch.distance<ch.width*.82}
export function riverSamples(points:readonly RiverPoint[]):{p:Vec3;w:number}[]{
 const samples:{p:Vec3;w:number}[]=[];
 for(let i=1;i<points.length;i++){const [ax,az,aw]=points[i-1],[bx,bz,bw]=points[i],n=Math.ceil(Math.hypot(bx-ax,bz-az)/.38);for(let j=i===1?0:1;j<=n;j++){const t=j/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;samples.push({p:[x,waterLevel(x,z,RIVERS.indexOf(points))+.035,z],w:(aw+(bw-aw)*t)*.76})}}
 return samples;
}
