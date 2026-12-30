import {atlasArtwork,atlasPositions} from './atlasLayout';
// Stable catalogue identities; artwork positions are isolated in atlasLayout.ts.
export const atlasCities=[
 ['snowflake','Snowflake','Frostlands'],['penguin-port','Penguin Port','Frostlands'],['iceberg-bay','Inkberg Bay','Frostlands'],
 ['snowpeak','Snowpeak','Silver Peaks'],['pine-valley','Pine Valley','Silver Peaks'],['marmot-hill','Marmot Hill','Silver Peaks'],
 ['iron-gate','Iron Gate','Iron Hollow'],['iron-mine','Iron Mine','Iron Hollow'],['toyforge','Toyforge','Iron Hollow'],['kangaroo-springs','Kangaroo Springs','Iron Hollow'],
 ['pumpkin-hollow','Pumpkin Hollow','The Deadlands'],
 ['oasis-town','Belle Dune','Golden Dunes'],['dino-valley','Museum','Golden Dunes'],
 ['crystal-works','Crystal Works','Golden Dunes'],['compass-works','Compass Works','Golden Dunes'],['quiet-rock','Quiet Rock','Golden Dunes'],
 ['piou-circus','Piou Circus','Golden Dunes'],['grand-chapiteau','Grand Chapiteau','Golden Dunes'],['little-wings','Little Wings','Golden Dunes'],
 ['lions-rock',"Desert's Bird",'Golden Dunes'],
 ['tropico','Tropico','Mango Jungle'],['banana-falls','Banana Falls','Mango Jungle'],['canopy-city','Canopy City','Mango Jungle'],['panda-village','Panda Village','Mango Jungle'],
 ['freiroom','freiroom','The Valley'],['sneaker-city','Sneaker City','The Valley'],['music-town','Music Town','The Valley'],['honey-hollow','Honey Hollow','The Valley'],['woodwork','Woodwork','The Valley'],
 ['zootown','District','Grand Central'],['main-street','Main Street','Grand Central'],['squirrel-park','Squirrel Park','Grand Central'],
 ['stoneworks','Stoneworks','Bearstone'],['bearstone-gate','Bearstone Gate','Bearstone'],['acropolis','Acropolis','Bearstone'],['pilgrim-village','Pilgrim Village','Bearstone'],
 ['pirate-village','Pirate Village','Coconut Islands'],['pirate-ship','Pirate Ship','Coconut Islands'],['turtle-bay','Turtle Bay','Coconut Islands'],['secret-dock','Secret Dock','Coconut Islands'],['spy-turtle-lab','Spy Turtle Lab','Coconut Islands']
].map(([id,name,region])=>({id,name,region,x:atlasPositions[id][0],y:atlasPositions[id][1]}));
export const atlasImage=atlasArtwork.image;
// Planning graph only, not yet used by the case engine. All journeys are direct or transfer routes.
export const regionLinks=[
 ['Frostlands','Silver Peaks'],['Frostlands','Iron Hollow'],['Silver Peaks','Iron Hollow'],['Silver Peaks','The Valley'],['Silver Peaks','The Deadlands'],['Iron Hollow','The Valley'],['The Valley','Grand Central'],['The Valley','Golden Dunes'],['The Valley','Mango Jungle'],['Grand Central','Coconut Islands'],['Golden Dunes','Mango Jungle'],['Golden Dunes','The Deadlands'],['Mango Jungle','Coconut Islands'],['Bearstone','Mango Jungle'],['Bearstone','The Valley']
] as const;
export function plannedTravelCost(from:string,to:string):number|null {
 const a=atlasCities.find(c=>c.id===from),b=atlasCities.find(c=>c.id===to);
 if(!a||!b)return null;
 if(a.id===b.id)return 0;
 if(a.region===b.region)return 1;
 const seen=new Set([a.region]),queue:[string,number][]=[[a.region,0]];
 while(queue.length){const [region,d]=queue.shift()!;for(const [x,y] of regionLinks){const next=x===region?y:y===region?x:null;if(!next||seen.has(next))continue;if(next===b.region)return Math.min(3,d+1);seen.add(next);queue.push([next,d+1]);}}
 return null;
}
