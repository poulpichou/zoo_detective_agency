import {copy,type World,type Copy} from '../world/model';
import {questions} from '../dialogue/library';
import type {CaseDefinition,DialogueRule} from './model';
import {generateMissionCase} from './missionGenerator';
export const LATEST_CASE_VERSION=6;
export const caseCode=(seed:number,version=4)=>'ZDA'+version+'-'+(seed>>>0).toString(16).toUpperCase().padStart(8,'0');
export function parseCaseCode(code:string):number|null{const m=/^ZDA[123456]-([0-9A-F]{8})$/i.exec(code.trim());return m?parseInt(m[1],16):null;}
function random(seed:number){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
const treasures=[
 {name:'Golden Pickle',image:'/assets/items/treasures/golden-pickle.webp'},
 {name:'Golden Corn',image:''},{name:'Golden Flying Harmonica',image:''},{name:'Golden Banana',image:''},{name:'Magic Guitar',image:''}
];
const motives=[copy('Je voulais le montrer à mes amis.','I wanted to show it to my friends.'),copy('Je voulais gagner le concours de trésors.','I wanted to win the treasure contest.'),copy('Je pensais pouvoir le garder pour moi.','I thought I could keep it for myself.')];
export function generateCase(w:World,seed:number,version=4):CaseDefinition|null{
 const rng=random(seed),pick=<T,>(xs:readonly T[])=>xs[Math.floor(rng()*xs.length)];
 if(version===5||version===6)return generateMissionCase(w,seed,rng,version);
 // Only authored, playable locations and plausible hiding/search spots.
 const cities=w.cities.filter(c=>(version===1?c.id==='snowflake':version===2?['snowflake','panda-village'].includes(c.id):version===3?['snowflake','panda-village','tropico'].includes(c.id):['snowflake','panda-village','tropico','music-town'].includes(c.id))&&c.background&&w.residents.filter(n=>w.places.some(p=>p.city===c.id&&p.residents.includes(n.id))).length>=3&&w.props.filter(o=>!o.collect&&w.places.some(p=>p.city===c.id&&p.id===o.place)).length>=2);
 if(!cities.length)return null;
 const city=pick(cities),places=w.places.filter(p=>p.city===city.id),residents=w.residents.filter(n=>places.some(p=>p.residents.includes(n.id))),spots=w.props.filter(o=>!o.collect&&places.some(p=>p.id===o.place));
 const culprit=pick(residents),witness=pick(residents.filter(n=>n.id!==culprit.id)),other=pick(residents.filter(n=>n.id!==culprit.id&&n.id!==witness.id));
 const photo=pick(spots),hide=pick(spots.filter(o=>o.id!==photo.id)),treasure=pick(treasures),motive=pick(motives);
 const location=(id:string)=>places.find(p=>p.id===id)!,culpritPlace=places.find(p=>p.residents.includes(culprit.id))!,witnessPlace=places.find(p=>p.residents.includes(witness.id))!;
 const name=(n:typeof culprit)=>copy(n.name.fr.split(',')[0],n.name.en.split(',')[0]);
 const who=name(culprit),claim={key:'handled-treasure',value:culprit.id};
 const photoText=copy('Une photo près de cet objet montre '+who.fr+' tenant le '+treasure.name+'.','A photograph near this object shows '+who.en+' holding the '+treasure.name+'.');
 const witnessText=copy('J’ai vu '+who.fr+' emporter le '+treasure.name+' vers '+location(hide.place).name.fr+'.','I saw '+who.en+' carry the '+treasure.name+' toward '+location(hide.place).name.en+'.');
 const options=residents.map(name),correct=residents.findIndex(n=>n.id===culprit.id);
 const dialogues:Record<string,DialogueRule[]>={
  [culprit.id]:[{id:'seen',question:questions.seen,answer:copy('Je n’ai jamais touché à ce trésor !','I never touched that treasure!'),clue:true,clueSpec:{kind:'social',claim:{key:claim.key,value:'not:'+culprit.id}}},{id:'confront',question:questions.confront,requires:'photo',answer:copy('D’accord, c’était moi. '+motive.fr,'All right, it was me. '+motive.en),clue:true,clueSpec:{kind:'social',claim}}],
  [witness.id]:[{id:'seen',question:questions.seen,answer:witnessText,grants:'witness',clue:true,clueSpec:{kind:'identity',claim}}],
  [other.id]:[{id:'seen',question:questions.seen,answer:copy('J’ai entendu parler d’une photo près de : '+location(photo.place).name.fr+'.','I heard about a photograph near: '+location(photo.place).name.en+'.'),clue:true,clueSpec:{kind:'location'}},{id:'look',question:questions.look,answer:copy('Le trésor aurait été caché près de cet objet : '+hide.name.fr+'.','The treasure may have been hidden near this object: '+hide.name.en+'.'),clue:true,clueSpec:{kind:'location'}}]
 };
 return {id:caseCode(seed,version),title:copy('Le mystère du '+treasure.name,'The Mystery of the '+treasure.name),briefing:copy('Le '+treasure.name+' a disparu à '+city.name.fr+' ! Retrouve-le et arrête le voleur.','The '+treasure.name+' vanished in '+city.name.en+'! Find it and arrest the thief.'),treasure,startCity:city.id,culprit:culprit.id,dialogues,searches:{[photo.id]:{result:photoText,grants:'photo',clueSpec:{kind:'proof',claim}},[hide.id]:{result:copy('Tu découvres le '+treasure.name+' caché tout près !','You discover the '+treasure.name+' hidden nearby!'),grants:'treasure'}},requirements:{junior:['treasure'],expert:['treasure','photo','witness']},arrestEvidence:{junior:['photo','witness'],expert:['photo']},budgets:{junior:25,expert:35},analyses:{photo:{question:copy('Qui apparaît sur la photographie ?','Who appears in the photograph?'),options,correct,explanation:copy('Exact ! La photo montre '+who.fr+'.','Exactly! The photograph shows '+who.en+'.')}},hints:[{needs:'arrived',text:copy('Voyage à '+city.name.fr+'.','Travel to '+city.name.en+'.')},{needs:'witness',text:copy('Parle à '+name(witness).fr+' : '+witnessPlace.name.fr+'.','Talk to '+name(witness).en+' at '+witnessPlace.name.en+'.')},{needs:'photo',text:copy('Fouille près de '+photo.name.fr+' : '+location(photo.place).name.fr+'.','Search near '+photo.name.en+' at '+location(photo.place).name.en+'.')},{needs:'treasure',text:copy('Fouille près de '+hide.name.fr+' : '+location(hide.place).name.fr+'.','Search near '+hide.name.en+' at '+location(hide.place).name.en+'.')},{needs:'arrested',text:copy('Présente la photo à '+who.fr+' : '+culpritPlace.name.fr+'.','Show the photo to '+who.en+' at '+culpritPlace.name.en+'.')}],admission:copy(who.fr+' reconnaît le vol. '+motive.fr,who.en+' admits the theft. '+motive.en)};
}
