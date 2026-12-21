// Optional legacy story provider. No authored case or mission rule depends on this module.
// Turning this off hides new Surprise cases; old codes/saves still resolve for compatibility.
import {generateCase} from './generator';
import {parseCaseCode} from './caseCodes';
import type {World} from '../world/model';
export const ENABLE_NEW_PROCEDURAL_CASES=true;
export function resolveProceduralCase(world:World,id:string){
 const seed=parseCaseCode(id);
 return seed===null?null:generateCase(world,seed,Number(id.trim()[3]));
}
