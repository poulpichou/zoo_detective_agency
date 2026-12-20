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
// Flat tops support entire model groups; steep outer slopes become rock faces.
export const PLATEAUS=[{x:-18,z:-19,rx:33,rz:13,h:2.4,edge:.22},{x:34,z:17,rx:15.5,rz:11.8,h:2.6,edge:.19},{x:-44,z:34,rx:2,rz:1.6,h:.8,edge:.25},{x:-30,z:36,rx:2.8,rz:1.75,h:1.05,edge:.26}] as const;
export function rawGround(x:number,z:number){
 const d=shore(x,z),base=d<-1.1?.42:Math.max(-.68,.42-(d+1.1)*.48);
 if(d>.15)return base;
 let uplift=0;
 for(const p of PLATEAUS){const n=p.x===-18?Math.pow(Math.pow(Math.abs((x-p.x)/p.rx),6)+Math.pow(Math.abs((z-p.z-.65*Math.sin(x*.22))/(z>p.z?11:15)),6),1/6):Math.hypot((x-p.x)/p.rx,(z-p.z)/p.rz);uplift=Math.max(uplift,p.h*(1-smooth(1-p.edge,1,n)))}
 return base+uplift*(1-smooth(-.55,.15,d));
}
export type RiverPoint=readonly [number,number,number]; // x,z,half-width
export const RIVERS:readonly (readonly RiverPoint[])[]=[
 // The north-to-south meandering river and a branch toward the capital estuary.
 [[-19,-17,.48],[-21,-11,.68],[-18,-6,.74],[-20,-1,.85],[-16,4,1.0],[-14,10,.95],[-18,16,1.02],[-14,22,1.12],[-12,30,1.46],[-12,37,1.8]],
 [[-16,4,.92],[-22,8.0,.92],[-27,8.0,1.25],[-33,8.5,1.7],[-40,10,2.3],[-48,11,2.7]],
 // A tropical stream tumbles off the western escarpment of Bearstone.
 [[28,11,.55],[24,10.2,.72],[20.7,12,.86],[18,14,.9],[16,18,1.0],[18,22,1.06],[16,26,1.32],[15,33,1.8]]
];
export type Channel={distance:number;width:number;level:number;river:number};
export function waterLevel(x:number,z:number){return Math.max(0,rawGround(x,z)-.25)}
// Cache only the polyline data, not a fixed terrain bitmap.
export function channelAt(x:number,z:number):Channel|null{
 let nearest:Channel|null=null,score=Infinity,nearX=0,nearZ=0;
 for(let r=0;r<RIVERS.length;r++){const pts=RIVERS[r];for(let i=1;i<pts.length;i++){
  const [ax,az,aw]=pts[i-1],[bx,bz,bw]=pts[i],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz));
  const px=ax+t*dx,pz=az+t*dz,distance=Math.hypot(x-px,z-pz),width=aw+(bw-aw)*t,s=distance-width;
  if(s<score){score=s;nearest={distance,width,level:0,river:r};nearX=px;nearZ=pz}
 }}
 return score<1.0&&nearest?{...nearest,level:waterLevel(nearX,nearZ)}:null;
}
export function ground(x:number,z:number){
 const land=rawGround(x,z),ch=channelAt(x,z);if(!ch)return land;
 const bank=smooth(ch.width*.72,ch.width+.9,ch.distance),bed=ch.level-.35;
 return Math.min(land,bed+(land-bed)*bank);
}
export function wet(x:number,z:number){const ch=channelAt(x,z);return shore(x,z)>-.15||!!ch&&ch.distance<ch.width*.82}
export function riverSamples(points:readonly RiverPoint[]):{p:Vec3;w:number}[]{
 const samples:{p:Vec3;w:number}[]=[];
 for(let i=1;i<points.length;i++){const [ax,az,aw]=points[i-1],[bx,bz,bw]=points[i],n=Math.ceil(Math.hypot(bx-ax,bz-az)/.38);for(let j=i===1?0:1;j<=n;j++){const t=j/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;samples.push({p:[x,waterLevel(x,z)+.018,z],w:(aw+(bw-aw)*t)*.76})}}
 return samples;
}
