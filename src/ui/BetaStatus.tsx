import type {Language} from '../world/model';
import type {BetaState} from './useBeta';
import type {UpdatePhase} from './betaUpdate';
import {assetUrl} from './assetUrl';
import {immersiveLandscape} from './landscape';
import {RELEASE} from '../release';
import {useEffect,useState} from 'react';
export function BetaStatus({beta,lang,details=false}:{beta:BetaState;lang:Language;details?:boolean}){
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const [serverRelease,setServerRelease]=useState<string|null>(null);
 useEffect(()=>{if(!details)return;let cancelled=false;const controller=new AbortController();
  const refresh=()=>fetch(new URL('build-info.json',document.baseURI),{cache:'no-store',signal:controller.signal}).then(r=>r.ok?r.json():null).then(value=>{if(!cancelled)setServerRelease(typeof value?.version==='string'?value.version:null)}).catch(()=>{if(!cancelled)setServerRelease(null)});
  void refresh();const interval=window.setInterval(refresh,15000);return()=>{cancelled=true;controller.abort();clearInterval(interval)}
 },[details,beta.checkResult]);
 const label={development:t('Mode développement · sans installation','Development mode · not installable'),insecure:t('HTTPS requis pour installer le jeu','HTTPS required to install the game'),preparing:t('Téléchargement du monde hors ligne…','Downloading the offline world…'),ready:t('Monde disponible hors ligne','World available offline'),failed:t('Téléchargement hors ligne incomplet','Offline download incomplete')}[beta.status];
 return <div className="beta-status"><p className={beta.status==='ready'?'beta-ready':''} role="status">{beta.status==='ready'?'✓ ':beta.status==='preparing'?'⌛ ':''}{label}</p>
 {beta.status==='preparing'&&<small>{t('Premier téléchargement volumineux : garde le jeu ouvert en Wi-Fi. Tu peux déjà jouer.','Large first download: keep the game open on Wi-Fi. You can already play.')}</small>}
 {beta.status==='failed'&&<button className="primary" onClick={()=>location.reload()}>{t('Réessayer','Retry')}</button>}
 {beta.status==='ready'&&!beta.installed&&(beta.canInstall?<button className="primary" onClick={()=>void beta.install()}>{t('Installer ZDA','Install ZDA')}</button>:<small>{t('Menu du navigateur → Ajouter à l’écran d’accueil / Installer. Sur iPhone : Safari → Partager.','Browser menu → Add to Home Screen / Install. On iPhone: Safari → Share.')}</small>)}
 {beta.update&&<button className="primary" onClick={beta.applyUpdate}>{t('Installer la mise à jour','Install update')}</button>}
 {details&&<small>{t("Version utilisée","Running version")} : {RELEASE} · {t("Serveur","Server")} : {serverRelease??"—"}</small>}
 {details&&beta.installed&&<small>{t('Application installée','App installed')}</small>}
 {details&&<button onClick={()=>void immersiveLandscape()}>{t('Plein écran · paysage','Full screen · landscape')}</button>}
 {details&&beta.status==='ready'&&<div className="beta-update-settings"><label><input type="checkbox" checked={beta.autoUpdate} onChange={e=>beta.changeAutoUpdate(e.target.checked)}/> {t('Mode beta : mises à jour au lancement','Beta mode: updates on launch')}</label><button onClick={beta.checkUpdate}>{t('Vérifier et relancer si nécessaire','Check and restart if needed')}</button>{beta.checkResult&&<small role="status">{{current:t('Jeu à jour.','Game is up to date.'),unavailable:t('Serveur indisponible. La version locale reste jouable.','Server unavailable. The local version remains playable.'),deferred:t('Vérification différée. Réessaie plus tard.','Check deferred. Try again later.')}[beta.checkResult]}</small>}</div>}</div>;
}

export function UpdateGate({phase,lang}:{phase:UpdatePhase;lang:Language}){
 const fr=lang==='fr',labels={checking:fr?'Recherche de mise à jour…':'Checking for updates…',downloading:fr?'Téléchargement de la mise à jour…':'Downloading update…',applying:fr?'Redémarrage du jeu…':'Restarting game…'};
 return <section className="landscape-gate update-gate" role="status"><img src={assetUrl('/icons/raccoon-192.png')} alt=""/><strong>Zoo Detective Agency</strong><p>{labels[phase]}</p><span className="beta-spinner" aria-hidden="true"/></section>;
}
