import type {ClueSpec,Analysis} from './dossier';
import type {Copy,CityId,NpcId,ObjectId} from '../world/model';
export type Evidence='photo'|'witness'|'treasure';
export type Difficulty='junior'|'expert';
export type ItemTask={title:Copy;description:Copy;items:string[];produces?:string};
export type DialogueRule={id:string;question:Copy;answer:Copy;requires?:Evidence;grants?:Evidence;gift?:string;clue?:boolean;clueSpec?:ClueSpec;requiresClues?:string[];potentialUntil?:string[];earlyReview?:string;confrontWith?:string[];cost?:number;minTrust?:number;trustDelta?:number;task?:ItemTask;requiresItem?:string};
export type SearchRule={result:Copy;grants?:Evidence;requiresEvidence?:Evidence;requiresClues?:string[];potentialUntil?:string[];earlyReview?:string;clueSpec?:ClueSpec};
export type EliminationMission={title:Copy;openingClue:string;candidates:{resident:NpcId;alibiClue?:string}[];conclusion:{id:string;title:Copy;text:Copy}};
export type CaseDefinition={id:string;pacing?:{minDiscoveries:number;maxEarlyRatio:number};title:Copy;briefing:Copy;debrief?:Copy;treasure:{name:string;image:string};startCity:CityId;date?:Copy;safeInventory?:boolean;parallelLeads?:{openingClue:string;title:Copy;leads:{entry:string;label:Copy}[]};elimination?:EliminationMission;autoDeduction?:boolean;itemSources?:Record<ObjectId,string>;opening?:{id:string;place:string;title:Copy;text:Copy};arrestClues?:string[];trailHints?:{entry:string;text:Copy;skipIf?:string[]}[];initialItems?:Record<string,number>;culprit:NpcId;dialogues:Record<NpcId,DialogueRule[]>;searches:Record<ObjectId,SearchRule>;requirements:Record<Difficulty,Evidence[]>;arrestEvidence:Record<Difficulty,Evidence[]>;budgets:Record<Difficulty,number>;hints:{needs:Evidence|'arrived'|'arrested';text:Copy}[];admission:Copy;analyses?:Partial<Record<Evidence,Analysis>>};

