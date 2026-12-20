import {expect,test} from 'vitest';
import {makeTerrain} from './terrain';
import {assembleWorld,worldStops} from './model';
import {overviewLOD} from './renderer';
import {overviewTree} from './decor';
import {tree} from './regions/kit';
import {Mesh,STRIDE} from './mesh';
import {shore} from './geography';
test('adaptive land reduces flat interior geometry while preserving the detailed coast',()=>{
 const full=makeTerrain(false),adaptive=makeTerrain();
 expect(adaptive.triangles).toBeLessThan(full.triangles*.85);
 // Coastal triangles are identical (order independent), including water and islands.
 const coastal=(m:Mesh)=>{const keys:string[]=[];for(let i=0;i<m.data.length;i+=STRIDE*3){const t=m.data.slice(i,i+STRIDE*3);if(t[8]!==4)continue;const x=(t[0]+t[9]+t[18])/3,z=(t[2]+t[11]+t[20])/3;if(shore(x,z)>-1.5)keys.push(t.slice(0,3).concat(t.slice(9,12),t.slice(18,21)).join(','))}return keys.sort()};
 expect(coastal(adaptive)).toEqual(coastal(full));
});
test('overview vegetation keeps species and position but has fewer triangles',()=>{
 for(const kind of ['pine','palm','round'] as const){const a=new Mesh(),b=new Mesh();tree(a,3,0,5,1.2,kind);overviewTree(b,3,0,5,1.2,kind);expect(b.triangles).toBeLessThan(a.triangles)}
 const w=assembleWorld(true);expect(w.overviewVertices!.length%27).toBe(0);expect(w.sharedTriangles+w.overviewVertices!.length/27).toBeLessThan(w.triangles*.94);
 expect(w.sharedTriangles).toEqual(w.triangles-w.groups.find(g=>g.id==='scenery')!.triangles);
 expect(w.overviewVertices!.every(Number.isFinite)).toBe(true);
});
test('overview selection uses zoom hysteresis and SD retains overview longer',()=>{
 expect(overviewLOD(1,false,false)).toBe(true);expect(overviewLOD(1.8,false,true)).toBe(true);expect(overviewLOD(1.8,false,false)).toBe(false);
 expect(overviewLOD(2,false,true)).toBe(false);expect(overviewLOD(2.5,true,true)).toBe(true);expect(overviewLOD(3,true,true)).toBe(false);
});
