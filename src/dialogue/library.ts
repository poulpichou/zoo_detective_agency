import {stableChoice,moodReply} from './replies';
import {copy,type Copy,type Resident} from '../world/model';
import {itemById,type ItemId} from '../world/items';
import type {DialogueRule} from '../cases/model';
export const personalities=['friendly','curious','shy','grumpy','playful','proud','careful','dreamy'] as const;
export type Personality=typeof personalities[number];
export type Topic='food'|'festival'|'sport'|'travel'|'music'|'invention'|'souvenir'|'favoritePlace'|'weather'|'friends';
export type Profile={personality:Personality;job:Copy;hobby:Copy;home:Copy;likes:ItemId[];dislikes:ItemId[];initialTrust?:number;topics?:Partial<Record<Topic,Copy>>;trade?:{give:ItemId;receive:ItemId};service?:{item:ItemId;request:Copy;thanks:Copy}};
export const questions={
 greeting:copy('Bonjour, détective !','Hello, detective!'),
 seen:copy('Avez-vous vu quelque chose ?','Did you see anything?'),
 look:copy('À quoi ressemblait le suspect ?','What did the suspect look like?'),
 job:copy('Quel est votre métier ?','What do you do?'),
 hobby:copy('Qu’aimez-vous faire ?','What do you like doing?'),
 home:copy('Vous habitez ici ?','Do you live here?'),
 likes:copy('Quel est votre objet préféré ?','What is your favourite item?'),
 day:copy('Comment allez-vous ?','How are you?'),
 gift:copy('Voulez-vous un cornichon ?','Would you like a pickle?'),
 confront:copy('Regardez cette photo !','Look at this photograph!'),
 trade:copy('On fait un échange ?','Shall we trade?'),
 service:copy('Je peux vous aider ?','Can I help you?')
};
export const topicQuestions:Record<Topic,Copy>={food:copy('Quelle est la spécialité locale ?','What is the local speciality?'),festival:copy('Y a-t-il une fête ici ?','Is there a festival here?'),sport:copy('Quel sport aimez-vous ?','What sport do you like?'),travel:copy('Aimez-vous voyager ?','Do you like travelling?'),music:copy('Vous aimez la musique ?','Do you like music?'),invention:copy('Vous aimez les inventions ?','Do you like inventions?'),souvenir:copy('Un souvenir à rapporter ?','Any souvenirs to bring home?'),favoritePlace:copy('Quel est votre endroit préféré ?','Where is your favourite place?'),weather:copy('Il fait toujours ce temps ?','Is the weather always like this?'),friends:copy('Vous connaissez du monde ici ?','Do you know many people here?')};
const moods:Record<Personality,Copy>={
 friendly:copy('Très bien, merci !','Very well, thank you!'),curious:copy('Très bien ! Tu as découvert quelque chose ?','Great! Have you discovered anything?'),shy:copy('Euh… oui, ça va.','Um… yes, I’m fine.'),grumpy:copy('Ça pourrait aller mieux.','Could be better.'),playful:copy('Super ! On joue ?','Great! Shall we play?'),proud:copy('Magnifiquement, évidemment !','Magnificently, of course!'),careful:copy('Tout est en ordre, heureusement.','Everything is in order, thankfully.'),dreamy:copy('Oh ! Je rêvais encore…','Oh! I was daydreaming again…')
};
export const genericRules=(npc:Resident):DialogueRule[]=>{
 const p=npc.profile;
 if(!p)return [];
 const favorite=itemById[p.likes[0]]?.name;
 return [
  {id:'generic:job',question:questions.job,answer:p.job,cost:0},
  {id:'generic:hobby',question:questions.hobby,answer:p.hobby,cost:0},
  {id:'generic:home',question:questions.home,answer:p.home,cost:0},
  {id:'generic:day',question:questions.day,answer:moodReply(npc,moods[p.personality]),cost:0},
  ...Object.entries(p.topics||{}).map(([id,answer])=>({id:'generic:'+id,question:topicQuestions[id as Topic],answer,cost:0})),
  ...(favorite?[{id:'generic:likes',question:questions.likes,answer:stableChoice([copy('J’adore : '+favorite.fr+' !','I love: '+favorite.en+'!'),copy('Mon petit favori ? '+favorite.fr+' !','My little favourite? '+favorite.en+'!'),copy('Je ne me lasse jamais de : '+favorite.fr+'.','I never get tired of '+favorite.en+'.')],npc.id+':likes'),cost:0}]:[])
 ];
};
export function giftReaction(npc:Resident,item:ItemId,attempt=0):{text:Copy;delta:number}{
 const p=npc.profile,key=npc.id+':'+item;
 const likes=[copy('Oh, merci ! C’est exactement ce que j’aime !','Oh, thank you! That is exactly what I love!'),copy('Comment as-tu deviné ? Ça me fait vraiment plaisir.','How did you guess? That really makes me happy.'),copy('Mon préféré ! Je vais le garder précieusement.','My favourite! I’ll treasure it.'),copy('Quelle bonne surprise ! Tu connais mes goûts.','What a lovely surprise! You know my tastes.'),copy('Génial, ça embellit ma journée !','Wonderful, that brightens my day!')];
 const dislikes=[copy('Merci, mais ce n’est pas vraiment mon truc.','Thanks, but it is not really my thing.'),copy('C’est gentil, même si ce n’est pas mon préféré.','That’s kind, even if it isn’t my favourite.'),copy('Oh… je préfère d’autres choses. Merci tout de même.','Oh… I prefer other things. Thank you anyway.')];
 const neutral=[copy('Merci, c’est gentil !','Thank you, that is kind!'),copy('Pour moi ? Quelle attention !','For me? How thoughtful!'),copy('Merci, je trouverai sûrement quoi en faire.','Thanks, I’m sure I’ll find a use for it.'),copy('Oh, je ne m’attendais pas à un cadeau !','Oh, I wasn’t expecting a gift!'),copy('C’est une jolie surprise, merci.','That’s a lovely surprise, thank you.')];
 return p?.likes.includes(item)?{text:stableChoice(likes,key,attempt),delta:2}:p?.dislikes.includes(item)?{text:stableChoice(dislikes,key,attempt),delta:-1}:{text:stableChoice(neutral,key,attempt),delta:1};
}
export const clampTrust=(n:number)=>Math.max(-3,Math.min(5,n));
export const initialTrust=(npc:Resident)=>clampTrust(npc.profile?.initialTrust??0);
