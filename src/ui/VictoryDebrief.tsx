import {useState} from 'react';
import {world,type Language} from '../world/content';
import {usedClues} from '../cases/dossier';
import {resolveCase} from '../cases/index';
import {medal,type State} from '../engine/game';
import {assetUrl} from './assetUrl';
import type {SpeechLine} from '../dialogue/contracts';
export function VictoryDebrief({state,lang,onNew,onExplore,onSpeak}:{state:State;lang:Language;onNew:()=>void;onExplore:()=>void;onSpeak:(lines:SpeechLine[])=>void}){
 const c=resolveCase(state.caseId)!,culprit=world.residents.find(n=>n.id===c.culprit),chief=world.residents.find(n=>n.id==='chief-baxter')!,[tab,setTab]=useState<'summary'|'clues'>('summary'),t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const debrief=debriefText(state,lang),used=usedClues(state.dossier);
 return <section className="victory-screen" role="dialog" aria-modal="true"><div className="victory-report"><header><h2>{t('Affaire résolue !','Case solved!')}</h2><nav><button aria-pressed={tab==='summary'} onClick={()=>setTab('summary')}>{t('Débrief','Debrief')}</button><button aria-pressed={tab==='clues'} onClick={()=>setTab('clues')}>{t('Indices','Clues')} ({state.dossier.length})</button></nav></header>{tab==='summary'?<div className="victory-columns"><section className="victory-left"><img className="victory-raccoon" src={assetUrl('/assets/ui/victory-raccoon.webp')} alt=""/><div><strong>{c.title[lang]}</strong><p>{medal(state)==='gold'?t('🥇 Or','🥇 Gold'):medal(state)==='silver'?t('🥈 Argent','🥈 Silver'):t('🥉 Bronze','🥉 Bronze')} · {state.turn} {t('tours','turns')}</p></div><div className="victory-evidence"><figure>{culprit&&<img src={assetUrl(culprit.sprite)} alt=""/>}<figcaption>{culprit?.name[lang]}</figcaption></figure><figure>{c.treasure.image?<img src={assetUrl(c.treasure.image)} alt=""/>:<span>🏆</span>}<figcaption>{c.treasure.name}</figcaption></figure></div></section><section className="victory-chief"><img src={assetUrl(chief.sprite)} alt=""/><div><strong>Chief Baxter</strong><button className="read-note" onClick={()=>onSpeak([{id:'victory:debrief',speakerId:chief.id,language:lang,text:debrief}])}>🔊</button><p>{debrief}</p></div></section></div>:<section className="victory-clues">{state.dossier.map(e=><p key={e.id}>{used.has(e.id)||e.evidence||e.visual==='motive'?'✓':'○'} {e.title?.[lang]||e.text[lang]}</p>)}</section>}<footer><button onClick={onExplore}>🧭 {t('Exploration libre','Free exploration')}</button><button className="primary" onClick={onNew}>{t('Nouvelle affaire','Start new')}</button></footer></div></section>;
}

export function debriefText(state:State,lang:Language){
 const c=resolveCase(state.caseId)!,culprit=world.residents.find(n=>n.id===c.culprit),t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const confession=state.dossier.find(e=>e.source===c.culprit&&e.visual==='motive'),treasure=state.dossier.find(e=>e.evidence==='treasure');
 const debrief=t('Excellent travail, détective ! ','Excellent work, detective! ')+(confession?t('Voici les aveux de ','Here is the confession from ')+culprit?.name[lang]+' : « '+confession.text[lang]+' » ':c.admission[lang]+' ')+(treasure?treasure.text[lang]+' ':'')+t('Merci au nom de toute la ZDA. Tu mérites une médaille… et moi, un biscuit !','Thank you on behalf of the whole ZDA. You deserve a medal… and I deserve a biscuit!');
 return debrief;
}
