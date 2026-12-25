import {useLayoutEffect,useRef,useState} from 'react';
import type {State} from '../engine/game';
import {resolveCase} from '../cases/index';
import {world} from '../world/content';
import {copy,type Copy,type Language} from '../world/model';
import {PageControls} from './PageControls';
type RawEntry={turn:number;kind:'travel'|'interview'|'clue'|'milestone';text:Copy};
type Entry=RawEntry&{timestamp:number};
const monthEn=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],monthFr=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const hash=(seed:number,n:number)=>{let v=(seed^Math.imul(n+1,0x9e3779b9))>>>0;v=Math.imul(v^(v>>>16),0x85ebca6b);return (v^(v>>>13))>>>0};
const remarks={
 travel:[copy('Je garde les yeux grands ouverts.','I’m keeping my eyes wide open.'),copy('Un endroit qui promet des surprises.','This place promises surprises.'),copy('Je sens que mon carnet va se remplir.','I think my notebook will fill up here.'),copy('Ma loupe est prête !','My magnifying glass is ready!')],
 interview:[copy('Voilà qui mérite une note.','That deserves a note.'),copy('Je vais suivre cette piste.','I’ll follow this lead.'),copy('Je remercie mon interlocuteur.','I thank the person I spoke to.')],
 clue:[copy('Je garde ce détail précieusement.','I’ll keep that detail safe.'),copy('Une pièce de plus dans mon puzzle.','Another piece of my puzzle.'),copy('À recouper avec mes autres notes.','I’ll compare that with my other notes.'),copy('Je range ma loupe et note tout.','I put away my magnifying glass and write it all down.')],
 milestone:[copy('Quelle aventure !','What an adventure!'),copy('Je peux enfin souffler.','I can finally breathe.'),copy('Baxter va être content !','Baxter will be pleased!')]
};
function startClock(state:State){const date=resolveCase(state.caseId)?.date?.en||'December 9',month=monthEn.findIndex(m=>date.toLowerCase().includes(m.toLowerCase())),day=Number(date.match(/\d{1,2}/)?.[0]||9);return Date.UTC(2026,month<0?11:month,day+1,7);}
export function journalDate(timestamp:number,lang:Language){const d=new Date(timestamp);return d.getUTCDate()+' '+(lang==='fr'?monthFr:monthEn)[d.getUTCMonth()]+', '+d.getUTCHours()+':'+String(d.getUTCMinutes()).padStart(2,'0');}
export function travelJournal(state:State):Entry[]{
 let timestamp=startClock(state);
 const raw=state.log.flatMap((l):RawEntry[]=>{
  if(l.journal)return [{turn:l.turn,...l.journal}];
  const clue=state.dossier.find(e=>e.turn===l.turn&&e.text.en===l.text.en);
  if(clue){const resident=world.residents.find(n=>n.id===clue.source);return [{turn:l.turn,kind:clue.evidence==='treasure'?'milestone':'clue',text:resident?copy('Discussion avec '+resident.name.fr+' : « '+l.text.fr+' »','Spoke with '+resident.name.en+': “'+l.text.en+'”'):l.text}]}
  if(l.text.en.startsWith('Arrived in '))return [{turn:l.turn,kind:'travel',text:copy(l.text.fr.replace('Arrivée à','Me voici à'),l.text.en.replace('Arrived in','Here I am in'))}];
  return [];
 });
 return raw.map((e,i)=>{
  const r=hash(state.seed,i),minutes=e.kind==='travel'?60+r%61:5+r%16;timestamp+=minutes*60000;
  const date=new Date(timestamp);if(date.getUTCHours()>=21)timestamp=Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate()+1,7);
  const remark=remarks[e.kind][(r>>>8)%remarks[e.kind].length];
  const fr=e.text.fr.replace(/^Me voici à /,'J’arrive à ').replace(/^Discussion avec /,'J’ai parlé avec ').replace(/^En fouillant /,'J’ai fouillé '),en=e.text.en.replace(/^Here I am in /,'I arrive in ').replace(/^Spoke with /,'I spoke with ').replace(/^Searching /,'I searched ');
  const isAdmission=e.kind==='milestone'&&!/^(J’ai|I searched|I checked)/.test(fr+' '+en)&&!fr.startsWith('En fouillant');
  return {...e,timestamp,text:copy((isAdmission?'Je note les derniers mots : « '+fr+' »':fr)+' '+remark.fr,(isAdmission?'I note the final words: “'+en+'”':en)+' '+remark.en)};
 });
}
export function journalPages(entries:Entry[],lang:Language,capacity=1100):Entry[][]{
 const pages:Entry[][]=[[]];let size=0;
 for(const entry of entries){const weight=entry.text[lang].length+45;if(size+weight>capacity&&pages.at(-1)!.length){pages.push([]);size=0}pages.at(-1)!.push(entry);size+=weight}
 return pages;
}
export function TravelJournal({state,lang}:{state:State;lang:Language}){
 const [requested,setRequested]=useState<number|null>(null),entries=travelJournal(state),measure=useRef<HTMLDivElement>(null),[heights,setHeights]=useState<{height:number;weights:number[];key:string}|null>(null);
 const key=lang+':'+entries.length;
 useLayoutEffect(()=>{const node=measure.current;if(!node)return;const update=()=>{const height=node.clientHeight-parseFloat(getComputedStyle(node).paddingTop)-parseFloat(getComputedStyle(node).paddingBottom),weights=Array.from(node.querySelectorAll('p')).map(p=>p.getBoundingClientRect().height+4);if(height>0)setHeights(old=>old?.key===key&&old.height===height&&old.weights.every((v,i)=>v===weights[i])&&old.weights.length===weights.length?old:{height,weights,key})};const observer=new ResizeObserver(update);observer.observe(node);update();document.fonts?.ready.then(update);return ()=>observer.disconnect()},[key]);
 let pages=journalPages(entries,lang);if(heights?.key===key){pages=[[]];let used=0;for(const [i,e] of entries.entries()){const h=heights.weights[i]||0;if(used+h>heights.height&&pages.at(-1)!.length){pages.push([]);used=0}pages.at(-1)!.push(e);used+=h}}
 const spreads=Math.max(1,Math.ceil(pages.length/2)),spread=Math.min(requested??spreads-1,spreads-1);
 const entry=(e:Entry,i:number)=><p key={i} className={'journal-entry '+e.kind}><time dateTime={new Date(e.timestamp).toISOString()}>{journalDate(e.timestamp,lang)} – </time>{e.text[lang]}</p>;
 return <div className="notebook-body journal-body"><div className="journal-spread">{[0,1].map(side=><section key={side} className="journal-page"><div className="journal-lines">{(pages[spread*2+side]||[]).map(entry)}{!entries.length&&side===0&&<p>{lang==='fr'?'Mon aventure commence…':'My adventure begins…'}</p>}</div></section>)}<div className="journal-page journal-measure" aria-hidden="true" ref={measure}><div className="journal-lines">{entries.map(entry)}</div></div><div className="journal-toolbar"><PageControls page={spread} pages={spreads} lang={lang} onChange={p=>setRequested(p===spreads-1?null:p)}/></div></div></div>
}
