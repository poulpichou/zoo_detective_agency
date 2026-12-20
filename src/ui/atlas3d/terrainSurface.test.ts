import {expect,test} from 'vitest';
import {biomeWeights,makeSurfaceMask,SURFACE_MASK_SIZE} from './terrainSurface';
import {PLACEMENTS} from './layout';
import {assembleWorld} from './model';
import {STRIDE} from './mesh';
test('the four biome weights are normalized, finite and smoothly varying',()=>{
 for(let x=-64;x<=64;x+=4)for(let z=-40;z<=40;z+=4){
  const a=biomeWeights(x,z),b=biomeWeights(x+.05,z);
  expect(a.every(w=>Number.isFinite(w)&&w>=0&&w<=1)).toBe(true);
  expect(a.reduce((sum,w)=>sum+w,0)).toBeCloseTo(1,8);
  expect(a.every((w,i)=>Math.abs(w-b[i])<.1)).toBe(true);
 }
});
test('biomes follow the modular placement centers and distinguish climate',()=>{
 for(const [id,channel] of [['frostlands',1],['golden-dunes',2],['mango-jungle',3],['bearstone',3],['valley',0]] as const){
  const p=PLACEMENTS.find(p=>p.model.id===id)!;
  const w=biomeWeights(p.x,p.z);expect(w[channel],id).toBeGreaterThan(.55);
 }
});
test('the cached mask encodes a small RGBA texture and keeps normalized weights after quantization',()=>{
 const mask=makeSurfaceMask();expect(mask.length).toBe(SURFACE_MASK_SIZE**2*4);expect(makeSurfaceMask()).toBe(mask);
 for(let i=0;i<mask.length;i+=4)expect(Math.abs(mask[i]+mask[i+1]+mask[i+2]+mask[i+3]-255)).toBeLessThanOrEqual(2);
});
test('only the base terrain uses the painted shader material; mesh and geometry count are unchanged',()=>{
 const m=assembleWorld();expect(m.triangles).toBe(33340);expect(m.vertices.byteLength).toBe(3600720);
 let painted=0,foothills=0;
 for(let i=8;i<m.vertices.length;i+=STRIDE)if(m.vertices[i]===4){painted++;expect(i).toBeLessThan(m.groups[0].triangles*3*STRIDE)}else if(m.vertices[i]===5){foothills++;expect(i).toBeGreaterThan(m.groups[0].triangles*3*STRIDE)}
 expect(painted).toBeGreaterThan(30000);expect(foothills).toBeGreaterThan(0);
});
