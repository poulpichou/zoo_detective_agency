// World assembly is independent of the existing 2D atlas. City and region models remain local meshes.
import {Mesh,STRIDE,inverseXZ,transform,rgb,line,mix,type Transform} from './mesh';
import {PLACEMENTS,EDGES,type Edge} from './layout';
import {makeTerrain,ground,shore} from './terrain';
import {channelAt} from './geography';
import {buildDecor} from './decor';
import {sub,type Vec3} from './math';
export {ground} from './terrain';
const placements=PLACEMENTS.map(p=>({...p,t:{x:p.x,y:p.altitude??Math.max(.14,ground(p.x,p.z)),z:p.z,yaw:p.yaw,scale:p.scale} satisfies Transform}));
export const WORLD_IDS=placements.flatMap(p=>p.model.nodes.map(n=>n.id));
export const worldStops:Record<string,Vec3>=Object.fromEntries(placements.flatMap(p=>p.model.nodes.map(n=>[n.id,transform(n.at,p.t)])));
export const worldLabels:Record<string,Vec3>=Object.fromEntries(placements.flatMap(p=>p.model.nodes.map(n=>[n.id,transform([n.at[0],n.at[1]+n.labelHeight,n.at[2]],p.t)])));
export function heightAt(x:number,z:number){
 const ch=channelAt(x,z);let y=Math.max(0,ground(x,z),ch&&ch.distance<ch.width+.1?ch.level+.19:0);
 for(const p of placements){if(!p.model.relief)continue;const [lx,lz]=inverseXZ(x,z,p.t);if(Math.abs(lx)>13||Math.abs(lz)>15)continue;const h=p.model.relief(lx,lz);if(h>.03)y=Math.max(y,p.t.y+h*p.scale)}
 return y;
}
const length=(a:Vec3,b:Vec3)=>Math.hypot(...sub(a,b));
function segment(a:Vec3,b:Vec3):Vec3[]{
 const n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[2]-b[2])/.65)),points:Vec3[]=[];
 for(let i=0;i<=n;i++){const f=i/n,x=a[0]+(b[0]-a[0])*f,z=a[2]+(b[2]-a[2])*f,y=heightAt(x,z);points.push([x,y+.11,z])}
 return points;
}
function edgePoints(edge:Edge){
 const [a,b]=edge;return segment(worldStops[a],worldStops[b]);
}
const adjacent=new Map<string,{to:string;edge:Edge;cost:number}[]>();
for(const id of WORLD_IDS)adjacent.set(id,[]);
for(const e of EDGES){const [a,b]=e,d=length(worldStops[a],worldStops[b]);adjacent.get(a)?.push({to:b,edge:e,cost:d});adjacent.get(b)?.push({to:a,edge:e,cost:d})}
export function worldRoute(from:string|null,to:string):Vec3[]{
 if(!from||from===to||!adjacent.has(from)||!adjacent.has(to))return [];
 const remaining=new Set(WORLD_IDS),dist=new Map<string,number>([[from,0]]),prev=new Map<string,{from:string;edge:Edge}>();
 while(remaining.size){const current=[...remaining].reduce((best,id)=>(dist.get(id)??Infinity)<(dist.get(best)??Infinity)?id:best,remaining.values().next().value!);if(!dist.has(current))break;remaining.delete(current);if(current===to)break;
  for(const step of adjacent.get(current)!){const n=dist.get(current)!+step.cost;if(n<(dist.get(step.to)??Infinity)){dist.set(step.to,n);prev.set(step.to,{from:current,edge:step.edge})}}
 }
 if(!prev.has(to))return [];
 const route:Vec3[][]=[];let id=to;
 while(id!==from){const step=prev.get(id)!;const points=edgePoints(step.edge);route.unshift(step.edge[0]===step.from?points:points.reverse());id=step.from}
 return route.flatMap((p,i)=>i?p.slice(1):p);
}
export function pointOnRoute(points:readonly Vec3[],progress:number):Vec3|null{
 if(!points.length)return null;if(progress<=0)return points[0];if(progress>=1)return points[points.length-1];
 const lengths=points.slice(1).map((p,i)=>length(p,points[i])),total=lengths.reduce((a,b)=>a+b,0);let distance=total*progress;
 for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]&&lengths[i]>0)return mix(points[i],points[i+1],distance/lengths[i]);distance-=lengths[i]}return points[points.length-1];
}
export type MeshStat={id:string;triangles:number};
export function assembleWorld(){
 const mesh=makeTerrain(),groups:MeshStat[]=[{id:'base-terrain',triangles:mesh.triangles}];
 // Only land portions receive permanent painted roads; sea crossing appears on selection.
 const before=mesh.triangles,roadPoints:Vec3[]=[];
 for(const edge of EDGES){if(edge[2]==='sea')continue;const points=edgePoints(edge);roadPoints.push(...points);for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],x=(a[0]+b[0])/2,z=(a[2]+b[2])/2,ch=channelAt(x,z);
  if(ch&&ch.distance<ch.width+.12&&shore(x,z)<1.5){
   const deck=(p:Vec3):Vec3=>[p[0],p[1]+.04,p[2]];line(mesh,deck(a),deck(b),.62,rgb(0xa98556),2);
   const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1;
   for(const side of [-1,1]){const q=(p:Vec3):Vec3=>[p[0]-dz/l*.31*side,p[1]+.16,p[2]+dx/l*.31*side];line(mesh,q(a),q(b),.06,rgb(0x725438),2)}
  }else if(shore(x,z)<-.5)line(mesh,a,b,.25,rgb(0xb8ad7d),1)
 }}
 groups.push({id:'roads',triangles:mesh.triangles-before});
 for(const p of placements){const local=p.model.build();mesh.append(local,p.t);groups.push({id:p.model.id,triangles:local.triangles})}
 const scenery=buildDecor(Object.values(worldStops),roadPoints);mesh.append(scenery,{x:0,y:0,z:0,yaw:0,scale:1});groups.push({id:"scenery",triangles:scenery.triangles});
 const vertices=mesh.toArray();return {vertices,groups,triangles:vertices.length/(STRIDE*3)};
}
