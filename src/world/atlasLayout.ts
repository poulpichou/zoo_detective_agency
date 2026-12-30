// Artwork-specific configuration. Replace this module and its versioned assets together when the atlas changes.
// All coordinates use percentages of the complete, unpadded illustration (including its painted ocean).
export type AtlasCoordinate=readonly [number,number];
export const atlasArtwork={id:'world-v2',image:'/assets/maps/world-v2.webp',width:1817,height:866,cloud:'/assets/maps/cloud-v2.webp'} as const;
// Anchors traced from the ocean-margin master. Pixel authoring is converted to normalized percentages.
const p=(x:number,y:number):AtlasCoordinate=>[x/atlasArtwork.width*100,y/atlasArtwork.height*100];
export const atlasPositions:Record<string,AtlasCoordinate>={
 'snowflake':p(425,246),'penguin-port':p(327,252),'iceberg-bay':p(451,201),'snowpeak':p(608,189),'pine-valley':p(688,293),'marmot-hill':p(600,263),
 'iron-gate':p(865,289),'iron-mine':p(1055,219),'toyforge':p(811,192),'kangaroo-springs':p(1004,236),'pumpkin-hollow':p(1322,236),
 'oasis-town':p(1195,357),'compass-works':p(1128,352),'crystal-works':p(1280,365),'quiet-rock':p(1480,442),'piou-circus':p(1110,434),'grand-chapiteau':p(1200,446),'little-wings':p(1280,456),'dino-valley':p(1418,389),'lions-rock':p(1494,305),'tropico':p(1204,660),'banana-falls':p(1293,561),'canopy-city':p(1382,523),'panda-village':p(1476,596),
 'freiroom':p(938,438),'sneaker-city':p(687,379),'music-town':p(785,344),'honey-hollow':p(690,481),'woodwork':p(991,345),
 'zootown':p(365,412),'main-street':p(492,404),'squirrel-park':p(598,379),
 'stoneworks':p(1030,574),'bearstone-gate':p(881,613),'acropolis':p(910,518),'pilgrim-village':p(791,556),
 'pirate-village':p(402,624),'pirate-ship':p(513,640),'turtle-bay':p(735,698),'secret-dock':p(590,629),'spy-turtle-lab':p(539,701)
};
export const atlasWaypoints:Record<string,AtlasCoordinate>={
 '@ice':p(491,277),'@pass':p(645,270),'@iron':p(856,306),'@mine':p(981,269),'@dead':p(1211,275),
 '@capital':p(555,425),'@valleyWest':p(658,428),'@valleyNorth':p(805,390),'@valleySouth':p(802,475),
 '@savanna':p(1049,412),'@dunes':p(1264,426),'@rock':p(1406,311),'@bear':p(881,645),'@jungle':p(1163,618),
 '@eastCoast':p(1083,753),'@westPort':p(423,497),'@westSea':p(429,540),'@islandSea':p(608,672),'@southSea':p(833,762)
};
export const atlasRoads:readonly (readonly [string,string])[]=[
 ['@ice','@pass'],['@pass','@iron'],['@iron','@mine'],['@mine','@dead'],['@ice','@capital'],['@pass','@valleyNorth'],['@iron','@valleyNorth'],['@mine','@savanna'],['@dead','@rock'],['@rock','@dunes'],
 ['@capital','@valleyWest'],['@valleyWest','@valleyNorth'],['@valleyWest','@valleySouth'],['@valleyNorth','@valleySouth'],['@valleyNorth','@savanna'],['@valleySouth','@bear'],['@valleySouth','@savanna'],['@savanna','@dunes'],['@savanna','@jungle'],['@dunes','@jungle'],['@bear','@jungle'],
 ['@capital','@westPort'],['@westPort','@westSea'],['@westSea','@islandSea'],['@islandSea','@southSea'],['@southSea','@eastCoast'],['@eastCoast','@jungle'],['@eastCoast','@bear'],
 ...([
  ['@ice','snowflake','penguin-port','iceberg-bay'],['@pass','snowpeak','pine-valley','marmot-hill'],['@iron','iron-gate','toyforge','kangaroo-springs'],['@mine','iron-mine'],['@dead','pumpkin-hollow'],['@dunes','oasis-town','dino-valley','crystal-works','compass-works'],['@rock','lions-rock','quiet-rock'],
  ['@capital','zootown','main-street','squirrel-park'],['@valleyWest','sneaker-city','honey-hollow'],['@valleyNorth','music-town','woodwork'],['@valleySouth','freiroom'],
  ['@bear','stoneworks','bearstone-gate','acropolis','pilgrim-village'],['@jungle','tropico','banana-falls','canopy-city','panda-village'],['@westSea','pirate-village','pirate-ship'],['@islandSea','turtle-bay','secret-dock','spy-turtle-lab']
 ]).flatMap(([hub,...ids])=>ids.map(id=>[hub,id] as const)),
 ['oasis-town','piou-circus'],['piou-circus','grand-chapiteau'],['piou-circus','little-wings'],['oasis-town','crystal-works'],['oasis-town','compass-works'],['crystal-works','compass-works'],['oasis-town','dino-valley'],
 ['zootown','main-street'],['main-street','squirrel-park'],['iron-gate','iron-mine'],['iron-mine','toyforge'],['stoneworks','bearstone-gate'],['bearstone-gate','acropolis'],['bearstone-gate','pilgrim-village'],['pirate-village','pirate-ship'],['turtle-bay','secret-dock'],['secret-dock','spy-turtle-lab'],['tropico','banana-falls'],['banana-falls','panda-village']
];
// Art-specific ambience only; no terrain displacements. Coordinates are percentages of the master.
export const atlasWater=[{x:10,y:59,w:9,h:5},{x:23,y:87,w:10,h:4},{x:52,y:89,w:11,h:4},{x:86,y:78,w:8,h:5}] as const;
export const atlasClouds=[{x:23,y:13,w:15,depth:32,opacity:.37,delay:-8},{x:64,y:12,w:18,depth:46,opacity:.32,delay:-20},{x:84,y:76,w:14,depth:58,opacity:.30,delay:-14}] as const;
