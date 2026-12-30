// Editable world assembly: base terrain and independent region transforms, separate from gameplay catalogue.
import {frost,iron} from './regions/north';
import {capital,valley} from './regions/central';
import {jungle,bearstone} from './regions/south';
import {desert,wastelands,circus} from './regions/east';
import {pirates,turtle} from './regions/pirates';
import type {RegionModel} from './regions/types';
export type Placement={model:RegionModel;x:number;z:number;yaw:number;scale:number;altitude?:number;followTerrain?:boolean};
export const WORLD_WIDTH=120,WORLD_DEPTH=94;
export const ISLANDS:readonly (readonly [number,number,number,number])[]=[
 [-34,-28,19,18],[-34,-15,16,14],[-12,-15,25,18],[12,-13,27,16],[33,-9,23,19],
 [-32,3,21,13],[-14,13,24,15],[5,17,21,15],[4,0,8,7],[31,17,22,17],[46,9,12,15],[38,25,13,12],
 [-36,29,6.6,4.5],[-21,30,3.3,3.4],[-46,26,2.8,2.1],[-44,34,2.1,1.5],[-30,36,2.9,1.7],[-27,29,1.4,1.2],[-51,33,1.3,.8],[-26,37,1.0,.7],[-54,22,1.7,1.1],[51,31,1.7,1.1],[57,24,1.0,.8],[59,13,1.2,1.0],[-48,-43,2.6,1.4],[-36,-49,2.1,1.25],[51,23,3.0,1.8],[56,-17,2.0,1.1]
];
// Ocean inlets carve out the bays without changing local region geometry.
export const INLETS:readonly (readonly [number,number,number,number])[]=[[-49,11,15,7],[-38,10,8,3.4],[-30,8.6,5.3,2.25],[-32.65,6.8,1.44,5.6],[15,37,8,13],[-16.8,-37.0,5.0,9.0],[58,-1,8,9],[14,-35,9,6],[-1,36,7,7],[58,26,6,8],[-1.0,34,11,19]];
export const PLACEMENTS:readonly Placement[]=[
 {model:frost,x:-34,z:-29,yaw:0,scale:1.12,followTerrain:true},
 {model:iron,x:-5,z:-17,yaw:0,scale:1.15,followTerrain:true},
 {model:valley,x:-4,z:-4,yaw:0,scale:1.00,followTerrain:true},
 {model:capital,x:-30,z:3,yaw:0,scale:1.35},
 {model:jungle,x:43,z:23,yaw:0,scale:1.2,followTerrain:true},
 {model:bearstone,x:34,z:17,yaw:0,scale:1.45,followTerrain:true},
 {model:desert,x:34,z:-9,yaw:0,scale:1.23,followTerrain:true},
 {model:wastelands,x:15,z:-19,yaw:0,scale:1.3,followTerrain:true},
 {model:pirates,x:-36,z:28,yaw:0,scale:1.08},
 {model:turtle,x:-17,z:30,yaw:0,scale:1.05,altitude:.42},
 {model:circus,x:35,z:-17,yaw:-8,scale:1.35,altitude:6.8}
];
// Edges are visual navigation only; no change to the existing case engine costs.
export type Edge=readonly [string,string,('land'|'sea'|'air')?];
export const EDGES:readonly Edge[]=[
 ['penguin-port','snowflake'],['snowflake','iceberg-bay'],['snowflake','snowpeak'],['snowflake','pine-valley'],['pine-valley','marmot-hill'],
 ['pine-valley','woodwork'],['pine-valley','iron-gate'],['toyforge','iron-gate'],['iron-gate','iron-mine'],['iron-gate','music-town'],
 ['woodwork','music-town'],['woodwork','sneaker-city'],['music-town','freiroom'],['freiroom','sneaker-city'],['freiroom','honey-hollow'],['music-town','kangaroo-springs'],['kangaroo-springs','pumpkin-hollow'],['kangaroo-springs','oasis-town'],
 ['sneaker-city','squirrel-park'],['squirrel-park','main-street'],['main-street','zootown'],
 ['freiroom','stoneworks'],['honey-hollow','stoneworks'],['panda-village','tropico'],['tropico','banana-falls'],['banana-falls','canopy-city'],['panda-village','canopy-city'],
 ['pumpkin-hollow','lions-rock'],['lions-rock','dino-valley'],['dino-valley','oasis-town'],['oasis-town','stoneworks'],['oasis-town','compass-works'],['oasis-town','crystal-works'],['compass-works','crystal-works'],['lions-rock','quiet-rock'],['oasis-town','piou-circus','air'],['piou-circus','grand-chapiteau','air'],['piou-circus','little-wings','air'],['tropico','pilgrim-village'],['banana-falls','bearstone-gate'],
 ['stoneworks','bearstone-gate'],['bearstone-gate','acropolis'],['bearstone-gate','pilgrim-village'],
 ['zootown','pirate-village','sea'],['pirate-village','pirate-ship','sea'],['pirate-ship','turtle-bay','sea'],['turtle-bay','secret-dock'],['secret-dock','spy-turtle-lab'],['turtle-bay','panda-village','sea']
];
