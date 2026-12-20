import {expect,test} from 'vitest';
import {ARCHITECTURE_GRID,ARCHITECTURE_SIZE,ARCHITECTURE_ATLAS,ARCHITECTURE_MATERIALS,ARCHITECTURE_MEANS,MAT} from './architectureMaterials';
import {PLACEMENTS} from './layout';
import {assembleWorld} from './model';
import {Mesh,STRIDE} from './mesh';
test('architecture atlas has 16 semantic padded cells and bounded power-of-two dimensions',()=>{
 expect(Object.keys(MAT)).toEqual(ARCHITECTURE_MATERIALS.map(([key])=>key));
 expect(Object.values(MAT)).toEqual(Array.from({length:16},(_,i)=>i+9));
 expect(ARCHITECTURE_GRID**2).toBe(ARCHITECTURE_MEANS.length);
 expect(ARCHITECTURE_SIZE/ARCHITECTURE_GRID).toBe(256);expect(ARCHITECTURE_ATLAS).toMatch(/\.png$/);
 expect(ARCHITECTURE_MEANS.flat().every(v=>v>0&&v<1)).toBe(true);
});
test('all material IDs remain used with a bounded world geometry budget',()=>{
 const all=new Set<number>();
 for(const {model} of PLACEMENTS)for(const landmark of model.landmarks??[]){
  const local=new Mesh();for(const p of landmark.parts)p.draw(local);
  const materials=new Set<number>();for(let i=8;i<local.data.length;i+=STRIDE)materials.add(local.data[i]);
  expect([...materials].filter(m=>m>=9).length).toBeGreaterThanOrEqual(2);
  for(const m of materials)all.add(m);
 }
 for(const m of Object.values(MAT))expect(all.has(m)).toBe(true);
 const world=assembleWorld();expect(world.triangles).toBeLessThan(70000);expect(world.vertices.byteLength).toBe(world.triangles*3*STRIDE*4);
});
