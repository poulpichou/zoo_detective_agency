import {expect,test} from 'vitest';
import {channelAt,ground,rawGround,shore,RIVERS,riverSamples,urbanCover,bearstoneTerrace,coastalCliff} from './geography';
import {worldStops,heightAt,worldRoute} from './model';
import {treeGroundClear} from './decor';
import {bakeSurface,SURFACE_BOUNDS} from './terrainSurface';
test('shared northern highlands, raised Bearstone and coastal underwater anchors',()=>{
 expect(rawGround(-18,-19)).toBeGreaterThan(2.5);
 expect(rawGround(-34,-29)).toBeGreaterThan(2.0);
 expect(rawGround(-5,-17)).toBeGreaterThan(2.0);
 expect(rawGround(34,17)).toBeGreaterThan(2.5);
 expect(rawGround(18,17)).toBeLessThan(2);
 for(const id of ['secret-dock','spy-turtle-lab']){const [x,,z]=worldStops[id];expect(shore(x,z)).toBeGreaterThan(0)}
 expect(worldStops['spy-turtle-lab'][1]).toBeLessThan(0);
 const [x,,z]=worldStops['penguin-port'];expect(Math.abs(shore(x,z))).toBeLessThan(2);
 expect(worldStops['lions-rock'][1]).toBeGreaterThan(1);
 expect(worldStops['panda-village'][0]).toBeGreaterThan(worldStops['banana-falls'][0]+3);
 expect(shore(worldStops['pirate-ship'][0],worldStops['pirate-ship'][2])).toBeGreaterThan(0);
 expect(rawGround(15,-19)).toBeGreaterThan(1);
 for(const [x,z] of [[-30,-10],[-5,-10],[20,15],[22,8]]){
  for(let i=0;i<6;i++){const xx=x+i*.5;expect(Math.abs(rawGround(xx,z+.5)-rawGround(xx,z))).toBeLessThan(.45)}
 }
 for(const [id,[x,,z]] of Object.entries(worldStops))if(!['pirate-ship','secret-dock','spy-turtle-lab'].includes(id))expect(shore(x,z),id).toBeLessThan(0);
});
test('rivers carve channels and descend continuously along their paths',()=>{
 for(const r of RIVERS){const samples=riverSamples(r);expect(samples.length).toBeGreaterThan(20);
  const [x,y,z]=samples[8].p;expect(channelAt(x,z)).not.toBeNull();expect(ground(x,z)).toBeLessThan(y);
  expect(samples.every(s=>s.p.every(Number.isFinite))).toBe(true);
 }
 expect(riverSamples(RIVERS[2])[0].p[1]).toBeGreaterThan(1.5);
 expect(riverSamples(RIVERS[2]).at(-1)!.p[1]).toBeLessThan(.2);
 const deep=riverSamples(RIVERS[2]);expect(deep.every((s,i)=>i===0||s.p[1]<=deep[i-1].p[1]+.10)).toBe(true);
 expect(deep.some((s,i)=>i>0&&deep[i-1].p[1]-s.p[1]>.30)).toBe(true);
});
test('baked atlas preserves contrasting biome swatches and sea distance',()=>{
 const n=32,source=new Uint8Array(n*n*4),size=128;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=(x>=n/2?1:0)+(y>=n/2?2:0),k=(y*n+x)*4;source.set([[40,200,40,255],[240,240,250,255],[240,170,30,255],[20,100,20,255]][c],k)}
 const pixels=bakeSurface(source,n,size),b=SURFACE_BOUNDS;
 const at=(x:number,z:number)=>{const i=(Math.floor((z-b.top)/b.depth*size)*size+Math.floor((x-b.left)/b.width*size))*4;return pixels.slice(i,i+4)};
 expect(pixels.length).toBe(size*size*4);
 expect(at(-34,-29)[2]).toBeGreaterThan(200);
 expect(at(34,-9)[0]).toBeGreaterThan(200);
 expect(at(42,21)[1]).toBeGreaterThan(at(42,21)[0]);
 expect(at(64,42)[3]).toBe(255);expect(at(-34,-29)[3]).toBe(0);
});

test('refined atlas places neighboring city pairs and the Acropolis plateau coherently',()=>{
 const distance=(a:string,b:string)=>Math.hypot(worldStops[a][0]-worldStops[b][0],worldStops[a][2]-worldStops[b][2]);
 expect(distance('snowflake','snowpeak')).toBeLessThan(distance('iceberg-bay','snowpeak'));
 expect(worldStops['snowflake'][2]).toBeLessThan(-25);
 expect(worldStops['marmot-hill'][1]).toBeLessThan(worldStops['pine-valley'][1]);
 expect(worldStops['marmot-hill'][2]).toBeGreaterThan(worldStops['pine-valley'][2]);
 expect(worldStops['acropolis'][1]).toBeGreaterThan(worldStops['bearstone-gate'][1]+.5);
 expect(worldStops['acropolis'][0]).toBeCloseTo(worldStops['bearstone-gate'][0]);
 expect(shore(-32.65,2.8)).toBeGreaterThan(0);
 expect(distance('zootown','main-street')).toBeLessThan(7);
});
test('northern bay is connected to open sea and local towns no longer overlap',()=>{
 const f=worldStops.snowflake,p=worldStops['pine-valley'],m=worldStops['marmot-hill'],b=worldStops['iceberg-bay'];
 expect(p[0]-f[0]).toBeGreaterThan(6);
 expect(m[2]-f[2]).toBeGreaterThan(5);expect(Math.abs(m[0]-f[0])).toBeLessThan(2);expect(m[1]).toBeLessThan(f[1]);
 expect(b[2]).toBeLessThan(p[2]-4);
 for(let z=-32;z>=-46;z-=.5)expect(shore(-17,z)).toBeGreaterThan(0);
 expect(shore(b[0]+1.35*1.12,b[2]-.8*1.12)).toBeGreaterThan(0);
});
test('capital preserves a northern green park and a walkable estuary crossing; Acropolis alone is on the terrace',()=>{
 const d=worldStops.zootown,m=worldStops['main-street'],p=worldStops['squirrel-park'];
 expect(p[0]).toBeGreaterThan(d[0]);expect(p[0]).toBeLessThan(m[0]);
 expect(p[2]).toBeLessThan(Math.min(d[2],m[2])-4);
 expect(urbanCover(p[0],p[2])).toBe(0);expect(urbanCover(d[0],d[2])).toBeGreaterThan(.4);
 expect(shore(-32.65,2.8)).toBeGreaterThan(0);
 expect(shore(-34.9,2.8)).toBeLessThan(0);expect(shore(-30.5,2.8)).toBeLessThan(0);
 expect(heightAt(-32.65,2.8)).toBeGreaterThan(1);
 expect(worldRoute('zootown','main-street').some(([x,y,z])=>Math.abs(x+32.65)<.4&&Math.abs(z-2.8)<.43&&y>1)).toBe(true);
 const s=worldStops.stoneworks,a=worldStops.acropolis;
 expect(s[1]+1).toBeLessThan(a[1]);expect(bearstoneTerrace(s[0],s[2])).toBeLessThan(.2);
});

test('southern coast, waterfall, and restricted Acropolis summit follow the new geography',()=>{
 const a=worldStops.acropolis;
 expect(bearstoneTerrace(a[0],a[2])).toBeGreaterThan(.95);
 for(const id of ['stoneworks','pilgrim-village','bearstone-gate']){
  const p=worldStops[id];expect(bearstoneTerrace(p[0],p[2])).toBeLessThan(.15);
  expect(p[1]+.9).toBeLessThan(a[1]);
 }
 for(const id of ['tropico','panda-village','canopy-city','banana-falls']){
  const p=worldStops[id];expect(p[0]).toBeGreaterThan(a[0]+6);expect(shore(p[0],p[2])).toBeLessThan(-1);
 }
 expect(shore(-5,17)).toBeGreaterThan(0);expect(shore(0,22)).toBeGreaterThan(2);
 const samples=riverSamples(RIVERS[2]),fall=samples.find((s,i)=>i>0&&samples[i-1].p[1]-s.p[1]>.3)!;
 expect(fall).toBeDefined();expect(shore(fall.p[0],fall.p[2])).toBeLessThan(-3);
 const b=worldStops['banana-falls'];expect(Math.hypot(b[0]-fall.p[0],b[2]-fall.p[2])).toBeLessThan(4.0);
 expect(rawGround(37.5,34)).toBeLessThan(1.15);
 for(const river of RIVERS)for(const {p} of riverSamples(river))expect(treeGroundClear(p[0],p[2])).toBe(false);
 expect(treeGroundClear(a[0],a[2])).toBe(false);
 expect(coastalCliff(38,33)).toBeGreaterThan(0);
});
