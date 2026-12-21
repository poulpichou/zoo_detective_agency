import {useState} from 'react';
import {assetUrl} from './assetUrl';
import {world} from '../world/content';
import type {Language} from '../world/model';
import type {CaseDefinition} from '../cases/model';
import type {SpeechLine} from '../dialogue/contracts';
export function briefingLines(c:CaseDefinition,lang:Language):SpeechLine[]{
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 return [t('Bienvenue à la ZDA, détective ! J’espère que tu as apporté ta loupe. La mienne est encore dans mon tiroir à biscuits.','Welcome to ZDA, detective! I hope you brought your magnifying glass. Mine is still in my biscuit drawer.'),c.briefing[lang],t('Je te confie le registre des habitants et ton carnet. Note tes indices, interroge les témoins et confronte ceux qui te racontent des salades.','Here is the register of residents and your notebook. Record clues, question witnesses and challenge anyone who tells tall tales.'),t('Merci de nous aider. Je compte sur toi ! Et si tu trouves des biscuits en chemin, pense à moi. Bonne enquête !','Thank you for helping us. I’m counting on you! And if you find biscuits along the way, think of me. Good luck!')].map((text,i)=>({id:'briefing:'+i,speakerId:'chief-baxter',language:lang,text}));
}
export function Briefing({definition,lang,onSpeak,onFinish}:{definition:CaseDefinition;lang:Language;onSpeak:(lines:SpeechLine[])=>void;onFinish:()=>void}){
 const [step,setStep]=useState(0),lines=briefingLines(definition,lang),chief=world.residents.find(n=>n.id==='chief-baxter')!,office=world.places.find(p=>p.id==='district-headquarters')!;
 return <section className="briefing-screen" aria-label={lang==='fr'?'Briefing ZDA':'ZDA briefing'}><img className="briefing-office" src={assetUrl(office.background)} alt=""/><img className="briefing-chief" src={assetUrl(chief.sprite)} alt=""/><div className="briefing-card"><strong>Chief Baxter · ZDA</strong><button className="briefing-line" onClick={()=>onSpeak([lines[step]])}>{lines[step].text}</button><div className="briefing-controls"><button onClick={onFinish}>{lang==='fr'?'Passer':'Skip'}</button><small>{step+1}/{lines.length}</small><button className="primary" onClick={()=>{if(step===lines.length-1)onFinish();else{setStep(step+1);onSpeak([lines[step+1]])}}}>{step===lines.length-1?(lang==='fr'?'En route !':'Let’s go!'):(lang==='fr'?'Suite ›':'Next ›')}</button></div></div></section>;
}
