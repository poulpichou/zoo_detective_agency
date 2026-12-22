import {expect,test,vi} from 'vitest';
import {DeviceSpeech,localVoices,voiceProfile,readSpeechEnabled,writeSpeechEnabled} from './deviceSpeech';
import type {SpeechLine} from './contracts';
const voice=(name:string,lang:string,localService=true):SpeechSynthesisVoice=>({name,voiceURI:name,lang,localService,default:false});
const voices=[voice('FR B','fr-CH'),voice('FR A','fr-FR'),voice('Online French','fr-FR',false),voice('English','en-GB')];
const line=(speakerId='morris',language:'fr'|'en'='fr'):SpeechLine=>({id:speakerId,speakerId,language,text:'Hello!'});
test('only explicitly local voices in the current language are eligible',()=>{
 expect(localVoices(voices,'fr').map(v=>v.name)).toEqual(['FR A','FR B']);
 expect(localVoices(voices,'en').map(v=>v.name)).toEqual(['English']);
 expect(voiceProfile([voices[2]],'morris','fr')).toBeNull();
 expect(voiceProfile(voices,'morris','fr')).toEqual(voiceProfile([...voices].reverse(),'morris','fr'));
 expect(voiceProfile(voices,'detective','fr')).not.toEqual(voiceProfile(voices,'morris','fr'));
});
test('speech queues visible lines synchronously, uses language voice, and can be cancelled',async()=>{
 const queued:SpeechSynthesisUtterance[]=[],events:string[]=[];
 const speech=new DeviceSpeech({getVoices:()=>voices,speak:u=>{events.push('speak');queued.push(u)},cancel:()=>events.push('cancel'),addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
 speech.play([line('detective'),line('morris')]);expect(events).toEqual(['cancel','speak','speak']);
 expect(queued.map(u=>u.voice?.localService)).toEqual([true,true]);
 expect(queued.map(u=>u.lang.startsWith('fr'))).toEqual([true,true]);
 const pending=speech.speak(line('morris','en'));expect(queued.at(-1)?.lang).toBe('en-GB');
 speech.stop();await pending;expect(events.at(-1)).toBe('cancel');
});
test('unsupported, no local voices and errors fall back silently',async()=>{
 const silent=new DeviceSpeech(null,null);expect(silent.available('fr')).toBe(false);await silent.speak(line());silent.stop();
 let spoke=false;const noLocal=new DeviceSpeech({getVoices:()=>[voices[2]],speak:()=>{spoke=true},cancel:()=>{},addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
 expect(noLocal.available('fr')).toBe(false);await noLocal.speak(line());expect(spoke).toBe(false);
});
test('speech preference is enabled by default and persisted independently of case saves',()=>{
 const store=new Map<string,string>(),storage={getItem:(k:string)=>store.get(k)||null,setItem:(k:string,v:string)=>{store.set(k,v)}};
 expect(readSpeechEnabled(storage)).toBe(true);writeSpeechEnabled(storage,false);expect(readSpeechEnabled(storage)).toBe(false);writeSpeechEnabled(storage,true);expect(readSpeechEnabled(storage)).toBe(true);
});
test('even one installed voice has a faster detective and varied resident pitches and tempos',()=>{
 const one=[voice('Local','fr-FR')],detective=voiceProfile(one,'detective','fr')!;
 const residents=['morris','timus','pip','chief-baxter','rocky','dr-rosie','woody'].map(id=>voiceProfile(one,id,'fr')!);
 expect(detective.rate).toBeGreaterThan(1);
 expect(residents.every(p=>p.rate>=.85&&p.voice===one[0])).toBe(true);
 expect(new Set(residents.map(p=>p.pitch)).size).toBeGreaterThanOrEqual(4);
 expect(new Set(residents.map(p=>p.rate)).size).toBeGreaterThanOrEqual(3);
 expect(Math.max(...residents.map(p=>p.pitch))-Math.min(...residents.map(p=>p.pitch))).toBeGreaterThan(0.4);
});
test('audition bank offers distinct local profiles and previews selected rate and pitch',async()=>{
 const queued:SpeechSynthesisUtterance[]=[];
 const speech=new DeviceSpeech({getVoices:()=>voices,speak:u=>queued.push(u),cancel:()=>{},addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
 const options=speech.options('fr');expect(options).toHaveLength(12);expect(new Set(options.map(o=>o.pitch)).size).toBe(6);
 const young=options.find(o=>o.style==='young')!;const done=speech.preview(line('detective'),young.id);expect(queued.at(-1)?.pitch).toBe(young.pitch);expect(queued.at(-1)?.voice).toBe(young.voice);speech.stop();await done;
});
test('Baxter prioritizes British/US accents and natural speech; English auditions offer more profiles',async()=>{
 const en=[voice('UK','en-GB'),voice('US','en-US'),voice('India','en-IN'),voice('Australia','en-AU'),voice('Nigeria','en-NG')];
 const queued:SpeechSynthesisUtterance[]=[];
 const speech=new DeviceSpeech({getVoices:()=>en,speak:u=>queued.push(u),cancel:()=>{},addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
 const chief=voiceProfile(en,'chief-baxter','en')!;expect(chief.voice.lang).toBe('en-GB');expect(chief.rate).toBeGreaterThanOrEqual(1);
 const done=speech.speak(line('chief-baxter','en'));expect(queued[0].volume).toBe(1);expect(queued[0].rate).toBe(chief.rate);speech.stop();await done;
 expect(speech.options('en').filter(o=>o.voice.lang==='en-GB').length).toBeGreaterThan(6);
 const profiles=Array.from({length:200},(_,i)=>voiceProfile(en,'npc'+i,'en')!);
 expect(profiles.filter(p=>['en-GB','en-US'].includes(p.voice.lang)).length).toBeGreaterThan(150);
});


test('Baxter chooses a known masculine US voice rather than a British female voice',()=>{const en=[voice('Google UK English Female','en-GB'),voice('Microsoft David','en-US'),voice('Indian Male','en-IN')];expect(voiceProfile(en,'chief-baxter','en')?.voice.name).toBe('Microsoft David');expect(voiceProfile([voice('Thomas','fr-FR'),voice('Audrey','fr-FR')],'chief-baxter','fr')?.voice.name).toBe('Thomas');});

test('Android-style empty or remote-only voice lists can use an explicit system voice without changing local-only default',async()=>{
 const queued:SpeechSynthesisUtterance[]=[],events:string[]=[];
 const speech=new DeviceSpeech({getVoices:()=>[voices[2]],speak:u=>queued.push(u),cancel:()=>{},resume:()=>events.push('resume'),addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
 expect(speech.diagnostics('fr')).toMatchObject({supported:true,total:1,matching:1,local:0,system:false});
 await speech.speak(line());expect(queued).toHaveLength(0);expect(speech.diagnostics('fr').status.error).toBe('no-local-voice');
 const sample=speech.testVoice('fr',true);expect(queued[0].voice).toBeUndefined();expect(queued[0].lang).toBe('fr-FR');expect(events).toEqual(['resume']);
 queued[0].onstart?.({} as SpeechSynthesisEvent);expect(speech.diagnostics('fr').status.phase).toBe('speaking');
 queued[0].onend?.({} as SpeechSynthesisEvent);await sample;expect(speech.diagnostics('fr').status.phase).toBe('completed');
 expect(speech.available('fr')).toBe(false);speech.useSystemVoice(true);expect(speech.available('fr')).toBe(true);
 const done=speech.speak(line());expect(queued[1].voice).toBeUndefined();queued[1].onerror?.({error:'synthesis-failed'} as SpeechSynthesisErrorEvent);await done;
 expect(speech.diagnostics('fr').status).toEqual({phase:'error',voice:'system-default',error:'synthesis-failed'});
 speech.useSystemVoice(false);expect(speech.available('fr')).toBe(false);
});
test('diagnostic detects stalled audio and cancels without hanging',async()=>{
 vi.useFakeTimers();
 try{
  const cancel=vi.fn(),speech=new DeviceSpeech({getVoices:()=>[],speak:()=>{},cancel,addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
  const done=speech.testVoice('en',true);expect(speech.diagnostics('en').status.phase).toBe('queued');
  await vi.advanceTimersByTimeAsync(12000);await done;expect(speech.diagnostics('en').status.phase).toBe('timeout');expect(cancel).toHaveBeenCalledTimes(2);
 }finally{vi.useRealTimers()}
});
test('system preference never forces the local diagnostic onto a remote voice',async()=>{
 const queued:SpeechSynthesisUtterance[]=[],speech=new DeviceSpeech({getVoices:()=>voices,speak:u=>queued.push(u),cancel:()=>{},addEventListener:()=>{},removeEventListener:()=>{}},text=>({text} as SpeechSynthesisUtterance));
 speech.useSystemVoice(true);const sample=speech.testVoice('fr',false);expect(queued[0].voice?.localService).toBe(true);speech.stop();await sample;expect(speech.diagnostics('fr').status.phase).toBe('cancelled');
});
