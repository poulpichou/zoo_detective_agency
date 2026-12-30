import type {CityId,Point} from './model';
export type Direction='left'|'right'|'up'|'down';
type Endpoint={city:CityId;point:Point;direction:Direction};
type Link={a:Endpoint;b:Endpoint;explorationOnly?:boolean};
export type CityExit={destination:CityId;point:Point;direction:Direction};
const endpoint=(city:CityId,x:number,y:number,direction:Direction):Endpoint=>({city,point:{x,y},direction});
const link=(a:Endpoint,b:Endpoint,explorationOnly=false):Link=>({a,b,explorationOnly});
// Intentional city-level adjacency. Each endpoint is individually positioned on its approved overview.
// Secret destinations are reached through adjacent city overviews, never atlas pins.
export const isSecretCity=(id:CityId)=>id==='secret-dock'||id==='spy-turtle-lab';
export const neighborLinks:readonly Link[]=[
 link(endpoint('zootown',14,84,'left'),endpoint('main-street',14,54,'left')),
 link(endpoint('zootown',87,37,'right'),endpoint('squirrel-park',13,55,'left')),
 link(endpoint('main-street',87,51,'right'),endpoint('squirrel-park',45,86,'down')),
 link(endpoint('iron-gate',52,78,'up'),endpoint('iron-mine',12,55,'left')),
 link(endpoint('iron-mine',87,79,'right'),endpoint('toyforge',14,65,'left')),
 link(endpoint('bearstone-gate',65,45,'up'),endpoint('acropolis',34,86,'down')),
 link(endpoint('bearstone-gate',14,48,'left'),endpoint('stoneworks',86,33,'right')),
 link(endpoint('bearstone-gate',87,82,'right'),endpoint('pilgrim-village',14,50,'left')),
 link(endpoint('pirate-village',82,18,'right'),endpoint('pirate-ship',14,66,'left')),
 link(endpoint('turtle-bay',86,66,'right'),endpoint('secret-dock',13,43,'up')),
 link(endpoint('secret-dock',72,37,'right'),endpoint('spy-turtle-lab',14,55,'left')),
 link(endpoint('oasis-town',89,66,'right'),endpoint('dino-valley',50,88,'down')),
 link(endpoint('oasis-town',39,49,'up'),endpoint('compass-works',12,31,'left')),
 link(endpoint('oasis-town',53,49,'up'),endpoint('crystal-works',12,25,'left')),
 link(endpoint('compass-works',62,22,'up'),endpoint('crystal-works',12,35,'left')),
 link(endpoint('oasis-town',88,27,'up'),endpoint('piou-circus',30,72,'down')),
 link(endpoint('piou-circus',39,59,'down'),endpoint('grand-chapiteau',50,88,'down')),
 link(endpoint('piou-circus',88,25,'right'),endpoint('little-wings',13,36,'left'))
];
export function cityExits(city:CityId|null,exploring:boolean):CityExit[]{
 if(!city)return [];
 return neighborLinks.flatMap(l=>{
  if(l.explorationOnly&&!exploring)return [];
  const a=l.a.city===city?l.a:l.b.city===city?l.b:null;
  return a?[{destination:a===l.a?l.b.city:l.a.city,point:a.point,direction:a.direction}]:[];
 });
}
export function isLocalConnection(from:CityId|null,to:CityId,exploring=false):boolean{return cityExits(from,exploring).some(e=>e.destination===to)}
// Only explicitly linked pairs are free; sharing a region does not imply adjacency.
export function travelCostFor(from:CityId|null,to:CityId,base:number,exploring=false):number{return exploring||from===to||isLocalConnection(from,to,exploring)?0:base}
