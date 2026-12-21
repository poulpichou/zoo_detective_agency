import {world,type Language} from '../world/content';
import {usedClues} from '../cases/dossier';
import {resolveCase} from '../cases/index';
import {medal,type State} from '../engine/game';
import {assetUrl} from './assetUrl';
import type {SpeechLine} from '../dialogue/contracts';
export function VictoryDebrief({state,lang,onNew,onExplore,onSpeak}:{state:State;lang:Language;onNew:()=>void;onExplore:()=>void;onSpeak:(lines:SpeechLine[])=>void}){
 const c=resolveCase(state.caseId)!,culprit=world.residents.find(n=>n.id===c.culprit),chief=world.residents.find(n=>n.id==='chief-baxter')!,t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const debrief=debriefText(state,lang),used=usedClues(state.dossier);
 const trophy=medal(state)==='gold'?t('🥇 Or','🥇 Gold'):medal(state)==='silver'?t('🥈 Argent','🥈 Silver'):t('🥉 Bronze','🥉 Bronze');
 return <section className="victory-screen" role="dialog" aria-modal="true" aria-labelledby="victory-title"><div className="victory-report victory-dossier">
  <header><h2 id="victory-title">{t('Affaire résolue !','Case solved!')}</h2><div className="victory-heading"><strong>{c.title[lang]}</strong><span>{trophy} · {state.turn} {t('tours','turns')}</span></div><strong>Chief Baxter</strong></header>
  <div className="victory-board">
   <div className="victory-hero"><img src={assetUrl('/assets/ui/victory-raccoon.webp')} alt={t('Raton détective fier de lui','Proud raccoon detective')}/></div>
   <section className="victory-checklist" aria-label={t('Indices','Clues')}><h3>{t('Carnet d’enquête','Investigation notebook')}</h3><ol>{state.dossier.map(e=><li key={e.id}><span title={e.title?.[lang]||e.text[lang]}>{e.title?.[lang]||e.text[lang]}</span><span className="victory-tick" aria-label={used.has(e.id)||e.evidence||e.visual==='motive'?t('Validé','Confirmed'):t('Collecté','Collected')}>{used.has(e.id)||e.evidence||e.visual==='motive'?'✓':'○'}</span></li>)}</ol></section>
   <section className="victory-summary"><div className="victory-evidence"><figure><figcaption>{c.treasure.name}</figcaption>{c.treasure.image?<img src={assetUrl(c.treasure.image)} alt=""/>:<span>🏆</span>}</figure><figure><figcaption>{culprit?.name[lang]}</figcaption>{culprit&&<img src={assetUrl(culprit.sprite)} alt=""/>}</figure></div><div className="victory-speech"><button className="read-note" aria-label={t('Écouter Baxter','Listen to Baxter')} onClick={()=>onSpeak([{id:'victory:debrief',speakerId:chief.id,language:lang,text:debrief}])}>🔊</button><p>{debrief}</p></div></section>
   <div className="victory-baxter"><img src={assetUrl(chief.sprite)} alt="Chief Baxter"/><footer><button className="primary" onClick={onNew}>{t('Nouvelle affaire','Start new')}</button><button onClick={onExplore}>{t('Explorer','Free explore')}</button></footer></div>
  </div>
 </div></section>;
}

export function debriefText(state:State,lang:Language){
 const c=resolveCase(state.caseId)!,culprit=world.residents.find(n=>n.id===c.culprit),t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const confession=state.dossier.find(e=>e.source===c.culprit&&e.visual==='motive'),treasure=state.dossier.find(e=>e.evidence==='treasure');
 if(c.debrief)return t('Excellent travail, détective ! ','Excellent work, detective! ')+c.debrief[lang]+' '+t('Merci au nom de la ZDA. Tu mérites une médaille… et moi, un biscuit !','Thank you from the ZDA. You deserve a medal… and I deserve a biscuit!');
 const debrief=t('Excellent travail, détective ! ','Excellent work, detective! ')+(confession?t('Voici les aveux de ','Here is the confession from ')+culprit?.name[lang]+' : « '+confession.text[lang]+' » ':c.admission[lang]+' ')+(treasure?treasure.text[lang]+' ':'')+t('Merci au nom de toute la ZDA. Tu mérites une médaille… et moi, un biscuit !','Thank you on behalf of the whole ZDA. You deserve a medal… and I deserve a biscuit!');
 return debrief;
}

