import {expect,test} from 'vitest';
import {world} from '../world/content';
import {alibiReply,rumourReply,greetingReply,farewellReply} from './replies';
import {genericRules,giftReaction} from './library';
test('personality pools produce varied bilingual dialogue, stable for a case',()=>{
 for(const reply of [alibiReply,rumourReply,greetingReply,farewellReply]){
  const lines=world.residents.map(n=>reply(n,'test-case'));
  expect(new Set(lines.map(l=>l.en)).size).toBeGreaterThanOrEqual(10);
  expect(lines.every(l=>l.en&&l.fr)).toBe(true);
  expect(world.residents.map(n=>reply(n,'test-case'))).toEqual(lines);
 }
 const moods=world.residents.flatMap(n=>genericRules(n).filter(r=>r.id==='generic:day').map(r=>r.answer.en));expect(new Set(moods).size).toBeGreaterThanOrEqual(10);
});
test('gift reaction variants preserve trust and are repeatable',()=>{
 const n=world.residents.find(n=>n.profile?.likes.length)!;const item=n.profile!.likes[0];const replies=Array.from({length:5},(_,i)=>giftReaction(n,item,i));
 expect(new Set(replies.map(r=>r.text.en)).size).toBe(5);expect(replies.every(r=>r.delta===2)).toBe(true);expect(giftReaction(n,item,3)).toEqual(replies[3]);
});
