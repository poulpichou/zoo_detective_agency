import {availableChoices,usable,type State} from '../engine/game';
import {resolveCase,EXPLORATION_ID} from '../cases/index';
import {world} from '../world/content';
export function investigationGuidance(s:State){
 const c=resolveCase(s.caseId),npc=s.npc,choices=availableChoices(s),known=new Set(s.dossier.map(e=>e.id));
 const confession=s.dossier.find(e=>e.source===npc&&e.visual==='motive'&&c?.arrestClues?.includes(e.id));
 const objectivesReady=!!c&&c.requirements[s.difficulty].every(e=>usable(s,e));
 const evidenceReady=!!c&&c.arrestEvidence[s.difficulty].some(e=>usable(s,e));
 const canAccuse=!!c&&c.id!==EXPLORATION_ID&&!!npc&&!s.arrested&&objectivesReady&&evidenceReady&&(!c.opening||!!confession);
 const treasureProp=confession&&!s.treasure?world.props.find(p=>p.place===s.place&&c?.searches[p.id]?.grants==='treasure'&&(c.searches[p.id].requiresClues||[]).every(id=>known.has(id))):undefined;
 const relevant=choices.filter(q=>!q.id.startsWith('case:')&&!q.id.startsWith('generic:')&&(q.clue||q.grants||q.task||q.id==='request'));
 const confront=choices.some(q=>q.confrontWith?.some(id=>known.has(id)));
 const request=relevant.find(q=>q.id==='request'&&c?.dialogues[npc||'']?.some(other=>other.id!==q.id&&(other.task||other.gift)&&!s.asked[npc||'']?.includes(other.id)));
 const suggested=new Set<string>(request?[request.id]:relevant.filter(q=>!q.confrontWith&&(q.id!=='request'||!c?.opening)).map(q=>q.id));
 if(confront||treasureProp||canAccuse)suggested.clear();
 return {canAccuse,confession,treasureProp,suggested,confront};
}
