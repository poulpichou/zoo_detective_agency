// Legacy code identity is independent of procedural story generation.
export const LATEST_CASE_VERSION=6;
export const caseCode=(seed:number,version=4)=>'ZDA'+version+'-'+(seed>>>0).toString(16).toUpperCase().padStart(8,'0');
export function parseCaseCode(code:string):number|null{const m=/^ZDA[123456]-([0-9A-F]{8})$/i.exec(code.trim());return m?parseInt(m[1],16):null;}
