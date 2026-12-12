import {goldenPickle} from './goldenPickle';
import {generateCase,parseCaseCode} from './generator';
import {world} from '../world/content';
export const activeCase=goldenPickle;
export function resolveCase(id:string){if(id===goldenPickle.id)return goldenPickle;const seed=parseCaseCode(id);return seed===null?null:generateCase(world,seed,Number(id.trim()[3]));}
