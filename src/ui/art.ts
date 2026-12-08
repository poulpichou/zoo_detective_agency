export const art={detective:'/assets/characters/detectives/red-panda.webp',mammoth:'/assets/characters/residents/morris.webp',city:'/assets/cities/snowflake-official.webp',stand:'/assets/locations/snowflake/hot-dog-stand-landscape.webp',treasure:'/assets/items/treasures/golden-pickle.webp'} as const;
export const sceneArt = {
 arena: {background:'/assets/locations/snowflake/hockey-arena-close.webp',character:'/assets/characters/residents/boris.webp'},
 stand: {background:art.stand,character:art.mammoth},
 locker: {background:'/assets/locations/snowflake/locker-room.webp',character:'/assets/characters/residents/pip.webp'}
} as const;
