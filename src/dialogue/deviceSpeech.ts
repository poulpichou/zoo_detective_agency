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
const accent=(v:SpeechSynthesisVoice)=>v.lang.toLowerCase().replace('_','-');
const mainEnglish=(v:SpeechSynthesisVoice)=>['en-us','en-gb'].includes(accent(v));
const preferredPool=(pool:SpeechSynthesisVoice[],language:Language)=>language==='en'&&pool.some(mainEnglish)?pool.filter(mainEnglish):pool;
// Web Speech exposes names, not gender; prefer known masculine voice names without guessing opaque IDs.
const masculine=(v:SpeechSynthesisVoice)=>/(?<!fe)\bmale\b|\b(daniel|george|arthur|oliver|ryan|james|guy|david|mark|aaron|alex|fred|tom|lee|thomas|henri|paul|nicolas|daniel|louis|remy|rémy)\b/i.test(v.name+' '+v.voiceURI);
const feminine=(v:SpeechSynthesisVoice)=>/\bfemale\b|\b(samantha|zira|jenny|susan|karen|moira|tessa|hazel|sonia|libby|emma|allison|ava|serena|amelie|amélie|audrey|julie|denise|virginie)\b/i.test(v.name+' '+v.voiceURI);
export function voiceProfile(voices:readonly SpeechSynthesisVoice[],speakerId:string,language:Language){
 const pool=localVoices(voices,language),n=hash(speakerId);
 if(!pool.length)return null;
 const main=preferredPool(pool,language);
 const detectiveVoice=main.find(v=>v.default)||main[0];
 if(speakerId==='chief-baxter'){const male=main.filter(masculine),unknown=main.filter(v=>!feminine(v)),choices=male.length?male:unknown.length?unknown:main;return {voice:choices.find(v=>accent(v)==='en-gb')||choices[0],pitch:.88,rate:1.03};}
 if(speakerId==='detective')return {voice:detectiveVoice,pitch:1.16,rate:1.02};
 // Most English residents use UK/US; smaller groups use other installed accents.
 const other=pool.filter(v=>!main.includes(v)),accentPool=other.length&&n%10===0?other:main;
 const voice=accentPool[(n>>>8)%accentPool.length];
 if(language==='en'){const preferred=[{pitch:1.40,rate:1.12},{pitch:1.28,rate:1.18},{pitch:1.40,rate:1.08},{pitch:1.28,rate:1.14},{pitch:1.13,rate:.98},{pitch:1.08,rate:1.06}];const picked=preferred[(n>>>5)%preferred.length];return {voice,...picked}}
 const pitches=[.88,.83,1.10,1.32,1.39,1.43,1.47],rates=[.96,1.00,1.04,1.08,1.12];
 return {voice,pitch:pitches[(n>>>5)%pitches.length],rate:rates[(n>>>16)%rates.length]};
}
export type Audition={id:string;name:string;voice:SpeechSynthesisVoice;pitch:number;rate:number;style:string};
const styles=[{style:'natural',pitch:1.08,rate:1.10},{style:'warm',pitch:1.20,rate:1.06},{style:'young',pitch:1.40,rate:1.12},{style:'calm',pitch:.92,rate:.90},{style:'deep',pitch:.78,rate:1.02},{style:'lively',pitch:1.28,rate:1.25}];
const englishExtra=[{style:'bright',pitch:1.34,rate:1.02},{style:'gentle',pitch:1.06,rate:.92},{style:'storyteller',pitch:1.13,rate:.87},{style:'cheerful',pitch:1.24,rate:1.09},{style:'professor',pitch:.87,rate:1.02},{style:'sprightly',pitch:1.48,rate:1.06}];
export function auditions(voices:readonly SpeechSynthesisVoice[],lang:Language):Audition[]{return localVoices(voices,lang).flatMap(voice=>(lang==='en'&&mainEnglish(voice)?[...styles.filter(s=>s.style!=='deep'),...englishExtra]:lang==='en'&&accent(voice)==='en-au'?styles.filter(s=>!['deep','calm'].includes(s.style)):styles).map(s=>({...s,voice,name:voice.name,id:voice.voiceURI+'|'+s.style})))}
type VoicePreferences={narrator?:string;chief?:string;characters?:string[]};
const voiceKey=(lang:Language)=>'zda.voice.profiles.'+lang;
export function readVoicePreferences(lang:Language):VoicePreferences{try{const p=JSON.parse(localStorage.getItem(voiceKey(lang))||'{}');return {chief:typeof p.chief==='string'?p.chief:undefined,narrator:typeof p.narrator==='string'?p.narrator:undefined,characters:Array.isArray(p.characters)?p.characters.filter((v:unknown)=>typeof v==='string'):undefined}}catch{return {}}}
export function writeVoicePreferences(lang:Language,p:VoicePreferences){try{localStorage.setItem(voiceKey(lang),JSON.stringify(p))}catch{}}
export const SYSTEM_VOICE_KEY='zda.speech.system';
export type SpeechStatus={phase:'idle'|'queued'|'speaking'|'completed'|'error'|'timeout'|'unavailable'|'cancelled';voice?:string;error?:string};
type SpeechPort=Pick<SpeechSynthesis,'getVoices'|'speak'|'cancel'|'addEventListener'|'removeEventListener'>&Partial<Pick<SpeechSynthesis,'resume'>>;
const systemPreference=()=>{try{return localStorage.getItem(SYSTEM_VOICE_KEY)==='true'}catch{return false}};

export class DeviceSpeech implements SpeechOutput{
 private pending=new Set<()=>void>();
 private listeners=new Set<()=>void>();
 private system=systemPreference();
 private status:SpeechStatus={phase:'idle'};
 constructor(private readonly synth:SpeechPort|null,private readonly makeUtterance:((text:string)=>SpeechSynthesisUtterance)|null){}
 private voices(){try{return this.synth?.getVoices()||[]}catch{return []}}
 private notify(){for(const callback of this.listeners)callback()}
 private report(status:SpeechStatus){this.status=status;this.notify()}
 options(language:Language){return auditions(this.voices(),language)}
 preview(line:SpeechLine,id:string){this.stop();return this.speak(line,id,false)}
 voiceCount(language:Language):number{return this.makeUtterance?localVoices(this.voices(),language).length:0}
 available(language:Language):boolean{return this.supported()&&(this.system||this.voiceCount(language)>0)}
 supported():boolean{return !!(this.synth&&this.makeUtterance)}
 diagnostics(language:Language){const voices=this.voices();return {supported:this.supported(),total:voices.length,matching:voices.filter(v=>languageOf(v.lang)===language).length,local:this.voiceCount(language),system:this.system,status:this.status}}
 useSystemVoice(enabled:boolean){if(this.system===enabled)return;this.stop();this.system=enabled;try{localStorage.setItem(SYSTEM_VOICE_KEY,String(enabled))}catch{}this.notify()}
 subscribe(callback:()=>void):()=>void{
  this.listeners.add(callback);this.synth?.addEventListener('voiceschanged',callback);
  return ()=>{this.listeners.delete(callback);this.synth?.removeEventListener('voiceschanged',callback)};
 }
 testVoice(language:Language,system:boolean){this.stop();return this.speak({id:'speech-test',speakerId:'detective',language,text:language==='fr'?'Bonjour détective ! Est-ce que tu m’entends ?':'Hello detective! Can you hear me?'},undefined,system,true)}
 speak(line:SpeechLine,previewId?:string,system=this.system,test=false):Promise<void>{
  const options=this.options(line.language),prefs=readVoicePreferences(line.language),pool=options.filter(o=>prefs.characters?.includes(o.id));
  const preferred=pool.filter(o=>line.language!=='en'||mainEnglish(o.voice)),other=pool.filter(o=>!preferred.includes(o)),n=hash(line.speakerId),residentPool=preferred.length?(other.length&&n%10===0?other:preferred):pool;
  const selected=previewId?options.find(o=>o.id===previewId):line.speakerId==='chief-baxter'?options.find(o=>o.id===prefs.chief&& (line.language!=='en'||mainEnglish(o.voice))):line.speakerId==='detective'?options.find(o=>o.id===prefs.narrator):residentPool.length?residentPool[n%residentPool.length]:undefined;
  const profile=selected||voiceProfile(this.voices(),line.speakerId,line.language);
  if(!line.text.trim())return Promise.resolve();
  if(!this.synth||!this.makeUtterance||(!system&&!profile)){this.report({phase:'unavailable',error:this.supported()?'no-local-voice':'unsupported'});return Promise.resolve()}
  const voice=system?'system-default':profile!.voice.name;
  return new Promise(resolve=>{
   let u:SpeechSynthesisUtterance|undefined,timer:ReturnType<typeof setTimeout>|undefined;
   let finished=false;
   const finish=(status?:SpeechStatus)=>{
    if(finished)return;finished=true;this.pending.delete(cancel);if(timer!==undefined)clearTimeout(timer);
    if(u){u.onstart=null;u.onend=null;u.onerror=null}
    if(status)this.report(status);resolve();
   };
   const cancel=()=>finish();this.pending.add(cancel);
   try{
    u=this.makeUtterance!(line.text);
    if(system){u.lang=line.language==='fr'?'fr-FR':'en-GB';u.pitch=1;u.rate=1}
    else{u.voice=profile!.voice;u.lang=profile!.voice.lang;u.pitch=profile!.pitch;u.rate=profile!.rate}
    u.volume=1;
    u.onstart=()=>{this.report({phase:'speaking',voice})};
    u.onend=()=>finish({phase:'completed',voice});
    u.onerror=e=>finish({phase:'error',voice,error:e.error||'unknown'});
    if(test)timer=setTimeout(()=>{finish({phase:'timeout',voice,error:'no-completion'});try{this.synth?.cancel()}catch{}},12000);
    this.report({phase:'queued',voice});this.synth!.speak(u);this.synth!.resume?.();
   }catch(e){finish({phase:'error',voice,error:e instanceof Error?e.message:'unknown'})}
  });
 }
 // Queue all lines synchronously during the user's gesture; the device plays them in order.
 play(lines:readonly SpeechLine[]):void{this.stop();for(const line of lines)void this.speak(line)}
 stop():void{const hadPending=this.pending.size>0;for(const finish of this.pending)finish();this.pending.clear();try{this.synth?.cancel()}catch{/* Silent fallback. */}if(hadPending)this.report({phase:'cancelled'})}
}
export function createDeviceSpeech():DeviceSpeech{
 try{return new DeviceSpeech(window.speechSynthesis??null,typeof SpeechSynthesisUtterance==='function'?text=>new SpeechSynthesisUtterance(text):null)}catch{return new DeviceSpeech(null,null)}
}

