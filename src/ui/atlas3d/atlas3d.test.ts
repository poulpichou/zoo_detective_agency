import {expect,test} from 'vitest';
import {world} from '../../world/content';
import {cameraMatrix,clampCamera,DEFAULT_CAMERA,pan3D,project3D} from './math';
import {ground,makePilotMesh,PILOT_IDS,pilotLabels,pilotRoute,pilotStops,pointOnRoute} from './model';
import {createAtlasRenderer} from './renderer';
test('pilot destinations use the four real playable city IDs, without new game data',()=>{
 expect(PILOT_IDS).toEqual(['toyforge','iron-gate','iron-mine','music-town']);
 for(const id of PILOT_IDS){
  expect(world.cities.find(c=>c.id===id)?.background).toBeTruthy();
  expect(world.places.some(p=>p.city===id)).toBe(true);
  const [x,y,z]=pilotStops[id];expect(y).toBeCloseTo(ground(x,z)+.07);expect(y).toBeGreaterThan(0);
 }
});
test('the fully procedural static mesh is finite, deterministic and small',()=>{
 const mesh=makePilotMesh();expect(mesh.length%18).toBe(0);expect(mesh.length/18).toBeGreaterThan(1000);expect(mesh.length/18).toBeLessThan(12000);
 expect(mesh.byteLength).toBeLessThan(900000);expect(mesh.every(Number.isFinite)).toBe(true);
 const second=makePilotMesh();expect(second.length).toBe(mesh.length);expect(mesh.every((value,i)=>value===second[i])).toBe(true);
});
test('all four label anchors fit in the default landscape view across sensor angles',()=>{
 for(const size of [{width:640,height:360},{width:844,height:390},{width:932,height:400},{width:1100,height:300},{width:1024,height:768}])
  for(const motion of [{x:0,y:0},{x:5,y:0},{x:-5,y:0},{x:0,y:5},{x:0,y:-5}]){
   const matrix=cameraMatrix(DEFAULT_CAMERA,size,motion),points=PILOT_IDS.map(id=>project3D(pilotLabels[id],matrix,size));
   for(const p of points){expect(p.visible).toBe(true);expect(p.x).toBeGreaterThan(30);expect(p.x).toBeLessThan(size.width-46);expect(p.y).toBeGreaterThan(38);expect(p.y).toBeLessThan(size.height-27)}
  }
});
test('actual height and perspective affect projected positions, and manual orbit reveals other sides',()=>{
 const size={width:844,height:390},matrix=cameraMatrix(DEFAULT_CAMERA,size);
 const low=project3D([0,0,0],matrix,size),high=project3D([0,5,0],matrix,size);
 expect(high.y).toBeLessThan(low.y);
 const turned=project3D(pilotLabels['toyforge'],cameraMatrix({...DEFAULT_CAMERA,yaw:35},size),size);
 expect(turned.x).not.toBeCloseTo(project3D(pilotLabels['toyforge'],matrix,size).x,2);
 const tilted=project3D(pilotLabels['iron-mine'],cameraMatrix(DEFAULT_CAMERA,size,{x:4,y:2}),size);
 expect(tilted).not.toEqual(project3D(pilotLabels['iron-mine'],matrix,size));
});
test('camera zoom, pan and manual orbit remain bounded',()=>{
 expect(clampCamera({x:100,z:-100,zoom:100,yaw:200})).toEqual({x:11,z:-7.15,zoom:2.8,yaw:40});
 expect(clampCamera({x:100,z:-100,zoom:0,yaw:-200})).toEqual({x:0,z:0,zoom:.85,yaw:-40});
 const pan=pan3D({...DEFAULT_CAMERA,zoom:2},100,50,{width:844,height:390});
 expect(pan.x).toBeLessThan(0);expect(pan.z).toBeLessThan(0);
});
test('all internal visual routes meet their city anchors and have continuous terrain-following samples',()=>{
 for(const from of PILOT_IDS)for(const to of PILOT_IDS){
  const route=pilotRoute(from,to);
  if(from===to){expect(route).toEqual([]);continue}
  expect(route.length).toBeGreaterThan(2);
  for(const [p,id] of [[route[0],from],[route.at(-1)!,to]] as const){expect(p[0]).toBeCloseTo(pilotStops[id][0]);expect(p[2]).toBeCloseTo(pilotStops[id][2])}
  expect(pointOnRoute(route,0)).toEqual(route[0]);expect(pointOnRoute(route,1)).toEqual(route.at(-1));
  expect(pointOnRoute(route,.5)).not.toEqual(route[0]);
  for(const p of route)expect(p[1]).toBeCloseTo(ground(p[0],p[2])+.12);
 }
 expect(pilotRoute('zootown','iron-gate')).toEqual([]);expect(pointOnRoute([],0)).toBeNull();
});
test('a missing WebGL context fails immediately for the wrapper fallback',()=>{
 const canvas={getContext:()=>null} as unknown as HTMLCanvasElement;
 expect(()=>createAtlasRenderer(canvas)).toThrow('WebGL unavailable');
});
