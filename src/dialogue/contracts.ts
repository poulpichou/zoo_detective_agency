import type {Copy,Language,NpcId,PlaceId,CityId} from '../world/model';
import type {Message} from '../engine/game';
// Presentation-only output. A future adapter may speak local audio or device TTS.
export type SpeechLine={id:string;speakerId:string;language:Language;text:string};
export interface SpeechOutput{ speak(line:SpeechLine):Promise<void>; stop():void }
export const silentSpeech:SpeechOutput={async speak(){},stop(){}};
export const speechLine=(message:Message,id:string,language:Language,npc:NpcId):SpeechLine=>({id,speakerId:message.speaker==='npc'?npc:'detective',language,text:message.text[language]});
// Only information already visible to this player/NPC. No culprit, secret route or raw engine state.
export type DialogueContext={language:Language;npc:{id:NpcId;name:Copy;personality:string};city:CityId|null;place:PlaceId|null;history:readonly Message[];briefing:Copy;knownClues:readonly Copy[];inventory:Readonly<Record<string,number>>;visibleChoices:readonly {id:string;question:Copy}[]};
export type ConversationRequest={context:DialogueContext;text:string};
// A future chatbot may propose a legal choice, never grant evidence or alter the game directly.
export type ConversationReply={choiceId:string|null;displayText?:string};
export interface ConversationProvider{respond(request:ConversationRequest):Promise<ConversationReply>}
export function validateReply(reply:ConversationReply,context:DialogueContext):string|null{
 return reply.choiceId!==null&&context.visibleChoices.some(c=>c.id===reply.choiceId)?reply.choiceId:null;
}
