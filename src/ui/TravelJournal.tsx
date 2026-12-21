import {useState} from 'react';
import type {State} from '../engine/game';
import {world} from '../world/content';
import {copy,type Copy,type Language} from '../world/model';
import {PageControls} from './PageControls';
type Entry={turn:number;kind:'travel'|'interview'|'clue'|'milestone';text:Copy};
export function travelJournal(state:State):Entry[]{
 return state.log.flatMap(l=>{
  if(l.journal)return [{turn:l.turn,...l.journal}];
  // Old saves: reconstruct the meaningful entries from their collected dossier and travel log.
  const clue=state.dossier.find(e=>e.turn===l.turn&&e.text.en===l.text.en);
  if(clue){const resident=world.residents.find(n=>n.id===clue.source);return [{turn:l.turn,kind:clue.evidence==='treasure'?'milestone':'clue',text:resident?copy('Discussion avec '+resident.name.fr+' : « '+l.text.fr+' »','Spoke with '+resident.name.en+': “'+l.text.en+'”'):l.text} as Entry]}
  if(l.text.en.startsWith('Arrived in '))return [{turn:l.turn,kind:'travel',text:copy(l.text.fr.replace('Arrivée à','Me voici à'),l.text.en.replace('Arrived in','Here I am in'))} as Entry];
  return [];
 });
}
export function journalPages(entries:Entry[],lang:Language,capacity=650):Entry[][]{
 const pages:Entry[][]=[[]];let size=0;
 for(const entry of entries){const weight=entry.text[lang].length+40;if(size+weight>capacity&&pages.at(-1)!.length){pages.push([]);size=0}pages.at(-1)!.push(entry);size+=weight}
 return pages;
}
export function TravelJournal({state,lang}:{state:State;lang:Language}){
 const [requested,setRequested]=useState<number|null>(null),pages=journalPages(travelJournal(state),lang),spreads=Math.max(1,Math.ceil(pages.length/2)),spread=Math.min(requested??spreads-1,spreads-1);
 return <div className="notebook-body journal-body"><div className="journal-toolbar"><PageControls page={spread} pages={spreads} lang={lang} onChange={p=>setRequested(p===spreads-1?null:p)}/></div><div className="journal-spread">{[0,1].map(side=><section key={side} className="journal-page"><div className="journal-lines">{(pages[spread*2+side]||[]).map((e,i)=><p key={i} className={'journal-entry '+e.kind}><small>{e.turn}</small><span>{e.text[lang]}</span></p>)}{!state.log.length&&side===0&&<p>{lang==='fr'?'Mon aventure commence…':'My adventure begins…'}</p>}</div></section>)}</div></div>
}
