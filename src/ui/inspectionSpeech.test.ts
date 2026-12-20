import {expect,test} from 'vitest';
import {initial,reduce} from '../engine/game';
import {EXPLORATION_ID,activeCase} from '../cases/index';
import {inspectionLines,previewInspection} from './inspectionSpeech';
test('ordinary inspection speaks the exact visible result, in detective voice, also on repeat',()=>{
 let s=reduce(initial(),{type:'reset',difficulty:'junior',caseId:EXPLORATION_ID});
 s=reduce(s,{type:'travel',city:'snowflake'});s=reduce(s,{type:'visit',place:'stand'});
 const action={type:'search',id:'barrels'} as const,next=reduce(s,action),lines=previewInspection(s,action,'fr');
 expect(lines).toEqual([{id:'inspection:feedback',speakerId:'detective',language:'fr',text:next.feedback!.fr}]);
 expect(previewInspection(next,action,'en')[0].text).toBe(next.feedback!.en);
 expect(next.turn).toBe(s.turn);expect(s.searched).not.toContain('barrels');
 expect(previewInspection(s,{type:'search',id:'not-found'},'fr')).toEqual([]);
 const collect={type:'collect',id:'barrels'} as const;
 expect(previewInspection(next,collect,'fr')[0].text).toBe(reduce(next,collect).feedback!.fr);
 expect(previewInspection(reduce(next,collect),collect,'fr')).toEqual([]);
});
test('photo search reads visible quiz with options and analysis reads exactly the response',()=>{
 let s=reduce(initial('expert'),{type:'travel'});s=reduce(s,{type:'visit',place:'arena'});
 const action={type:'search',id:'bench'} as const,photo=reduce(s,action),task=activeCase.analyses!.photo!;
 const lines=previewInspection(s,action,'en');
 expect(lines.map(l=>l.text)).toEqual([photo.feedback!.en,task.question.en,...task.options.map(o=>o.en)]);
 expect(inspectionLines(photo,'en',true)).toEqual(lines);
 expect(lines.every(l=>l.speakerId==='detective')).toBe(true);
 const answer={type:'analyse',evidence:'photo',option:task.correct} as const,verified=reduce(photo,answer);
 expect(previewInspection(photo,answer,'fr').map(l=>l.text)).toEqual([verified.feedback!.fr]);
 expect(inspectionLines(verified,'fr',true)).toHaveLength(1);
 expect(photo.verified).not.toContain('photo');
});
