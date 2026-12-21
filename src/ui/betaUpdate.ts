export const AUTO_UPDATE_KEY='zda.beta-auto-update',UPDATE_CHECK_MS=12000,UPDATE_ACTIVATE_MS=15000;
export type UpdatePhase='checking'|'downloading'|'applying';
export type CheckResult='current'|'unavailable'|'deferred'|null;
export function readAutoUpdate(storage:Pick<Storage,'getItem'>):boolean{try{return storage.getItem(AUTO_UPDATE_KEY)!=='off'}catch{return true}}
export function autoCheckAtLaunch({enabled,installed,controlled,production,secure}:{enabled:boolean;installed:boolean;controlled:boolean;production:boolean;secure:boolean}):boolean{return enabled&&installed&&controlled&&production&&secure}


export const canDownloadLatest=(installed:string,server:string|null,ready:boolean,busy:boolean)=>ready&&!busy&&!!server&&server!==installed;
