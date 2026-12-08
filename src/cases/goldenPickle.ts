import {questions} from '../dialogue/library';
import {copy} from '../world/model';
import type {CaseDefinition,DialogueRule} from './model';
const {seen,look}=questions;
const gift:DialogueRule={id:'gift',question:questions.gift,answer:copy('Merci ! J’adore les cornichons !','Thank you! I love pickles!'),gift:"pickle"};
export const goldenPickle:CaseDefinition={
 id:'golden-pickle-01',title:copy('Le mystère du Golden Pickle','The Mystery of the Golden Pickle'),briefing:copy('Le Golden Pickle, trophée du tournoi de hockey, a disparu ! Retrouve-le et arrête le voleur.','The Golden Pickle, the hockey tournament trophy, is missing! Find it and arrest the thief.'),treasure:{name:'Golden Pickle',image:'/assets/items/treasures/golden-pickle.webp'},startCity:'snowflake',initialItems:{pickle:2},culprit:'pip',
 dialogues:{
  timus:[{id:'seen',question:seen,answer:copy('Le trophée a disparu pendant le match. J’ai vu un gardien près du banc.','The trophy vanished during the match. I saw a caretaker near the bench.'),clue:true},{id:'look',question:look,answer:copy('Il portait un bonnet rouge et des clés.','They wore a red hat and carried keys.'),clue:true},gift,{id:'trust-tip',question:copy('Un dernier conseil ?','Any last advice?'),answer:copy('Regarde sous le banc, on y perd souvent des choses !','Look under the bench, things often get lost there!'),minTrust:3,clue:true,cost:0}],
  morris:[{id:'seen',question:seen,answer:copy('J’ai vu Pip emporter un sac doré vers le vestiaire.','I saw Pip carry a golden bag toward the locker room.'),grants:'witness',clue:true},{id:'look',question:look,answer:copy('Un pingouin avec un trousseau de clés.','A penguin with a ring of keys.'),clue:true},gift],
  pip:[{id:'seen',question:seen,answer:copy('Je n’ai jamais touché au Golden Pickle !','I never touched the Golden Pickle!'),clue:true},{id:'look',question:look,answer:copy('Cherchez plutôt du côté de la patinoire.','Try looking near the rink instead.'),clue:true},gift,{id:'confront',question:questions.confront,answer:copy('Oh ! Je l’ai caché dans le sac. Je voulais gagner le concours de cornichons. Pardon !','Oh! I hid it in the bag. I wanted to win the pickle contest. Sorry!'),requires:'photo',clue:true}]
 },
 searches:{bench:{result:copy('Une photo tombée sous le banc montre Pip avec le Golden Pickle.','A photograph under the bench shows Pip holding the Golden Pickle.'),grants:'photo'},bag:{result:copy('Le Golden Pickle ! Il était caché dans ce sac.','The Golden Pickle! It was hidden in this bag.'),grants:'treasure'}},
 requirements:{junior:['treasure'],expert:['treasure','photo','witness']},arrestEvidence:{junior:['photo','witness','treasure'],expert:['photo']},budgets:{junior:25,expert:35},
 hints:[{needs:'arrived',text:copy('Voyage à Snowflake.','Travel to Snowflake.')},{needs:'witness',text:copy('Demande à Morris ce qu’il a vu.','Ask Morris what he saw.')},{needs:'photo',text:copy('Fouille le banc près de la patinoire.','Search the bench by the rink.')},{needs:'treasure',text:copy('Fouille le sac dans le vestiaire.','Search the bag in the locker room.')},{needs:'arrested',text:copy('Accuse Pip dans le vestiaire en présentant la photo.','Accuse Pip in the locker room using the photograph.')}],
 admission:copy('Pip reconnaît le vol. Bien joué !','Pip admits the theft. Well done!')
};
