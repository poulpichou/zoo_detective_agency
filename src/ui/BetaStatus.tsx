import type {Language} from '../world/model';
import type {BetaState} from './useBeta';
import type {UpdatePhase} from './betaUpdate';
import {assetUrl} from './assetUrl';
import {RELEASE} from '../release';
import {useEffect,useState} from 'react';
import {canDownloadLatest} from './betaUpdate';
export function BetaStatus({beta,lang,details=false}:{beta:BetaState;lang:Language;details?:boolean}){
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const [serverRelease,setServerRelease]=useState<string|null>(null);
 useEffect(()=>{if(!details)return;let cancelled=false,controller:AbortController|undefined,sequence=0;
  const refresh=()=>{const request=++sequence;controller?.abort();controller=new AbortController();const current=controller,timeout=window.setTimeout(()=>current.abort(),5000);
   fetch(new URL('build-info.json',document.baseURI),{cache:'no-store',signal:current.signal}).then(r=>r.ok?r.json():null).then(value=>{if(!cancelled&&request===sequence)setServerRelease(typeof value?.version==='string'&&value.version.trim()?value.version:null)}).catch(()=>{if(!cancelled&&request===sequence)setServerRelease(null)}).finally(()=>clearTimeout(timeout));};
  const offline=()=>{sequence++;controller?.abort();setServerRelease(null)};
  void refresh();const interval=window.setInterval(refresh,15000);window.addEventListener('online',refresh);window.addEventListener('offline',offline);return()=>{cancelled=true;controller?.abort();clearInterval(interval);window.removeEventListener('online',refresh);window.removeEventListener('offline',offline)}
 },[details,beta.checkResult]);
 const label={development:t('Mode développement · sans installation','Development mode · not installable'),insecure:t('HTTPS requis pour installer le jeu','HTTPS required to install the game'),preparing:t('Téléchargement du monde hors ligne…','Downloading the offline world…'),ready:t('Monde disponible hors ligne','World available offline'),failed:t('Téléchargement hors ligne incomplet','Offline download incomplete')}[beta.status];
 const download=canDownloadLatest(RELEASE,serverRelease,beta.status==='ready',!!beta.phase);
 return <div className={'beta-status '+(details?'beta-details':'beta-compact')}><p className={beta.status==='ready'?'beta-ready':''} role="status">{beta.status==='ready'?'✓ ':beta.status==='preparing'?'⌛ ':''}{label}</p>
 {beta.status==='failed'&&<button onClick={()=>location.reload()}>{t('Réessayer','Retry')}</button>}
 {details&&<><div className="beta-version-row"><div className="beta-versions"><span>{t('Installée','Installed')} : <strong>{RELEASE}</strong></span><span>{t('Serveur','Server')} : <strong>{serverRelease??'—'}</strong></span></div><button disabled={!download} onClick={beta.checkUpdate}>{t('Télécharger','Download latest')}</button></div>
 {beta.status==='ready'&&!beta.installed&&beta.canInstall&&<button onClick={()=>void beta.install()}>{t('Installer ZDA','Install ZDA')}</button>}
 {beta.status==='ready'&&!beta.installed&&!beta.canInstall&&<small>{t('Installer ZDA depuis le menu du navigateur.','Install ZDA from the browser menu.')}</small>}
 {beta.checkResult&&beta.checkResult!=='current'&&<small role="status">{beta.checkResult==='unavailable'?t('Serveur indisponible.','Server unavailable.'):t('Réessaie plus tard.','Try again later.')}</small>}</>}</div>;
}

export function UpdateGate({phase,lang}:{phase:UpdatePhase;lang:Language}){
 const fr=lang==='fr',labels={checking:fr?'Recherche de mise à jour…':'Checking for updates…',downloading:fr?'Téléchargement de la mise à jour…':'Downloading update…',applying:fr?'Redémarrage du jeu…':'Restarting game…'};
 return <section className="landscape-gate update-gate" role="status"><img src={assetUrl('/icons/raccoon-192.png')} alt=""/><strong>Zoo Detective Agency</strong><p>{labels[phase]}</p><span className="beta-spinner" aria-hidden="true"/></section>;
}

