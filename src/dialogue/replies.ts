import {copy as c,type Resident,type Copy} from '../world/model';
export function stableChoice<T>(values:readonly T[],id:string,offset=0):T{let h=0;for(const ch of id)h=(Math.imul(h,31)+ch.charCodeAt(0))>>>0;return values[(h+offset)%values.length]}
const alibis=[
 c('J’étais occupé ici. La journée est passée à toute vitesse !','I was busy here. The day flew by!'),
 c('Une journée comme les autres, à vrai dire. J’ai vaqué à mes occupations.','Just an ordinary day, really. I went about my usual business.'),
 c('Je suis resté dans les environs. Pourquoi, il s’est passé quelque chose ?','I stayed around here. Why, did something happen?'),
 c('Je travaillais, comme d’habitude. Je n’ai pas vu le temps passer.','I was working as usual. I lost track of time.'),
 c('Je ne me souviens plus de chaque détail, mais rien ne m’a particulièrement marqué.','I can’t remember every detail, but nothing really stood out.'),
 c('J’avais une journée bien remplie ici. J’aurais aimé avoir une pause !','I had a busy day here. I wish I’d had a break!'),
 c('Oh, ce jour-là ? Je m’occupais de mes affaires, sans histoire.','Oh, that day? I was minding my own business.'),
 c('Je n’ai pas quitté mes occupations habituelles. Désolé, je ne peux pas en dire plus.','I was doing my usual things. Sorry, I can’t tell you much more.'),
 c('Il faudrait me rafraîchir la mémoire ! Je n’ai rien de précis à te raconter.','You’ll have to jog my memory! I have nothing specific to tell you.'),
 c('Rien de bien extraordinaire. J’ai passé la journée à mes occupations.','Nothing very exciting. I spent the day doing my usual things.'),
 c('Je ne tiens pas un journal, moi ! Mais je me souviens d’une journée tranquille.','I don’t keep a diary! But I remember a quiet day.'),
 c('Laisse-moi réfléchir… non, rien de spécial ne me revient.','Give me a moment to think… no, nothing special comes to mind.'),
 c('J’étais bien trop absorbé par ce que je faisais pour regarder autour de moi.','I was far too absorbed in what I was doing to look around.'),
 c('J’ai fait ma petite routine, rien de très mystérieux.','I followed my little routine, nothing very mysterious.'),
 c('Le genre de journée qu’on oublie vite ! Je n’ai pas de souvenir précis.','The sort of day you quickly forget! I have no clear recollection.'),
 c('J’avais la tête ailleurs, hélas. Je ne voudrais pas t’induire en erreur.','My mind was elsewhere, I’m afraid. I wouldn’t want to mislead you.')
];
const rumours=[
 c('Oui, quelle drôle d’histoire ! J’espère qu’on le retrouvera bientôt.','Yes, what a strange story! I hope it turns up soon.'),
 c('J’en ai entendu parler, mais je ne sais pas où il est.','I heard about it, but I don’t know where it is.'),
 c('Tout le monde en parle ! Malheureusement, je n’ai pas d’indice.','Everyone’s talking about it! Unfortunately, I have no clues.'),
 c('Oui ! Qui aurait cru qu’un pareil objet disparaîtrait ?','Yes! Who would have thought such a thing could disappear?'),
 c('Ah, c’est donc pour cela que la ZDA est ici ? Bonne chance !','Ah, so that’s why ZDA is here? Good luck!'),
 c('J’ai entendu la nouvelle. Si seulement je pouvais t’aider !','I heard the news. If only I could help!'),
 c('Ça me dit quelque chose, mais je n’ai rien vu moi-même.','That rings a bell, but I haven’t seen anything myself.'),
 c('Quel mystère ! Je te laisse mener l’enquête.','What a mystery! I’ll leave the investigating to you.'),
 c('Oui, c’est une bien mauvaise surprise. Mais je n’ai vu aucune piste.','Yes, what an unpleasant surprise. But I haven’t seen any leads.'),
 c('Je connais son nom, pas le reste de l’histoire. Tu en sais sûrement plus que moi !','I know its name, not the rest of the story. You probably know more than I do!'),
 c('On m’en a parlé. Une enquête pour la ZDA, à ce qu’il paraît !','Someone mentioned it. A case for ZDA, apparently!'),
 c('Impossible de passer à côté de cette nouvelle. J’espère que tu résoudras l’affaire.','Hard to miss that news. I hope you solve the case.')
];
const objections=[
 c('Je ne vois pas le rapport avec ce que je t’ai dit.','I don’t see how that relates to what I told you.'),
 c('Intéressant, mais cela ne change pas mon récit.','Interesting, but that doesn’t change my story.'),
 c('Hm… je crois que cette piste concerne quelqu’un d’autre.','Hmm… I think that lead concerns someone else.'),
 c('Je comprends ta question, mais je n’ai rien d’autre à ajouter.','I understand your question, but I have nothing else to add.'),
 c('Est-ce bien le bon indice ? Je ne reconnais pas cette histoire.','Are you sure that’s the right clue? I don’t recognise that story.'),
 c('Il te manque peut-être un détail. Je ne vois pas de contradiction.','Perhaps you’re missing a detail. I see no contradiction.'),
 c('Je ne peux pas t’aider avec cet indice-là.','I can’t help you with that particular clue.')
];
const farewells=[c('Bonne chance, détective !','Good luck, detective!'),c('Avec plaisir. À bientôt !','You’re welcome. See you soon!'),c('Prends soin de toi !','Take care!'),c('Au revoir, et bonne enquête !','Goodbye, and happy investigating!')];
export const alibiReply=(n:Resident)=>stableChoice(alibis,n.id+':alibi');
export const rumourReply=(n:Resident)=>stableChoice(rumours,n.id+':treasure');
export const objectionReply=(n:Resident,attempt:number)=>stableChoice(objections,n.id,attempt);
export const farewellReply=(n:Resident)=>stableChoice(farewells,n.id);
export const goodbye:Copy=c('Merci, au revoir !','Thank you, goodbye!');

const greetings=[c('Bonjour, détective !','Hello, detective!'),c('Bienvenue ! Que puis-je faire pour toi ?','Welcome! What can I do for you?'),c('Oh, bonjour ! Une enquête en cours ?','Oh, hello! Investigating something?'),c('Tiens, une visite de la ZDA !','Well, a visitor from ZDA!'),c('Salut ! Je t’écoute.','Hello there! I’m listening.'),c('Bonjour ! Tu as l’air bien occupé.','Hello! You look rather busy.'),c('Quel plaisir de te voir !','Lovely to see you!'),c('Tiens, entre ! Que se passe-t-il ?','Come in! What’s happening?')];
export const greetingReply=(n:Resident)=>stableChoice(greetings,n.id+':greeting');
