import {expect,test} from 'vitest';
import {atlasCities} from '../../world/atlas';
import {cameraMatrix,clampCamera,DEFAULT_CAMERA,orbit3D,pan3D,project3D,automaticPitch,zoomCamera} from './math';
import {assembleWorld,WORLD_IDS,worldLabels,worldRoute,worldStops,pointOnRoute,heightAt,smoothRoute,edgePoints} from './model';
import {PLACEMENTS} from './layout';
import {Mesh,STRIDE,transform,inverseXZ} from './mesh';
import {layoutAtlasLabels,stableAtlasLabels,labelDetail} from './labelLayout';
import {createAtlasRenderer} from './renderer';
test('every existing atlas destination has exactly one independently positioned model anchor',()=>{
 expect([...WORLD_IDS].sort()).toEqual(atlasCities.map(c=>c.id).sort());
 expect(new Set(PLACEMENTS.map(p=>p.model.id)).size).toBe(PLACEMENTS.length);
 for(const p of PLACEMENTS){expect(p.model.build().triangles>10||!!p.model.landmarks?.length).toBe(true);for(const n of p.model.nodes)expect(worldLabels[n.id].every(Number.isFinite)).toBe(true)}
});
test('full-world mesh is finite, deterministic and fits the static mobile geometry budget',()=>{
 const m=assembleWorld();expect(m.vertices.length% (STRIDE*3)).toBe(0);expect(m.triangles).toBeGreaterThan(10000);expect(m.triangles).toBeLessThan(70000);expect(m.vertices.byteLength).toBeLessThan(7600000);
 expect(m.vertices.every(Number.isFinite)).toBe(true);expect(m.groups.reduce((s,g)=>s+g.triangles,0)).toBe(m.triangles);
 const n=assembleWorld();expect(n.vertices.length).toBe(m.vertices.length);expect(n.vertices.every((v,i)=>v===m.vertices[i])).toBe(true);
});
test('region transforms move geometry and anchors together without modifying the local model',()=>{
 const local=new Mesh();local.box(0,0,0,1,2,3,0x88aa99);
 const transformSpec={x:12,y:5,z:-8,yaw:90,scale:2},merged=new Mesh();merged.append(local,transformSpec);
 const p=[local.data[0],local.data[1],local.data[2]] as const;
 expect(merged.data.slice(0,3)).toEqual([...transform(p,transformSpec)]);
 const [x,,z]=transform(p,transformSpec);const [lx,lz]=inverseXZ(x,z,transformSpec);expect(lx).toBeCloseTo(p[0]);expect(lz).toBeCloseTo(p[2]);
 expect(merged.data.slice(3,9)).toEqual(local.data.slice(3,9));
});
test('complete map fits default landscape across four cardinal orientations',()=>{
 for(const size of [{width:640,height:360},{width:932,height:400},{width:1024,height:768}])for(const yaw of [0,90,180,270]){
  const matrix=cameraMatrix({...DEFAULT_CAMERA,yaw},size);
  for(const id of WORLD_IDS)expect(project3D(worldLabels[id],matrix,size).visible,id+' yaw='+yaw).toBe(true);
 }
});
test('camera has real height, full orbit, bounded pitch/zoom and pan',()=>{
 const size={width:844,height:390},matrix=cameraMatrix(DEFAULT_CAMERA,size);
 expect(project3D([0,5,0],matrix,size).y).toBeLessThan(project3D([0,0,0],matrix,size).y);
 expect(clampCamera({x:100,z:-100,zoom:100,yaw:560,pitch:100})).toEqual({x:55,z:-48,zoom:6,yaw:200,pitch:82});
 expect(clampCamera({...DEFAULT_CAMERA,yaw:-20,pitch:0}).yaw).toBe(340);
 expect(orbit3D(DEFAULT_CAMERA,100,50).pitch).toBe(81);
 expect(pan3D({...DEFAULT_CAMERA,zoom:3},100,50,size).x).toBeLessThan(0);
 expect(project3D(worldLabels['toyforge'],cameraMatrix({...DEFAULT_CAMERA,yaw:180},size),size)).not.toEqual(project3D(worldLabels['toyforge'],matrix,size));
});
test('all destinations have continuous routes from District and reversible travel',()=>{
 for(const id of WORLD_IDS){
  const points=worldRoute('zootown',id);
  if(id==='zootown'){expect(points).toEqual([]);continue}
  expect(points.length,id).toBeGreaterThan(1);
  expect(points[0][0]).toBeCloseTo(worldStops.zootown[0]);expect(points.at(-1)![2]).toBeCloseTo(worldStops[id][2]);
  for(const p of points)expect(p[1]).toBeCloseTo(heightAt(p[0],p[2])+.11);
  expect(pointOnRoute(points,0)).toEqual(points[0]);expect(pointOnRoute(points,1)).toEqual(points.at(-1));expect(pointOnRoute(points,.5)).not.toEqual(points[0]);
 }
 expect(worldRoute('missing','zootown')).toEqual([]);expect(pointOnRoute([],0)).toBeNull();
});
test('labels prioritize the selected pin and do not overlap',()=>{
 const anchors=[{id:'a',name:'Toyforge',x:250,y:150,priority:3,visible:true},{id:'b',name:'Iron Gate',x:250,y:150,priority:0,visible:true},{id:'c',name:'Music Town',x:270,y:150,priority:1,visible:true}];
 const labels=layoutAtlasLabels(anchors,640,360);expect(labels.a).toBeTruthy();
 const boxes=Object.values(labels);for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];expect(a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y).toBe(false)}
});
test('missing WebGL falls back to the original map',()=>expect(()=>createAtlasRenderer({getContext:()=>null} as unknown as HTMLCanvasElement)).toThrow('WebGL unavailable'));

test('route rounding retains endpoints and rounds a right angle',()=>{const a=[-4,1,0] as const,b=[0,1,0] as const,c=[0,1,4] as const;const p=smoothRoute([a,b,c]);expect(p[0].slice(0,1)).toEqual(a.slice(0,1));expect(p.at(-1)![2]).toBe(c[2]);expect(p.length).toBeGreaterThan(3);expect(p.some(v=>v[0]<0&&v[2]>0)).toBe(true);expect(p.some(v=>v[0]===0&&v[2]===0)).toBe(false)});

test('road and direct travel share a curved path rather than a straight city chord',()=>{
 const a=worldStops['snowflake'],b=worldStops['pine-valley'],points=edgePoints(['snowflake','pine-valley']);
 expect(points.some(p=>Math.abs((p[0]-a[0])*(b[2]-a[2])-(p[2]-a[2])*(b[0]-a[0]))>.1)).toBe(true);
 expect(worldRoute('snowflake','pine-valley')).toEqual(points);
});
test('ordinary labels wait for zoom, keep their side and require space before reappearing',()=>{
 expect(labelDetail(1,false)).toBe(false);expect(labelDetail(1.28,false)).toBe(true);expect(labelDetail(1.25,true)).toBe(true);expect(labelDetail(1.11,true)).toBe(false);
 const a={id:'a',name:'Pine Valley',x:200,y:150,priority:1,visible:true};
 expect(stableAtlasLabels([a],640,360,{}, {},false).boxes.a).toBeUndefined();
 const first=stableAtlasLabels([a],640,360);expect(first.boxes.a).toBeDefined();
 const blocker={id:'b',name:'Snowflake',x:200,y:130,priority:0,visible:true};
 const hidden=stableAtlasLabels([a,blocker],640,360,first.slots,first.boxes);
 expect(hidden.boxes.a).toBeUndefined();expect(hidden.slots.a).toBe(first.slots.a);
 const back=stableAtlasLabels([{...a,x:202}],640,360,hidden.slots,hidden.boxes);
 expect(back.slots.a).toBe(first.slots.a);expect(back.boxes.a).toBeDefined();
});

test('automatic camera pitch descends continuously with zoom and keeps expert override',()=>{
 expect(automaticPitch(1)).toBe(70);expect(automaticPitch(6)).toBe(30);
 for(let z=1.1;z<6;z+=.1)expect(automaticPitch(z)).toBeLessThan(automaticPitch(z-.1));
 expect(zoomCamera(DEFAULT_CAMERA,3).pitch).toBe(automaticPitch(3));
 expect(zoomCamera(DEFAULT_CAMERA,3,false).pitch).toBe(DEFAULT_CAMERA.pitch);
});
