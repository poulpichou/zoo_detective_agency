import {atlasCities} from './atlas';
import {isLocalConnection} from './neighbors';
import type {CityId} from './model';
export type AtlasPoint={x:number;y:number};
// Visual guide network only. Coordinates use the same padded panorama transform as atlasCities.
// Waypoints represent broad terrain corridors, not case-engine stops or transport costs.
const point=(x:number,y:number):AtlasPoint=>({x:(100+x*16.72)/1872,y:(56+y*9.41)/1053});
const hubs:Record<string,AtlasPoint>=Object.fromEntries(Object.entries({
 iron:[19,25],northwest:[28,23],pass:[41,24],northeast:[58,23],deadlands:[76,27],
 centralWest:[25,40],centralNorth:[43,34],centralSouth:[47,49],savanna:[62,40],dunes:[82,39],
 bear:[65,53],jungle:[81,54],eastCoast:[78,69],westPort:[18,52],westSea:[22,65],middleSea:[44,73],eastSea:[65,76]
}).map(([id,[x,y]])=>['@'+id,point(x,y)]));
const nodes:Record<string,AtlasPoint>={...hubs,...Object.fromEntries(atlasCities.map(c=>[c.id,{x:c.x/100,y:c.y/100}]))};
const links:[string,string][]=[
 ['@iron','@northwest'],['@northwest','@pass'],['@pass','@northeast'],['@northeast','@deadlands'],['@iron','@centralWest'],['@northwest','@centralWest'],['@pass','@centralNorth'],['@northeast','@savanna'],['@deadlands','@dunes'],
 ['@centralWest','@centralNorth'],['@centralWest','@centralSouth'],['@centralNorth','@centralSouth'],['@centralNorth','@savanna'],['@centralSouth','@bear'],['@savanna','@bear'],['@savanna','@dunes'],['@dunes','@jungle'],['@bear','@jungle'],
 ['@centralWest','@westPort'],['@westPort','@westSea'],['@westSea','@middleSea'],['@middleSea','@eastSea'],['@eastSea','@eastCoast'],['@eastCoast','@jungle'],['@eastCoast','@bear'],
 ...([
  ['@iron','penguin-port','iron-gate','iron-mine','toyforge','kangaroo-springs'],
  ['@northwest','iceberg-bay','marmot-hill'],['@pass','snowflake','snowpeak'],['@northeast','pine-valley'],
  ['@deadlands','pumpkin-hollow'],['@dunes','oasis-town','dino-valley'],
  ['@centralWest','zootown','main-street','squirrel-park','lions-rock'],['@centralNorth','sneaker-city','music-town','freiroom'],['@centralSouth','honey-hollow','woodwork'],
  ['@bear','stoneworks','bearstone-gate','acropolis','pilgrim-village'],['@jungle','tropico','banana-falls','canopy-city','panda-village'],
  ['@westSea','turtle-bay','secret-dock','spy-turtle-lab'],['@middleSea','pirate-village','pirate-ship']
 ] as string[][]).flatMap(([hub,...ids])=>ids.map(id=>[hub,id] as [string,string])),
 // Nearby destinations can use a short direct visual link.
 ['zootown','main-street'],['main-street','squirrel-park'],['iron-gate','iron-mine'],['iron-mine','toyforge'],
 ['stoneworks','bearstone-gate'],['bearstone-gate','acropolis'],['bearstone-gate','pilgrim-village'],
 ['pirate-village','pirate-ship'],['turtle-bay','secret-dock'],['secret-dock','spy-turtle-lab'],['tropico','banana-falls'],['banana-falls','panda-village']
];
const weight=(a:AtlasPoint,b:AtlasPoint)=>Math.hypot((a.x-b.x)*1872,(a.y-b.y)*1053);
export function atlasRoute(from:CityId|null,to:CityId|null):AtlasPoint[]{
 if(!from||!to||from===to||!atlasCities.some(c=>c.id===from)||!atlasCities.some(c=>c.id===to))return [];
 // Resolve one direction canonically to keep visual paths reversible in either direction.
 if(from>to)return atlasRoute(to,from).reverse();
 if(isLocalConnection(from,to,true))return [nodes[from],nodes[to]];
 const dist=new Map<string,number>([[from,0]]),prev=new Map<string,string>(),pending=new Set(Object.keys(nodes));
 while(pending.size){
  const id=[...pending].sort((a,b)=>(dist.get(a)??Infinity)-(dist.get(b)??Infinity)||a.localeCompare(b))[0];
  const d=dist.get(id);if(d===undefined)break;pending.delete(id);if(id===to)break;
  for(const [a,b] of links){
   const n=a===id?b:b===id?a:null;if(!n||!pending.has(n))continue;
   const next=d+weight(nodes[id],nodes[n]);if(next<(dist.get(n)??Infinity)){dist.set(n,next);prev.set(n,id)}
  }
 }
 if(!dist.has(to))return [];
 const path=[to];while(path[0]!==from){const p=prev.get(path[0]);if(!p)return [];path.unshift(p)}
 return path.map(id=>nodes[id]);
}
