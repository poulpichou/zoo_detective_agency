// World assembly is independent of the existing 2D atlas. City and region models remain local meshes.
import {Mesh,STRIDE,inverseXZ,transform,rgb,line,mix,type Transform} from './mesh';
import {PLACEMENTS,EDGES,type Edge} from './layout';
import {makeTerrain,ground,shore} from './terrain';
import {channelAt,rawGround,bearstoneTerrace} from './geography';
import {assembleLandmark} from './landmarks/types';
import {biomeWeights} from './terrainSurface';
import {buildDecor} from './decor';
import {sub,type Vec3} from './math';
export {ground} from './terrain';
const placements=PLACEMENTS.map(p=>({...p,t:{x:p.x,y:p.followTerrain?0:p.altitude??Math.max(.14,ground(p.x,p.z)),z:p.z,yaw:p.yaw,scale:p.scale} satisfies Transform}));
// Local models use the same elevation transform for labels, geometry and route anchors.
type Placed=typeof placements[number];
function baseAt(p:Placed,x:number,z:number){
 if(!p.followTerrain)return 0;
 // Penguin Port is a coastal landing, not part of the mountain ridge.
 if(p.model.id==='frostlands'&&inverseXZ(x,z,p.t)[0]<-11)return .42;
 return Math.max(.15,rawGround(x,z));
}
function place(p:Placed,local:Vec3):Vec3{const q=transform(local,p.t);return [q[0],q[1]+baseAt(p,q[0],q[2]),q[2]]}
export const WORLD_IDS=placements.flatMap(p=>p.model.nodes.map(n=>n.id));
export const worldStops:Record<string,Vec3>=Object.fromEntries(placements.flatMap(p=>p.model.nodes.map(n=>[n.id,place(p,n.at)])));
export const worldLabels:Record<string,Vec3>=Object.fromEntries(placements.flatMap(p=>p.model.nodes.map(n=>[n.id,place(p,[n.at[0],n.at[1]+n.labelHeight,n.at[2]])])));
export function heightAt(x:number,z:number){
 const ch=channelAt(x,z);let y=Math.max(0,ground(x,z),ch&&ch.distance<ch.width+.1?ch.level+.19:0);
 for(const p of placements){if(!p.model.relief)continue;const [lx,lz]=inverseXZ(x,z,p.t);if(Math.abs(lx)>13||Math.abs(lz)>15)continue;const h=p.model.relief(lx,lz);if(h>.03)y=Math.max(y,p.t.y+baseAt(p,x,z)+h*p.scale)}
 // Deck height only for the driveable central strip; the underlying sea remains untouched.
 if(Math.abs(z-2.8)<.63&&Math.abs(x+32.65)<2.36)y=Math.max(y,.05+.76*1.35);
 return y;
}
const length=(a:Vec3,b:Vec3)=>Math.hypot(...sub(a,b));
function segment(a:Vec3,b:Vec3):Vec3[]{
 const n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[2]-b[2])/.65)),points:Vec3[]=[];
 for(let i=0;i<=n;i++){const f=i/n,x=a[0]+(b[0]-a[0])*f,z=a[2]+(b[2]-a[2])*f,y=heightAt(x,z);points.push([x,y+.11,z])}
 return points;
}
// One deterministic gentle bend per edge. Roads and travel previews share control points.
export function roadTint(x:number,z:number){
 const w=biomeWeights(x,z),colors=[rgb(0xb8ad7d),rgb(0xa4b9ba),rgb(0xcaa171),rgb(0x9a8762)];
 const tint=colors[0].map((_,i)=>colors.reduce((v,c,j)=>v+c[i]*w[j],0)) as [number,number,number];
 return mix(tint,rgb(0xb9ac91),bearstoneTerrace(x,z)*.8);
}
function edgeControls(edge:Edge):Vec3[]{
 const [a,b,mode]=edge,A=worldStops[a],B=worldStops[b],dx=B[0]-A[0],dz=B[2]-A[2],len=Math.hypot(dx,dz);
 if(a==='main-street'&&b==='zootown'||b==='main-street'&&a==='zootown')return a==='zootown'?[A,[-35.35,0,2.8],[-29.95,0,2.8],B]:[A,[-29.95,0,2.8],[-35.35,0,2.8],B];
 const amplitude=Math.min(1.9,len*.13),side=(a.charCodeAt(0)+b.charCodeAt(0))%2?1:-1;
 const candidate=(sign:number):Vec3=>[(A[0]+B[0])/2-dz/Math.max(.001,len)*amplitude*sign,0,(A[2]+B[2])/2+dx/Math.max(.001,len)*amplitude*sign];
 const p=candidate(side),q=candidate(-side),mid=mode==='sea'?p:shore(p[0],p[2])<=shore(q[0],q[2])?p:q;
 return [A,mid,B];
}
export function edgePoints(edge:Edge){return smoothRoute(edgeControls(edge))}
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
 const route:Vec3[]=[worldStops[to]];let id=to;
 while(id!==from){const step=prev.get(id)!,controls=edgeControls(step.edge);if(step.edge[0]!==step.from)controls.reverse();route.unshift(...controls.slice(0,-1));id=step.from}
 return smoothRoute(route);
}
// Round the actual junctions before terrain sampling, keeping the endpoints and the graph.
export function smoothRoute(points:readonly Vec3[]):Vec3[]{
 if(points.length<2)return [...points];
 const result:Vec3[]=[];
 const at=(p:Vec3):Vec3=>[p[0],heightAt(p[0],p[2])+.11,p[2]];
 let cursor=points[0];
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],b=points[i],c=points[i+1],lenA=Math.hypot(a[0]-b[0],a[2]-b[2]),lenB=Math.hypot(c[0]-b[0],c[2]-b[2]),radius=Math.min(1.8,lenA*.28,lenB*.28);
  if(radius<.05)continue;
  const p=mix(b,a,radius/lenA),q=mix(b,c,radius/lenB);
  result.push(...segment(cursor,p).slice(result.length?1:0));
  for(let j=1;j<=8;j++){const t=j/8;result.push(at(mix(mix(p,b,t),mix(b,q,t),t)))}
  cursor=q;
 }
 result.push(...segment(cursor,points[points.length-1]).slice(result.length?1:0));return result;
}
export function pointOnRoute(points:readonly Vec3[],progress:number):Vec3|null{
 if(!points.length)return null;if(progress<=0)return points[0];if(progress>=1)return points[points.length-1];
 const lengths=points.slice(1).map((p,i)=>length(p,points[i])),total=lengths.reduce((a,b)=>a+b,0);let distance=total*progress;
 for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]&&lengths[i]>0)return mix(points[i],points[i+1],distance/lengths[i]);distance-=lengths[i]}return points[points.length-1];
}
export type MeshStat={id:string;triangles:number};
export function assembleWorld(withOverview=false){
 const mesh=makeTerrain(),groups:MeshStat[]=[{id:'base-terrain',triangles:mesh.triangles}];
 // Only land portions receive permanent painted roads; sea crossing appears on selection.
 const before=mesh.triangles,roadPoints:Vec3[]=[];
 for(const edge of EDGES){if(edge[2]==='sea'||edge[2]==='air')continue;const points=edgePoints(edge);roadPoints.push(...points);for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],x=(a[0]+b[0])/2,z=(a[2]+b[2])/2,ch=channelAt(x,z);
  if(Math.abs(z-2.8)<.63&&Math.abs(x+32.65)<2.36)continue;
  if(ch&&ch.distance<ch.width+.12&&shore(x,z)<1.5){
   const deck=(p:Vec3):Vec3=>[p[0],p[1]+.04,p[2]];line(mesh,deck(a),deck(b),.62,rgb(0xa98556),2);
   const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1;
   for(const side of [-1,1]){const q=(p:Vec3):Vec3=>[p[0]-dz/l*.31*side,p[1]+.16,p[2]+dx/l*.31*side];line(mesh,q(a),q(b),.06,rgb(0x725438),2)}
  }else if(shore(x,z)<-.5)line(mesh,a,b,.25,roadTint(x,z),1)
 }}
 groups.push({id:'roads',triangles:mesh.triangles-before});
 for(const p of placements){const local=p.model.build();mesh.append(local,p.t,p.followTerrain?q=>[q[0],q[1]+baseAt(p,q[0],q[2]),q[2]]:undefined);groups.push({id:p.model.id,triangles:local.triangles});
  for(const landmark of p.model.landmarks??[]){
   const node=p.model.nodes.find(n=>n.id===landmark.id);if(!node)throw new Error('Missing landmark anchor '+landmark.id);
   const placed=assembleLandmark(landmark,p.t,node.at,(x,z)=>heightAt(x,z));
   mesh.append(placed.mesh,{x:0,y:0,z:0,yaw:0,scale:1});groups.push({id:landmark.id,triangles:placed.mesh.triangles});
  }
 }
 const sharedTriangles=mesh.triangles,overview=withOverview?new Mesh():undefined;
 const scenery=buildDecor(Object.values(worldStops),roadPoints,[[worldStops['bearstone-gate'],5.2],[worldStops['music-town'],4.5],[worldStops['iron-gate'],4.0],[worldStops['panda-village'],3.3],[worldStops['snowflake'],3.1],[worldStops['snowpeak'],2.2],[worldStops['iceberg-bay'],2.0],[worldStops['pine-valley'],2.0],[worldStops['marmot-hill'],1.2],[worldStops['penguin-port'],2.0],[worldStops['zootown'],3.4],[worldStops['main-street'],3.1],[worldStops['squirrel-park'],2.4],[worldStops['acropolis'],3.1],[worldStops['oasis-town'],2.6],[worldStops['dino-valley'],2.3],[worldStops['lions-rock'],2.5],[worldStops['pirate-village'],3.1],[worldStops['turtle-bay'],2.1],[worldStops['tropico'],3.4],[worldStops['banana-falls'],1.9],[worldStops['canopy-city'],2.0],[worldStops['stoneworks'],2.7],[worldStops['pilgrim-village'],3.0],[worldStops.woodwork,3.4],[worldStops.freiroom,2.7],[worldStops['sneaker-city'],2.9],[worldStops['honey-hollow'],2.2],[worldStops['kangaroo-springs'],2.2]],overview);mesh.append(scenery,{x:0,y:0,z:0,yaw:0,scale:1});groups.push({id:"scenery",triangles:scenery.triangles});
 const vertices=mesh.toArray();return {vertices,groups,triangles:vertices.length/(STRIDE*3),sharedTriangles,overviewVertices:overview?.toArray()};
}
