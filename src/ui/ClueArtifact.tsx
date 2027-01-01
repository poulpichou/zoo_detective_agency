import type {ClueArtifact as Artifact} from '../cases/dossier';
import type {Language} from '../world/model';
import {world} from '../world/content';
import {assetUrl} from './assetUrl';
export function ClueArtifact({artifact,lang}:{artifact:Artifact;lang:Language}){
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 if(artifact.type==='document')return <figure className={'clue-artifact document-artifact form-'+(artifact.style||'plain')}><div className="document-heading">{artifact.title[lang]}</div>{artifact.illustration&&<img className="document-illustration" src={assetUrl(artifact.illustration)} alt={artifact.title[lang]}/>} {artifact.lines.map(({label,text},i)=><div className="document-line" key={i}>{label&&<small>{label[lang]}</small>}<span>{text[lang]}</span></div>)}{artifact.stamp&&<span className="document-stamp">{artifact.stamp[lang]}</span>}</figure>;
 if(artifact.type==='trace')return <figure className="clue-artifact trace-artifact"><span aria-hidden="true" className={'trace-sample '+artifact.material}>{artifact.material==='feather'?'🪶':'🪨'}</span><figcaption>{artifact.caption[lang]}</figcaption></figure>;
 const place=world.places.find(p=>p.id===artifact.place),resident=world.residents.find(n=>n.id===artifact.resident);
 if(!place||!resident)return null;
 return <figure className="clue-artifact photo-artifact"><div className="evidence-photo"><img className="photo-scene" src={assetUrl(place.background)} alt=""/><img className={'photo-subject'+(artifact.silhouette?' silhouette':'')} src={assetUrl(resident.sprite)} alt={artifact.silhouette?t('Silhouette de témoin','Witness silhouette'):resident.name[lang]}/>{artifact.treasure&&<img className="photo-object" src={assetUrl(artifact.treasure.image)} alt={artifact.treasure.name}/>} {artifact.object==='pickle'&&<img className="photo-object" src={assetUrl('/assets/items/treasures/golden-pickle.webp')} alt="Golden Pickle"/>}<span className="photo-dateline">{artifact.date[lang]}</span></div><figcaption>{artifact.caption[lang]} · {t('Reconstitution','Reconstruction')}</figcaption></figure>;
}
