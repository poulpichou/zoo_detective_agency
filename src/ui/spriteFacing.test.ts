import {expect,test} from 'vitest';
import {world} from '../world/content';
import type {SpriteFacing} from '../world/model';
import {nativeSpriteFacing,shouldMirrorSprite} from './spriteFacing';
const sprite='/assets/characters/residents/example.webp';
const at=(x:number,spriteFacing?:SpriteFacing)=>({sprite,spriteFacing,placement:{x,width:20}});
test('right-facing default mirrors only on the right half of authored scene',()=>{
 expect([0,49.9,50,50.1,100].map(x=>shouldMirrorSprite(at(x)))).toEqual([false,false,false,true,true]);
});
test('left-facing and front-facing art can override the default',()=>{
 expect([20,50,80].map(x=>shouldMirrorSprite(at(x,'left')))).toEqual([true,false,false]);
 expect([20,50,80].map(x=>shouldMirrorSprite(at(x,'front')))).toEqual([false,false,false]);
});
test('reviewed frontal sprites stay unchanged and catalogue contains inward-facing directional poses',()=>{
 const frontal=world.residents.filter(n=>nativeSpriteFacing(n)==='front');
 expect(frontal).toHaveLength(5);
 for(const n of frontal){expect(shouldMirrorSprite({...n,placement:{...n.placement,x:80}})).toBe(false);expect(nativeSpriteFacing({...n,spriteFacing:'left'})).toBe('left');}
 expect(world.residents.some(n=>shouldMirrorSprite(n))).toBe(true);
 for(const n of world.residents.filter(n=>nativeSpriteFacing(n)==='right'))expect(shouldMirrorSprite(n)).toBe(n.placement.x>50);
});
