import {Mesh,type Transform,transform} from '../mesh';
import type {Vec3} from '../math';
// A city contains individually movable rigid components. Footprints are local X/Z dimensions.
export type Part={id:string;x:number;z:number;yaw?:number;footprint?:readonly [number,number];foundation?:number;settle?:'front';draw:(m:Mesh)=>void};
export type Landmark={id:string;reference:string;parts:readonly Part[]};
export const part=(id:string,x:number,z:number,draw:Part['draw'],footprint?:Part['footprint'],foundation?:number,yaw?:number):Part=>({id,x,z,draw,footprint,foundation,yaw});
export type GroundSampler=(x:number,z:number)=>number;
export function assembleLandmark(model:Landmark,parent:Transform,anchor:Vec3,sample:GroundSampler){
 const mesh=new Mesh(),components:{id:string;triangles:number;floor:number}[]=[];
 for(const p of model.parts){
  const origin=transform([anchor[0]+p.x,0,anchor[2]+p.z],parent),t:Transform={x:origin[0],y:0,z:origin[2],yaw:parent.yaw+(p.yaw??0),scale:parent.scale};
  const corners=p.footprint?([[-1,-1],[1,-1],[1,1],[-1,1]] as const).map(([x,z])=>transform([x*p.footprint![0]/2,0,z*p.footprint![1]/2],t)):[];
  const heights=corners.map(q=>sample(q[0],q[2]));t.y=Math.max(sample(t.x,t.z),...(p.settle==='front'?heights.slice(2):heights))+.045;
  const local=new Mesh();p.draw(local);const before=mesh.triangles;mesh.append(local,t);
  if(corners.length){
   // The top is level while the skirt reaches the varying ground; no per-vertex building warp.
   const color=p.foundation??0xa99b7b, tint:[number,number,number]=[(color>>16&255)/255,(color>>8&255)/255,(color&255)/255];
   for(let i=0;i<4;i++){const j=(i+1)%4,a=corners[i],b=corners[j];mesh.quad([a[0],Math.min(t.y,heights[i]-.12),a[2]],[b[0],Math.min(t.y,heights[j]-.12),b[2]],[b[0],t.y,b[2]],[a[0],t.y,a[2]],tint,1)}
  }
  components.push({id:p.id,triangles:mesh.triangles-before,floor:t.y});
 }
 return {mesh,components};
}
