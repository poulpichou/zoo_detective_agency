import {expect,test} from 'vitest';
import {PLACEMENTS} from '../layout';
import {assembleWorld,heightAt} from '../model';
import {assembleLandmark,part,type Landmark} from './types';
import {Mesh,STRIDE,transform} from '../mesh';
test('city landmarks have separate components and bounded geometry',()=>{
 const landmarks=PLACEMENTS.flatMap(p=>(p.model.landmarks??[]).map(l=>({p,l})));
 expect(landmarks.map(({l})=>l.id).sort()).toEqual(['acropolis','banana-falls','bearstone-gate','canopy-city','compass-works','crystal-works','dino-valley','freiroom','honey-hollow','iceberg-bay','iron-gate','kangaroo-springs','lions-rock','main-street','marmot-hill','music-town','oasis-town','panda-village','penguin-port','pilgrim-village','pine-valley','pirate-ship','pirate-village','pumpkin-hollow','quiet-rock','secret-dock','sneaker-city','snowflake','snowpeak','spy-turtle-lab','squirrel-park','stoneworks','tropico','turtle-bay','woodwork','zootown']);
 for(const {p,l} of landmarks){
  const anchor=p.model.nodes.find(n=>n.id===l.id)!;expect(anchor).toBeDefined();
  expect(l.reference).toBe(l.id==='zootown'?'assets/cities/district.webp':l.id==='snowflake'?'assets/cities/snowflake-official.webp':l.id==='honey-hollow'?'doc/design/world-identity.md':['banana-falls','pumpkin-hollow','woodwork','freiroom','sneaker-city','kangaroo-springs'].includes(l.id)?'doc/design/world-map.md':['canopy-city','iceberg-bay','marmot-hill','penguin-port','pine-valley','snowpeak'].includes(l.id)?'doc/design/world.md':['dino-valley','lions-rock','oasis-town'].includes(l.id)?'doc/design/world-consolidation.md':['compass-works','crystal-works','quiet-rock'].includes(l.id)?'doc/design/sand-world-release-v01.md':'assets/cities/'+l.id+'.webp');expect(l.parts.length).toBeGreaterThanOrEqual(1);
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

test('north keeps underground sites hidden, a single academy, and coastal components at water level',()=>{
 const frost=PLACEMENTS.find(p=>p.model.id==='frostlands')!,iron=PLACEMENTS.find(p=>p.model.id==='iron-hollow')!;
 expect(iron.model.landmarks!.map(l=>l.id)).toEqual(['iron-gate']);
 const academy=frost.model.landmarks!.find(l=>l.id==='snowpeak')!;
 expect(academy.parts.map(p=>p.id)).toEqual(['single-mountaintop-academy']);
 const port=frost.model.landmarks!.find(l=>l.id==='penguin-port')!;
 const anchor=frost.model.nodes.find(n=>n.id===port.id)!;
 const result=assembleLandmark(port,{x:frost.x,z:frost.z,y:0,scale:frost.scale,yaw:frost.yaw},anchor.at,()=>5);
 expect(result.components.find(p=>p.id==='wooden-pier')?.floor).toBe(.39);
 expect(result.components.find(p=>p.id==='small-icebreaker')?.floor).toBe(.04);
 const w=assembleWorld();expect(w.triangles).toBeLessThan(70000);
 expect(w.groups.filter(g=>['toyforge','iron-mine'].includes(g.id))).toHaveLength(0);
});
test('elliptic foundations have a level top and a terrain-following tapered bank',()=>{
 const p={...part('rink',0,0,m=>m.box(0,0,0,.5,.1,.5,0xc8dfdf,3),[3,2],0xcdd8df),foundationShape:'ellipse' as const};
 const model:Landmark={id:'rink',reference:'test',parts:[p]};
 const ground=(x:number,z:number)=>.25*x+.10*z;
 const result=assembleLandmark(model,{x:0,y:0,z:0,scale:1,yaw:0},[0,0,0],ground);
 const local=new Mesh();p.draw(local);
 expect(result.mesh.triangles-local.triangles).toBe(72);
 const bank=result.mesh.data.slice(local.data.length);
 const heights=bank.filter((_,i)=>i%STRIDE===1);
 for(let i=0;i<heights.length;i+=9)for(let j=0;j<3;j++)expect(heights[i+j]).toBeCloseTo(result.components[0].floor);
 expect(Math.min(...heights)).toBeLessThan(result.components[0].floor-.5);
});

test('Acropolis has five independent temples and Iron Gate uses a tapered approach',()=>{
 const all=PLACEMENTS.flatMap(p=>p.model.landmarks??[]);
 expect(all.find(l=>l.id==='acropolis')?.parts.map(p=>p.id)).toEqual(['temple-1','temple-2','temple-3','temple-4','temple-5']);
 expect(all.find(l=>l.id==='iron-gate')?.parts[0].foundationShape).toBe('tapered');
});
test('pirate/turtle landmarks keep the secret rooms beneath water and the ship at sea level',()=>{
 const all=PLACEMENTS.flatMap(p=>p.model.landmarks??[]);
 expect(all.find(l=>l.id==='pirate-village')?.parts.map(p=>p.id)).toContain('open-shipyard');
 expect(all.find(l=>l.id==='turtle-bay')?.parts.map(p=>p.id)).toContain('hidden-coastal-cave');
 for(const id of ['secret-dock','spy-turtle-lab'])for(const p of all.find(l=>l.id===id)!.parts.filter(p=>p.id!=='periscope')){
  const local=new Mesh();p.draw(local);
  const placement=PLACEMENTS.find(q=>q.model.landmarks?.some(l=>l.id===id))!;
  expect(Math.max(...local.data.filter((_,i)=>i%STRIDE===1))*placement.scale+p.fixedFloor!).toBeLessThan(0);
 }
 expect(all.find(l=>l.id==='pirate-ship')?.parts[0].fixedFloor).toBe(.015);
});
test('tropical and Bearstone settlements retain independent approved-reference components',()=>{
 const all=PLACEMENTS.flatMap(p=>p.model.landmarks??[]),ids=(id:string)=>all.find(l=>l.id===id)!.parts.map(p=>p.id);
 expect(ids('tropico')).toEqual(['fruit-market','mango-juice-factory','canopy-treehouses','monkey-inventors-workshop','banana-warehouse']);
 expect(ids('stoneworks')).toEqual(['unfinished-guardian','great-crane','sculptors-workshop','architects-pavilion']);
 expect(ids('pilgrim-village')).toEqual(['hall-of-five-teachings','sacred-kitchen','terraced-dwellings','circle-of-five','amulet-stall']);
 const canopy=all.find(l=>l.id==='canopy-city')!,floating=new Mesh();
 canopy.parts.find(p=>p.id==='floating-market-and-library')!.draw(floating);
 expect(Math.min(...floating.data.filter((_,i)=>i%STRIDE===1))).toBeGreaterThan(0.9);
 expect(all.find(l=>l.id==='banana-falls')?.reference).toBe('doc/design/world-map.md');
});

test('Bearstone reliefs stay below the temple roofs and contain no separate gate structures',()=>{
 const p=PLACEMENTS.find(q=>q.model.id==='bearstone')!,models=p.model.landmarks!,gate=models.find(l=>l.id==='bearstone-gate')!,temples=models.find(l=>l.id==='acropolis')!;
 const t={x:p.x,y:0,z:p.z,yaw:p.yaw,scale:p.scale};
 const build=(l:Landmark)=>assembleLandmark(l,t,p.model.nodes.find(n=>n.id===l.id)!.at,heightAt);
 expect(gate.parts.map(x=>x.id)).toEqual(['carved-cliff']);
 const maxY=(l:Landmark)=>Math.max(...build(l).mesh.data.filter((_,i)=>i%STRIDE===1));
 expect(maxY(gate)).toBeLessThan(maxY(temples));
});

test('Valley provisional landmarks have three movable parts each and conservative detail',()=>{
 const valley=PLACEMENTS.find(p=>p.model.id==='valley')!,models=valley.model.landmarks!,ids=['woodwork','freiroom','sneaker-city','honey-hollow','kangaroo-springs'];
 const expected=[['sawmill','llama-carving-workshop','crate-yard'],['great-food-court','open-food-stalls','strawberry-farm'],['high-top-museum','cobblers-and-sneaker-market','comfort-contest'],['confectionery-factory','sweet-shop','confectionery-garden'],['engineering-laboratory','clockwork-test-yard','hot-springs']];
 for(const [i,id] of ids.entries()){
  const model=models.find(l=>l.id===id)!;
  expect(model.parts.map(p=>p.id)).toEqual(expected[i]);
  const a=assembleLandmark(model,{x:valley.x,y:0,z:valley.z,yaw:valley.yaw,scale:valley.scale},valley.model.nodes.find(n=>n.id===id)!.at,heightAt);
  expect(a.mesh.triangles).toBeLessThan(650);
  expect(a.components.every(c=>c.floor>=0)).toBe(true);
 }
});

test('all visible atlas destinations have modular landmarks, except intentionally hidden mine/forge and shared flying fleet',()=>{
 const hidden=['toyforge','iron-mine','piou-circus','grand-chapiteau','little-wings'];
 for(const p of PLACEMENTS)for(const n of p.model.nodes)expect(!!p.model.landmarks?.some(l=>l.id===n.id)).toBe(!hidden.includes(n.id));
});
test('whole-city yaw rotates component offsets and meshes together',()=>{
 const l:Landmark={id:'test',reference:'test',yaw:-90,parts:[part('box',1,2,m=>m.box(0,0,0,1,2,1,0xaabbcc,9))]};
 const t={x:8,y:0,z:12,yaw:15,scale:2},anchor=[3,0,-1] as const;
 const {mesh,components}=assembleLandmark(l,t,anchor,()=>0);
 const origin=transform(transform([1,0,2],{x:3,y:0,z:-1,yaw:-90,scale:1}),t),local=new Mesh();l.parts[0].draw(local);
 for(let i=0;i<local.data.length;i+=STRIDE){
  const target=transform([local.data[i],local.data[i+1],local.data[i+2]],{...t,x:origin[0],y:components[0].floor,z:origin[2],yaw:-75});
  expect(mesh.data.slice(i,i+3)).toEqual([...target]);
 }
});

test('miniature masonry repeat scales UVs only, with unchanged geometry and other materials',()=>{
 const l:Landmark={id:'test',reference:'test',parts:[part('box',0,0,m=>{m.box(0,0,0,1,1,1,0xaabbcc,9);m.box(0,1,0,1,1,1,0xaabbcc,10)})]};
 const t={x:0,y:0,z:0,yaw:0,scale:1},a=assembleLandmark(l,t,[0,0,0],()=>0).mesh.data,b=assembleLandmark({...l,stoneRepeat:2.5},t,[0,0,0],()=>0).mesh.data;
 expect(a.length).toBe(b.length);
 for(let i=0;i<a.length;i+=STRIDE){expect(b.slice(i,i+6)).toEqual(a.slice(i,i+6));expect(b[i+8]).toBe(a[i+8]);for(const j of [6,7])expect(b[i+j]).toBeCloseTo(a[i+j]*(a[i+8]===9?2.5:1))}
 const models=PLACEMENTS.flatMap(p=>p.model.landmarks??[]);
 for(const id of ['main-street','zootown','snowpeak'])expect(models.find(l=>l.id===id)!.stoneRepeat).toBeGreaterThanOrEqual(2);
 expect(models.find(l=>l.id==='zootown')!.yaw).toBe(45);
 expect(models.find(l=>l.id==='music-town')!.parts.find(p=>p.id==='stadium')!.yaw).toBe(30);
});
