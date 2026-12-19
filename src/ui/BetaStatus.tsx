import type {Language} from '../world/model';
import type {BetaState} from './useBeta';
export function BetaStatus({beta,lang,details=false}:{beta:BetaState;lang:Language;details?:boolean}){
 const t=(fr:string,en:string)=>lang==='fr'?fr:en;
 const label={development:t('Mode développement · sans installation','Development mode · not installable'),insecure:t('HTTPS requis pour installer le jeu','HTTPS required to install the game'),preparing:t('Téléchargement du monde hors ligne…','Downloading the offline world…'),ready:t('Monde disponible hors ligne','World available offline'),failed:t('Téléchargement hors ligne incomplet','Offline download incomplete')}[beta.status];
 return <div className="beta-status"><p className={beta.status==='ready'?'beta-ready':''} role="status">{beta.status==='ready'?'✓ ':beta.status==='preparing'?'⌛ ':''}{label}</p>
 {beta.status==='preparing'&&<small>{t('Premier téléchargement volumineux : garde le jeu ouvert en Wi-Fi. Tu peux déjà jouer.','Large first download: keep the game open on Wi-Fi. You can already play.')}</small>}
 {beta.status==='failed'&&<button className="primary" onClick={()=>location.reload()}>{t('Réessayer','Retry')}</button>}
 {beta.status==='ready'&&!beta.installed&&(beta.canInstall?<button className="primary" onClick={()=>void beta.install()}>{t('Installer ZDA','Install ZDA')}</button>:<small>{t('Menu du navigateur → Ajouter à l’écran d’accueil / Installer. Sur iPhone : Safari → Partager.','Browser menu → Add to Home Screen / Install. On iPhone: Safari → Share.')}</small>)}
 {beta.update&&<button className="primary" onClick={beta.applyUpdate}>{t('Installer la mise à jour','Install update')}</button>}
 {details&&beta.installed&&<small>{t('Application installée','App installed')}</small>}</div>;
}
