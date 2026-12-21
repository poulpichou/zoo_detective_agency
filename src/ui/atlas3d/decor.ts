// Reusable low-poly scenery; do not add gameplay destinations or alter the world graph.
import {Mesh,rand,rgb,line} from './mesh';
import {ground,shore,wet,channelAt,urbanCover,bearstoneTerrace} from './geography';
import {MAT} from './architectureMaterials';
import {tree} from './regions/kit';
import type {Vec3} from './math';
export type TreeKind='pine'|'round'|'palm';
export const GROVES:readonly (readonly [number,number,number,number,TreeKind])[]=[
 [-43,-22,5,19,'pine'],[-25,-23,4,16,'pine'],[-36,-13,5,23,'pine'],[-13,-24,5,16,'pine'],[-9,-13,4,10,'pine'],[7,-13,5,12,'pine'],
 [-36,-3,5,20,'round'],[-14,-4,5,18,'round'],[9,4,5,21,'round'],[-27,15,5,20,'round'],
 [-13,19,5,21,'palm'],[5,16,6,28,'palm'],[12,22,5,23,'palm'],[23,18,5,22,'palm'],
 [42,20,5,18,'palm'],[35,26,5,30,'palm'],[29,24,4,18,'palm'],[35,24,5,15,'palm'],[-45,26,2,5,'palm'],[-30,36,2,5,'palm'],
 [-38,28,4,10,'palm'],[-21,30,2,5,'palm'],[-42,0,4,19,'round'],[-5,9,5,19,'round'],[15,13,5,18,'round'],[24,10,4,19,'palm'],[42,14,4,19,'palm'],[45,-6,3,9,'palm'],[-31,-8,4,10,'round'],[-23,-5,4,11,'round'],[2,10,4,12,'round'],[18,6,4,12,'palm'],[44,25,4,11,'palm'],[-44,-33,3.5,9,'pine']
];
export const MESAS:readonly (readonly [number,number,number,number])[]=[
 [21,-9,2.7,2.1],[25,-16,3.2,2.7],[31,-20,2.7,2.0],[44,-19,3.0,2.2],[47,-9,2.9,3.3],[46,-3,2.3,1.8],[18,-2,2.0,1.5]
];
export const FIELDS:readonly (readonly [number,number,number,number,number])[]=[
 [-25,-2,3.2,2.15,-18],[-11,5,3,2.2,18],[-1,6,4.0,2.4,-13],[7,9,3.0,2.0,12],[-28,15,4,2.4,-12],[-5,-4,2.6,2,12]
];
export function mesa(m:Mesh,x:number,z:number,r:number,h:number){
 const y=ground(x,z);m.cone(x,y-.11,z,r,h*.3,0xc3a16e,7,r*.77,MAT.cliff);m.cone(x,y+h*.3-.14,z,r*.78,h*.36,0xb58e5e,7,r*.58,MAT.cliff);m.cone(x,y+h*.66-.15,z,r*.6,h*.34,0xd7b57c,7,r*.40,MAT.cliff);
}
export function field(m:Mesh,x:number,z:number,w:number,d:number,yaw:number){
 const a=yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),p=(u:number,v:number):Vec3=>{const xx=x+u*c+v*s,zz=z-u*s+v*c;return [xx,ground(xx,zz)+.035,zz]};
 const cols=[0x9caa70,0x9aaa6f,0xa1aa73,0x97a66e];
 for(let i=0;i<8;i++){const l=-w/2+i*w/8,r=l+w/8-.010;m.quad(p(l,-d/2),p(r,-d/2),p(r,d/2),p(l,d/2),rgb(cols[i%4]),0,true)}
 for(const v of [-d/2,d/2])line(m,p(-w/2,v),p(w/2,v),.045,rgb(0x93a06d),0);
}

// Distant trees keep their exact position, height and species silhouette with fewer faces.
export function overviewTree(m:Mesh,x:number,y:number,z:number,h:number,kind:TreeKind){
 const root:Vec3=[x,y-.05,z],top:Vec3=[x,y+h*.70,z],r=h*.065;
 for(const [dx,dz] of [[r,0],[0,r]])m.quad([root[0]-dx,root[1],root[2]-dz],[root[0]+dx,root[1],root[2]+dz],[top[0]+dx,top[1],top[2]+dz],[top[0]-dx,top[1],top[2]-dz],rgb(0x775635),2,true);
 if(kind==='pine'){m.cone(x,y+h*.26,z,h*.32,h*.78,0x3f754b,4,0,0);m.cone(x,y+h*.56,z,h*.24,h*.68,0x538653,4,0,0)}
 else if(kind==='palm'){for(let i=0;i<5;i++){const a=i*2*Math.PI/5;m.tri([x,y+h,z],[x+Math.cos(a+.65)*h*.31,y+h*.99,z+Math.sin(a+.65)*h*.31],[x+Math.cos(a)*h*.6,y+h*.76,z+Math.sin(a)*h*.6],rgb(0x4b8240),0,true)}}
 else m.ellipsoid(x,y+h*.82,z,h*.39,h*.46,h*.39,0x618d43,4,3,0x53833e,0);
}
export function treeGroundClear(x:number,z:number){const ch=channelAt(x,z);return !wet(x,z)&&shore(x,z)<-.75&&(!ch||ch.distance>ch.width+.40)&&bearstoneTerrace(x,z)<.13}
export function buildDecor(nodes:readonly Vec3[],roadPoints:readonly Vec3[]=[],protectedZones:readonly (readonly [Vec3,number])[]=[],overview?:Mesh){
 const m=new Mesh(),used:[number,number][]=[];
 const clear=(x:number,z:number)=>treeGroundClear(x,z)&&urbanCover(x,z)<.35&&!protectedZones.some(([n,r])=>Math.hypot(x-n[0],z-n[2])<r)&&!nodes.some(n=>Math.hypot(x-n[0],z-n[2])<1.7)&&!roadPoints.some(n=>Math.hypot(x-n[0],z-n[2])<.55);
 for(let g=0;g<GROVES.length;g++){const [cx,cz,r,baseCount,kind]=GROVES[g],count=Math.ceil(baseCount*1.22);for(let i=0,placed=0;i<count*5&&placed<count;i++){
  const seed=g*1000+i,a=rand(seed+11)*Math.PI*2,d=Math.sqrt(rand(seed+51))*r,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;
  if(!clear(x,z)||used.some(([u,v])=>Math.hypot(x-u,z-v)<.85)||FIELDS.some(([u,v,w,d])=>Math.hypot(x-u,z-v)<Math.hypot(w,d)*.57))continue;
  const y=ground(x,z);if(Math.abs(ground(x+.3,z)-ground(x-.3,z))>.3||Math.abs(ground(x,z+.3)-ground(x,z-.3))>.3)continue;
  const h=(.65+rand(seed+79)*.65)*1.45;if(g<28&&placed<baseCount)tree(m,x,y,z,h,kind);else overviewTree(m,x,y,z,h,kind);if(overview)overviewTree(overview,x,y,z,h,kind);used.push([x,z]);placed++;
 }}
 for(const [x,z,r,h] of MESAS)if(clear(x,z)&&nodes.every(n=>Math.hypot(x-n[0],z-n[2])>r+1)){mesa(m,x,z,r,h);if(overview)mesa(overview,x,z,r,h)}
 for(const [x,z,w,d,a] of FIELDS)if(clear(x,z)&&!channelAt(x,z)&&[[-1,-1],[1,-1],[1,1],[-1,1]].every(([u,v])=>!wet(x+u*w/2,z+v*d/2))){field(m,x,z,w,d,a);if(overview)field(overview,x,z,w,d,a)}
 return m;
}
