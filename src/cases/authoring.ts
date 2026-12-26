// Development-authored fixed trails. This is a typed data adapter, not a story generator.
import {copy as c, type Copy} from '../world/model';
import {world} from '../world/content';
import {dialogueId,searchId,type ClueSpec} from './dossier';
import type {CaseDefinition,DialogueRule,SearchRule,EliminationMission} from './model';

type StepBase={key:string;after:string[];early?:boolean;earlyReview?:string;optional?:boolean;title:Copy;text:Copy;hint?:Copy;spec?:Omit<ClueSpec,'title'>};
type SearchStep=StepBase&{prop:string;grants?:SearchRule['grants']};
type TalkStep=StepBase&{npc:string;question:Copy;confront?:string[];rule?:Pick<DialogueRule,'gift'|'task'|'requiresItem'|'grants'>};
type DeductionStep=StepBase&{deduction:true;roster:string;candidates:{resident:string;alibi?:string}[]};
export type Step=SearchStep|TalkStep|DeductionStep;
type Header=Omit<CaseDefinition,'dialogues'|'searches'|'trailHints'|'arrestClues'|'opening'|'elimination'|'parallelLeads'|'hints'|'safeInventory'|'requirements'|'arrestEvidence'>&{opening:NonNullable<CaseDefinition['opening']>;arrest:string;parallel?:{opening:string;title:Copy;leads:{key:string;label:Copy}[]};photo?:boolean};
export const document=(title:Copy,...lines:Copy[]):Omit<ClueSpec,'title'>=>({kind:'proof',visual:'document',artifact:{type:'document',title,lines:lines.map(text=>({text}))}});
export const documentForm=(style:Extract<NonNullable<ClueSpec['artifact']>,{type:'document'}>['style'],title:Copy,...lines:Copy[]):Omit<ClueSpec,'title'>=>({kind:'proof',visual:'document',artifact:{type:'document',style,title,lines:lines.map(text=>({text}))}});
export function authoredTrail({arrest,parallel,photo,...header}:Header,steps:Step[]):CaseDefinition{
 const ids=new Map<string,string>([['brief',header.opening.id]]);
 for(const s of steps){if(ids.has(s.key))throw new Error('Duplicate authored step '+s.key);ids.set(s.key,'prop' in s?searchId(s.prop):'npc' in s?dialogueId(s.npc,s.key):'deduction:'+header.id);}
 const id=(key:string)=>{const value=ids.get(key);if(!value)throw new Error('Unknown authored step '+key);return value};
 const searches:CaseDefinition['searches']={},dialogues:CaseDefinition['dialogues']={},trailHints:NonNullable<CaseDefinition['trailHints']>=[];
 let elimination:EliminationMission|undefined;
 for(const s of steps){
  const spec:ClueSpec={kind:'location',...s.spec,title:s.title},narrativeAfter=s.after.map(id),requiresClues=s.early?[]:narrativeAfter,potentialUntil=s.early?narrativeAfter:undefined;
  if(s.early&&('prop' in s&&s.grants==='treasure'||'npc' in s&&(s.confront||s.rule?.task||s.rule?.gift)))throw new Error('Gated interaction cannot be early: '+s.key);
  let hint=s.hint;
  if('prop' in s){
   if(searches[s.prop])throw new Error('Duplicate search '+s.prop);
   searches[s.prop]={result:s.text,requiresClues,potentialUntil,earlyReview:s.earlyReview,clueSpec:spec,grants:s.grants};
   const p=world.props.find(p=>p.id===s.prop),place=world.places.find(l=>l.id===p?.place),city=world.cities.find(l=>l.id===place?.city);
   if(!p||!place||!city)throw new Error('Unknown authored prop '+s.prop);
   hint??=c('À '+city.name.fr+' — '+place.name.fr+', examine : '+p.name.fr+'.','In '+city.name.en+' — '+place.name.en+', inspect: '+p.name.en+'.');
  }else if('npc' in s){
   const n=world.residents.find(n=>n.id===s.npc),place=world.places.find(p=>p.residents.includes(s.npc)),city=world.cities.find(l=>l.id===place?.city);
   if(!n||!place||!city)throw new Error('Unknown authored witness '+s.npc);
   (dialogues[s.npc]??=[]).push({id:s.key,question:s.question,answer:s.text,clue:true,clueSpec:spec,requiresClues,potentialUntil,earlyReview:s.earlyReview,confrontWith:s.confront?.map(id),...s.rule});
   hint??=c('À '+city.name.fr+' — '+place.name.fr+', parle à '+n.name.fr+' : '+s.question.fr,'In '+city.name.en+' — '+place.name.en+', talk to '+n.name.en+': '+s.question.en);
  }else{
   elimination={title:s.title,openingClue:id(s.roster),candidates:s.candidates.map(x=>({resident:x.resident,alibiClue:x.alibi?id(x.alibi):undefined})),conclusion:{id:id(s.key),title:s.title,text:s.text}};
   hint??=c('Recoupe les alibis dans le carnet et sélectionne le suspect restant.','Check the alibis in your notebook and select the remaining suspect.');
  }
  if(!s.optional)trailHints.push({entry:id(s.key),text:hint});
 }
 const requirements:CaseDefinition['requirements']={junior:photo?['photo','witness','treasure']:['witness','treasure'],expert:photo?['photo','witness','treasure']:['witness','treasure']};
 return {...header,safeInventory:true,requirements,arrestEvidence:{junior:['witness'],expert:['witness']},searches,dialogues,trailHints,hints:[],arrestClues:[id(arrest)],elimination,parallelLeads:parallel&&{openingClue:id(parallel.opening),title:parallel.title,leads:parallel.leads.map(l=>({entry:id(l.key),label:l.label}))}};
}
