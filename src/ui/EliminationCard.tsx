import {eliminationProgress} from '../cases/elimination';
import {resolveCase} from '../cases/index';
import type {Action,State} from '../engine/game';
import {world,type Language} from '../world/content';
import {assetUrl} from './assetUrl';
export function EliminationCard({state,lang,onAction}:{state:State;lang:Language;onAction:(a:Action)=>void}){
 const c=resolveCase(state.caseId),p=c&&eliminationProgress(c,state.dossier),t=(fr:string,en:string)=>lang==='fr'?fr:en;if(!p)return null;
 return <section className="elimination-card"><h3>{p.mission.title[lang]}</h3><div className="elimination-rows">{p.rows.map(r=>{const n=world.residents.find(n=>n.id===r.resident)!;return <button key={r.resident} disabled={!!r.alibi||p.complete||p.remaining.length!==1} className={(r.alibi?'innocent':p.complete?'concluded':p.remaining.length===1&&state.difficulty==='junior'?'guided-choice':'')} onClick={()=>onAction({type:'deduce',suspect:r.resident})}><img src={assetUrl(n.sprite)} alt=""/><span>{n.name[lang]}</span><small>{r.alibi?'✓ '+t('Alibi confirmé','Alibi confirmed'):p.complete?'✓ '+t('Conclusion notée','Conclusion recorded'):p.remaining.length===1?t('Confirmer','Confirm'):t('À vérifier','To verify')}</small></button>})}</div><p>{p.complete?t('Conclusion dans le carnet. Présente-la au personnage.','Conclusion in notebook. Show it to the character.'):p.remaining.length===1?t('Il ne reste qu’une possibilité. Sélectionne-la !','Only one possibility remains. Select it!'):t('Vérifie les alibis avec les témoins.','Check the alibis with witnesses.')}</p></section>;
}
