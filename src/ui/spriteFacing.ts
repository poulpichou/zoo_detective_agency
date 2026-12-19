import type {Resident,SpriteFacing} from '../world/model';
// Review of the current approved sprite catalogue: directional sprites face right by default.
// Keep the clearly frontal poses unchanged; explicit metadata takes priority for future assets.
const frontalSprites=new Set([
 '/assets/characters/residents/main-street/maestro_midnight.webp',
 '/assets/characters/residents/panda-village/chef_maki.webp',
 '/assets/characters/residents/panda-village/grandpa_bamboo.webp',
 '/assets/characters/residents/squirrel-park/professor_tick.webp',
 '/assets/characters/residents/turtle-bay/cargo_handler.webp'
]);
export function nativeSpriteFacing(resident:Pick<Resident,'sprite'|'spriteFacing'>):SpriteFacing{
 return resident.spriteFacing??(frontalSprites.has(resident.sprite)?'front':'right');
}
// Use the original scene coordinates, not the viewport, so cropping/scrolling never flips a character.
export function shouldMirrorSprite(resident:Pick<Resident,'sprite'|'spriteFacing'|'placement'>):boolean{
 const facing=nativeSpriteFacing(resident),x=resident.placement.x;
 return (facing==='right'&&x>50)||(facing==='left'&&x<50);
}
