import {expect,test} from 'vitest';
import {engineFor,type Action} from '../engine/game';
import {resolveCase,authoredCases} from './index';
import {dialogueId,searchId} from './dossier';
import {magicGuitarCase,extendedMagicGuitarCase} from './magicGuitar';
export function solveGuitar(edition=extendedMagicGuitarCase.id,difficulty:'junior'|'expert'='junior'){
 const e=engineFor(edition)!;let s=e.initial(difficulty,1);const apply=(a:Action)=>{s=e.reduce(s,a);return s};
 const visit=(place:string)=>apply({type:'visit',place}),talk=(id:string)=>apply({type:'talk',id}),search=(id:string)=>apply({type:'search',id});
 apply({type:'travel'});visit('music-opera-entrance');search('music-ticket-booth');
 if(edition===extendedMagicGuitarCase.id){visit('music-violin-shop');talk('alibi-witness');expect(s.witness).toBe(false);visit('music-workshop');talk('alibi');visit('music-stadium');talk('alibi')}
 visit('music-violin-shop');talk('alibi-witness');visit('music-ear-defenders');talk('alibi-witness');
 apply({type:'deduce',suspect:'maestro-peacock'});visit('music-opera-interior');talk('alibi');apply({type:'confront',clue:'deduction:guitar'});
 if(edition===extendedMagicGuitarCase.id){search('music-balconies');expect(s.treasure).toBe(false);visit('music-triangle-shop');talk('box-key');search('music-triangle-tools');expect(s.dossier.some(x=>x.id===searchId('music-triangle-tools'))).toBe(true);visit('music-opera-interior')}
 search('music-balconies');apply({type:'accuse',suspect:'maestro-peacock',justification:'confession'});expect(e.won(s)).toBe(true);return s;
}
test('new Magic Guitar edition has four extra discoveries and works in both difficulties',()=>{
 for(const difficulty of ['junior','expert'] as const){const old=solveGuitar(magicGuitarCase.id,difficulty),next=solveGuitar(extendedMagicGuitarCase.id,difficulty);expect(next.dossier.length-old.dossier.length).toBe(4);expect(next.dossier.some(x=>x.id===dialogueId('mr-ting','box-key'))).toBe(true)}
 expect(authoredCases.some(c=>c.id===extendedMagicGuitarCase.id)).toBe(true);expect(authoredCases.some(c=>c.id===magicGuitarCase.id)).toBe(false);expect(resolveCase(magicGuitarCase.id)).toBe(magicGuitarCase);
});
