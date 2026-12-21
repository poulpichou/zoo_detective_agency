import {Mesh,STRIDE,type Transform,transform} from '../mesh';
import type {Vec3} from '../math';
// A city contains individually movable rigid components. Footprints are local X/Z dimensions.
export type Part={id:string;x:number;z:number;yaw?:number;footprint?:readonly [number,number];foundation?:number;settle?:'front';fixedFloor?:number;foundationShape?:'ellipse'|'tapered';groundBlend?:boolean;skirtWidth?:number;draw:(m:Mesh)=>void};
export type Landmark={id:string;reference:string;yaw?:number;stoneRepeat?:number;parts:readonly Part[]};
export const part=(id:string,x:number,z:number,draw:Part['draw'],footprint?:Part['footprint'],foundation?:number,yaw?:number):Part=>({id,x,z,draw,footprint,foundation,yaw});
export type GroundSampler=(x:number,z:number)=>number;
export function assembleLandmark(model:Landmark,parent:Transform,anchor:Vec3,sample:GroundSampler){
 const mesh=new Mesh(),components:{id:string;triangles:number;floor:number}[]=[];
 for(const p of model.parts){
  const offset=transform([p.x,0,p.z],{x:anchor[0],y:0,z:anchor[2],yaw:model.yaw??0,scale:1});
  const origin=transform(offset,parent),t:Transform={x:origin[0],y:0,z:origin[2],yaw:parent.yaw+(model.yaw??0)+(p.yaw??0),scale:parent.scale};
  const outline=p.foundationShape==='ellipse'?Array.from({length:24},(_,i)=>[Math.cos(i*Math.PI/12),Math.sin(i*Math.PI/12)] as const):[[-1,-1],[1,-1],[1,1],[-1,1]] as const;
  const corners=p.footprint?outline.map(([x,z])=>transform([x*p.footprint![0]/2,0,z*p.footprint![1]/2],t)):[];
  const heights=corners.map(q=>sample(q[0],q[2]));t.y=p.fixedFloor??(Math.max(sample(t.x,t.z),...(p.settle==='front'?heights.slice(2):heights))+.045);
  const local=new Mesh();p.draw(local);if(model.stoneRepeat)for(let i=0;i<local.data.length;i+=STRIDE)if(local.data[i+8]===9){local.data[i+6]*=model.stoneRepeat;local.data[i+7]*=model.stoneRepeat}const before=mesh.triangles;mesh.append(local,t);
  if(corners.length){
   // The top is level while the skirt reaches the varying ground; no per-vertex building warp.
   const color=p.foundation??0xa99b7b, tint:[number,number,number]=[(color>>16&255)/255,(color>>8&255)/255,(color&255)/255];
   for(let i=0;i<corners.length;i++){const j=(i+1)%corners.length,a=corners[i],b=corners[j],topA:Vec3=[a[0],t.y,a[2]],topB:Vec3=[b[0],t.y,b[2]];
    if(p.foundationShape){
     // A snow/earth bank fades to the real terrain rather than a rectangular slab.
     const outer=(v:Vec3):Vec3=>{const dx=v[0]-t.x,dz=v[2]-t.z,len=Math.hypot(dx,dz)||1,x=v[0]+dx/len*(p.skirtWidth??(p.foundationShape==='ellipse'?.40:.85))*t.scale,z=v[2]+dz/len*(p.skirtWidth??(p.foundationShape==='ellipse'?.40:.85))*t.scale;return [x,sample(x,z)-.04,z]};
     mesh.tri([t.x,t.y,t.z],topB,topA,tint,1);mesh.quad(topA,topB,outer(b),outer(a),tint,p.groundBlend?5:1);
    }else mesh.quad([a[0],Math.min(t.y,heights[i]-.12),a[2]],[b[0],Math.min(t.y,heights[j]-.12),b[2]],topB,topA,tint,1);
   }
  }
  components.push({id:p.id,triangles:mesh.triangles-before,floor:t.y});
 }
 return {mesh,components};
}
