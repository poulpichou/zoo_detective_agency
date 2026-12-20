import {atlasCities} from './atlas';
import {isLocalConnection} from './neighbors';
import type {CityId} from './model';
export type AtlasPoint={x:number;y:number};
// Artwork-specific road geometry is isolated from the case engine.
import {atlasArtwork,atlasRoads,atlasWaypoints} from './atlasLayout';
const nodes:Record<string,AtlasPoint>={...Object.fromEntries(Object.entries(atlasWaypoints).map(([id,[x,y]])=>[id,{x:x/100,y:y/100}])),...Object.fromEntries(atlasCities.map(c=>[c.id,{x:c.x/100,y:c.y/100}]))};
const links=atlasRoads;
const weight=(a:AtlasPoint,b:AtlasPoint)=>Math.hypot((a.x-b.x)*atlasArtwork.width,(a.y-b.y)*atlasArtwork.height);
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
