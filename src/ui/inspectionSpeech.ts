import {reduce,type Action,type State} from '../engine/game';
import {resolveCase} from '../cases/index';
import type {Language} from '../world/model';
import type {SpeechLine} from '../dialogue/contracts';
type InspectionAction=Extract<Action,{type:'search'|'collect'|'analyse'}>;
export function inspectionLines(state:State,lang:Language,includePhotoQuiz=false):SpeechLine[]{
 const lines:SpeechLine[]=[];
 const add=(id:string,text:string|undefined)=>{if(text?.trim())lines.push({id,speakerId:'detective',language:lang,text})};
 add('inspection:feedback',state.feedback?.[lang]);
 if(includePhotoQuiz&&state.photo&&!state.verified.includes('photo')){
  const task=resolveCase(state.caseId)?.analyses?.photo;
  if(task){add('inspection:question',task.question[lang]);task.options.forEach((option,i)=>add('inspection:option:'+i,option[lang]))}
 }
 return lines;
}
// The pure reducer preview speaks exactly what the player will see; dispatch only once.
export function previewInspection(state:State,action:InspectionAction,lang:Language):SpeechLine[]{
 const next=reduce(state,action);
 if(next===state)return [];
 const photo=action.type==='search'&&resolveCase(state.caseId)?.searches[action.id]?.grants==='photo';
 return inspectionLines(next,lang,photo);
}
