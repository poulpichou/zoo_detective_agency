// Editable world assembly: base terrain and independent region transforms, separate from gameplay catalogue.
import {frost,iron} from './regions/north';
import {capital,valley} from './regions/central';
import {jungle,bearstone} from './regions/south';
import {desert,wastelands,circus} from './regions/east';
import {pirates,turtle} from './regions/pirates';
import type {RegionModel} from './regions/types';
export type Placement={model:RegionModel;x:number;z:number;yaw:number;scale:number;altitude?:number};
export const WORLD_WIDTH=120,WORLD_DEPTH=80;
export const ISLANDS:readonly (readonly [number,number,number,number])[]=[
 [-36,-13,18,17],[-12,-14,26,17],[14,-12,29,18],[35,-10,22,18],
 [-32,4,20,13],[-14,13,26,15],[4,18,21,14],[32,16,24,17],[44,8,13,13],
 [-36,29,6.6,4.5],[-21,30,3.3,3.4],[-46,26,2.8,2.1],[-44,34,2.1,1.5],[-30,36,2.9,1.7],[-27,29,1.4,1.2],[-51,33,1.3,.8],[-26,37,1.0,.7],[-54,22,1.7,1.1],[51,31,1.7,1.1],[57,24,1.0,.8],[59,13,1.2,1.0],[-48,-28,2.6,1.4],[-36,-33,2.1,1.25],[51,23,3.0,1.8],[56,-17,2.0,1.1]
];
// Ocean inlets carve out the bays without changing local region geometry.
export const INLETS:readonly (readonly [number,number,number,number])[]=[[-49,11,15,7],[-38,10,8,3.4],[-30,8.6,5.3,2.25],[15,37,8,13],[-22,-34,5,7],[58,0,8,6]];
export const PLACEMENTS:readonly Placement[]=[
 {model:frost,x:-34,z:-16,yaw:0,scale:1.12,altitude:2.82},
 {model:iron,x:-5,z:-17,yaw:0,scale:1.15,altitude:2.82},
 {model:valley,x:-4,z:-4,yaw:0,scale:1.00},
 {model:capital,x:-30,z:3,yaw:0,scale:1.35},
 {model:jungle,x:-5,z:17,yaw:0,scale:1.4},
 {model:bearstone,x:34,z:17,yaw:0,scale:1.45,altitude:3.02},
 {model:desert,x:34,z:-9,yaw:0,scale:1.23},
 {model:wastelands,x:20,z:-21,yaw:0,scale:1.3},
 {model:pirates,x:-36,z:28,yaw:0,scale:1.08},
 {model:turtle,x:-17,z:30,yaw:0,scale:1.05,altitude:.42},
 {model:circus,x:35,z:-17,yaw:-8,scale:1.35,altitude:6.8}
];
// Edges are visual navigation only; no change to the existing case engine costs.
export type Edge=readonly [string,string,('land'|'sea')?];
export const EDGES:readonly Edge[]=[
 ['penguin-port','snowflake'],['snowflake','iceberg-bay'],['iceberg-bay','snowpeak'],['iceberg-bay','pine-valley'],['pine-valley','marmot-hill'],
 ['pine-valley','woodwork'],['pine-valley','toyforge'],['toyforge','iron-gate'],['iron-gate','iron-mine'],['iron-mine','music-town'],['iron-gate','music-town'],
 ['woodwork','music-town'],['woodwork','sneaker-city'],['music-town','freiroom'],['freiroom','sneaker-city'],['freiroom','honey-hollow'],['music-town','kangaroo-springs'],['kangaroo-springs','pumpkin-hollow'],['kangaroo-springs','oasis-town'],
 ['sneaker-city','squirrel-park'],['squirrel-park','main-street'],['main-street','zootown'],['zootown','squirrel-park'],
 ['freiroom','tropico'],['honey-hollow','banana-falls'],['panda-village','tropico'],['tropico','banana-falls'],['banana-falls','canopy-city'],['panda-village','canopy-city'],
 ['pumpkin-hollow','lions-rock'],['lions-rock','dino-valley'],['dino-valley','oasis-town'],['oasis-town','stoneworks'],['banana-falls','stoneworks'],
 ['stoneworks','bearstone-gate'],['bearstone-gate','acropolis'],['bearstone-gate','pilgrim-village'],
 ['zootown','pirate-village','sea'],['pirate-village','pirate-ship','sea'],['pirate-ship','turtle-bay','sea'],['turtle-bay','secret-dock'],['secret-dock','spy-turtle-lab'],['turtle-bay','panda-village','sea']
];
