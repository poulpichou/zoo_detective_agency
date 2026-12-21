import type {Language} from '../world/model';
import type {SpeechLine,SpeechOutput} from './contracts';
export const SPEECH_KEY='zda.speech.enabled';
type VoiceStorage=Pick<Storage,'getItem'|'setItem'>;
export function readSpeechEnabled(storage:VoiceStorage):boolean{try{return storage.getItem(SPEECH_KEY)!=='false'}catch{return true}}
export function writeSpeechEnabled(storage:VoiceStorage,enabled:boolean):void{try{storage.setItem(SPEECH_KEY,String(enabled))}catch{/* Audio is optional. */}}
export function loadSpeechEnabled():boolean{try{return readSpeechEnabled(localStorage)}catch{return true}}
export function saveSpeechEnabled(enabled:boolean):void{try{writeSpeechEnabled(localStorage,enabled)}catch{/* Audio is optional. */}}
const languageOf=(lang:string)=>lang.toLowerCase().split(/[-_]/)[0];
const hash=(id:string)=>{let n=2166136261;for(let i=0;i<id.length;i++)n=Math.imul(n^id.charCodeAt(i),16777619);return n>>>0};
export function localVoices(voices:readonly SpeechSynthesisVoice[],language:Language):SpeechSynthesisVoice[]{
 return voices.filter(v=>v.localService&&languageOf(v.lang)===language).sort((a,b)=>a.voiceURI.localeCompare(b.voiceURI)||a.name.localeCompare(b.name));
}
export function voiceProfile(voices:readonly SpeechSynthesisVoice[],speakerId:string,language:Language){
 const pool=localVoices(voices,language),n=hash(speakerId);
 if(!pool.length)return null;
 // Keep the detective steady; use different local voices and stronger but intelligible profiles for residents.
 const detectiveVoice=pool.find(v=>v.default)||pool[0];
 if(speakerId==='detective')return {voice:detectiveVoice,pitch:1.20,rate:1.12};
 const pitches=[0.70,0.80,0.90,1.15,1.28,1.42,1.55],rates=[1.02,1.08,1.14,1.20,1.26];
 return {voice:pool[(n>>>8)%pool.length],pitch:pitches[(n>>>5)%pitches.length],rate:rates[(n>>>16)%rates.length]};
}
export type Audition={id:string;name:string;voice:SpeechSynthesisVoice;pitch:number;rate:number;style:string};
const styles=[{style:'natural',pitch:1.08,rate:1.10},{style:'warm',pitch:1.20,rate:1.06},{style:'young',pitch:1.40,rate:1.12},{style:'calm',pitch:.92,rate:.90},{style:'deep',pitch:.78,rate:1.02},{style:'lively',pitch:1.28,rate:1.25}];
export function auditions(voices:readonly SpeechSynthesisVoice[],lang:Language):Audition[]{return localVoices(voices,lang).flatMap(voice=>styles.map(s=>({...s,voice,name:voice.name,id:voice.voiceURI+'|'+s.style})))}
type VoicePreferences={narrator?:string;characters?:string[]};
const voiceKey=(lang:Language)=>'zda.voice.profiles.'+lang;
export function readVoicePreferences(lang:Language):VoicePreferences{try{const p=JSON.parse(localStorage.getItem(voiceKey(lang))||'{}');return {narrator:typeof p.narrator==='string'?p.narrator:undefined,characters:Array.isArray(p.characters)?p.characters.filter((v:unknown)=>typeof v==='string'):undefined}}catch{return {}}}
export function writeVoicePreferences(lang:Language,p:VoicePreferences){try{localStorage.setItem(voiceKey(lang),JSON.stringify(p))}catch{}}
type SpeechPort=Pick<SpeechSynthesis,'getVoices'|'speak'|'cancel'|'addEventListener'|'removeEventListener'>;
export class DeviceSpeech implements SpeechOutput{
 private pending=new Set<()=>void>();
 constructor(private readonly synth:SpeechPort|null,private readonly makeUtterance:((text:string)=>SpeechSynthesisUtterance)|null){}
 private voices(){try{return this.synth?.getVoices()||[]}catch{return []}}
 options(language:Language){return auditions(this.voices(),language)}
 preview(line:SpeechLine,id:string){this.stop();return this.speak(line,id)}
 voiceCount(language:Language):number{return this.makeUtterance?localVoices(this.voices(),language).length:0}
 available(language:Language):boolean{return this.voiceCount(language)>0}
 subscribe(callback:()=>void):()=>void{
  this.synth?.addEventListener('voiceschanged',callback);return ()=>this.synth?.removeEventListener('voiceschanged',callback);
 }
 speak(line:SpeechLine,previewId?:string):Promise<void>{
  const options=this.options(line.language),prefs=readVoicePreferences(line.language),pool=options.filter(o=>prefs.characters?.includes(o.id));
  const selected=previewId?options.find(o=>o.id===previewId):line.speakerId==='detective'?options.find(o=>o.id===prefs.narrator):pool.length?pool[hash(line.speakerId)%pool.length]:undefined;
  const profile=selected||voiceProfile(this.voices(),line.speakerId,line.language);
  if(!this.synth||!this.makeUtterance||!profile||!line.text.trim())return Promise.resolve();
  return new Promise(resolve=>{
   const finish=()=>{this.pending.delete(finish);resolve()};this.pending.add(finish);
   try{
    const u=this.makeUtterance!(line.text);u.voice=profile.voice;u.lang=profile.voice.lang;u.pitch=profile.pitch;u.rate=profile.rate;
    u.onend=finish;u.onerror=finish;this.synth!.speak(u);
   }catch{finish()}
  });
 }
 // Queue all lines synchronously during the user's gesture; the device plays them in order.
 play(lines:readonly SpeechLine[]):void{this.stop();for(const line of lines)void this.speak(line)}
 stop():void{try{this.synth?.cancel()}catch{/* Silent fallback. */}for(const finish of this.pending)finish();this.pending.clear()}
}
export function createDeviceSpeech():DeviceSpeech{
 try{return new DeviceSpeech(window.speechSynthesis??null,typeof SpeechSynthesisUtterance==='function'?text=>new SpeechSynthesisUtterance(text):null)}catch{return new DeviceSpeech(null,null)}
}
