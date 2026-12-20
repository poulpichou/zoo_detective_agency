import {expect,test} from 'vitest';
import {PLACEMENTS} from '../layout';
import {assembleWorld,heightAt} from '../model';
import {assembleLandmark,part,type Landmark} from './types';
import {Mesh,STRIDE,transform} from '../mesh';
test('four city landmarks have separate reference-driven components and bounded geometry',()=>{
 const landmarks=PLACEMENTS.flatMap(p=>(p.model.landmarks??[]).map(l=>({p,l})));
 expect(landmarks.map(({l})=>l.id).sort()).toEqual(['bearstone-gate','iron-gate','music-town','panda-village']);
 for(const {p,l} of landmarks){
  const anchor=p.model.nodes.find(n=>n.id===l.id)!;expect(anchor).toBeDefined();
  expect(l.reference).toBe('assets/cities/'+l.id+'.webp');expect(l.parts.length).toBeGreaterThanOrEqual(4);
  expect(new Set(l.parts.map(q=>q.id)).size).toBe(l.parts.length);
  const t={x:p.x,y:0,z:p.z,yaw:p.yaw,scale:p.scale},a=assembleLandmark(l,t,anchor.at,heightAt);
  expect(a.mesh.triangles).toBeLessThan(4500);expect(a.mesh.data.every(Number.isFinite)).toBe(true);
  expect(a.components.every(c=>c.triangles>0)).toBe(true);
 }
 const w=assembleWorld();expect(w.triangles).toBeLessThan(70000);
 for(const {l} of landmarks)expect(w.groups.find(g=>g.id===l.id)?.triangles).toBeGreaterThan(0);
});
test('foundation adapts to slope while preserving rigid geometry, even after relocation/rotation',()=>{
 const l:Landmark={id:'test',reference:'test',parts:[part('box',1,2,m=>m.box(0,0,0,1,2,1,0xaabbcc,9),[1,1])]};
 const parent={x:8,y:0,z:12,yaw:90,scale:2},anchor=[3,0,-1] as const;
 const sample=(x:number,z:number)=>.22*x+.08*z;
 const {mesh,components}=assembleLandmark(l,parent,anchor,sample);
 const local=new Mesh();l.parts[0].draw(local);const origin=transform([4,0,1],parent),floor=components[0].floor;
 for(let i=0;i<local.data.length;i+=STRIDE){
  const target=transform([local.data[i],local.data[i+1],local.data[i+2]],{...parent,x:origin[0],y:floor,z:origin[2]});
  expect(mesh.data.slice(i,i+3)).toEqual([...target]);
 }
 expect(mesh.triangles).toBe(local.triangles+8);expect(floor).toBeGreaterThan(sample(origin[0],origin[2]));
});
