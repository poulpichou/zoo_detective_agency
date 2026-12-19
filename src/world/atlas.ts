// Coordinates in percent of the original approved panorama; padding transform below.
export const atlasCities=[
 ['snowflake','Snowflake','Frostlands',39,17],['penguin-port','Penguin Port','Frostlands',9,13],['iceberg-bay','Inkberg Bay','Frostlands',28,12],
 ['snowpeak','Snowpeak','Silver Peaks',47,8],['pine-valley','Pine Valley','Silver Peaks',56,14],['marmot-hill','Marmot Hill','Silver Peaks',32,22],
 ['iron-gate','Iron Gate','Iron Hollow',9,24],['iron-mine','Iron Mine','Iron Hollow',13,17],['toyforge','Toyforge','Iron Hollow',19,10],['kangaroo-springs','Kangaroo Springs','Iron Hollow',23,20],
 ['pumpkin-hollow','Pumpkin Hollow','The Deadlands',87,13],
 ['oasis-town','Oasis Town','Golden Dunes',90,33],['dino-valley','Dino Valley','Golden Dunes',78,29],
 ['lions-rock',"Lion's Rock",'The Valley',28,31],
 ['tropico','Tropico','Mango Jungle',80,47],['banana-falls','Banana Falls','Mango Jungle',75,55],['canopy-city','Canopy City','Mango Jungle',93,45],['panda-village','Panda Village','Mango Jungle',87,62],
 ['freiroom','freiroom','The Valley',43,38],['sneaker-city','Sneaker City','The Valley',36,29],['music-town','Music Town','The Valley',43,27],['honey-hollow','Honey Hollow','The Valley',50,47],['woodwork','Woodwork','The Valley',35,51],
 ['zootown','District','Grand Central',15,40],['main-street','Main Street','Grand Central',19,31],['squirrel-park','Squirrel Park','Grand Central',28,40],
 ['stoneworks','Stoneworks','Bearstone',62,59],['bearstone-gate','Bearstone Gate','Bearstone',67,60],['acropolis','Acropolis','Bearstone',67,53],['pilgrim-village','Pilgrim Village','Bearstone',72,61],
 ['pirate-village','Pirate Village','Coconut Islands',40,79],['pirate-ship','Pirate Ship','Coconut Islands',48,77],['turtle-bay','Turtle Bay','Coconut Islands',14,82],['secret-dock','Secret Dock','Coconut Islands',20,86],['spy-turtle-lab','Spy Turtle Lab','Coconut Islands',27,83]
].map(([id,name,region,x,y])=>({id:id as string,name:name as string,region:region as string,x:(100+(x as number)*16.72)/1872*100,y:(56+(y as number)*9.41)/1053*100}));
export const atlasImage='/assets/maps/world.webp';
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
