export type Language='fr'|'en';
export type Copy={fr:string;en:string};
export const copy=(fr:string,en:string):Copy=>({fr,en});
export const places=[{id:'arena',name:copy('Arène de hockey','Hockey arena'),icon:'🏒',npc:copy('Timus, joueur','Timus, player'),animal:'🐻‍❄️',x:50,y:63},{id:'stand',name:copy('Stand de hot dogs','Hot dog stand'),icon:'🌭',npc:copy('Morris, vendeur','Morris, vendor'),animal:'🦣',x:12,y:67},{id:'locker',name:copy('Vestiaire','Locker room'),icon:'🧤',npc:copy('Pip, gardien','Pip, caretaker'),animal:'🐧',x:88,y:67}] as const;
export type PlaceId=typeof places[number]['id'];
export const choices=[{id:'seen',question:copy('Avez-vous vu quelque chose ?','Did you see anything?')},{id:'look',question:copy('À quoi ressemblait le suspect ?','What did the suspect look like?')},{id:'gift',question:copy('Voulez-vous un cornichon ?','Would you like a pickle?')},{id:'confront',question:copy('Regardez cette photo !','Look at this photograph!')}];
export const answer=(p:PlaceId,id:string):Copy=>id==='gift'?copy('Merci ! J’adore les cornichons !','Thank you! I love pickles!'):id==='confront'?copy('Oh ! Je l’ai caché dans le sac. Je voulais gagner le concours de cornichons. Pardon !','Oh! I hid it in the bag. I wanted to win the pickle contest. Sorry!'):id==='seen'?({arena:copy('Le trophée a disparu pendant le match. J’ai vu un gardien près du banc.','The trophy vanished during the match. I saw a caretaker near the bench.'),stand:copy('J’ai vu Pip emporter un sac doré vers le vestiaire.','I saw Pip carry a golden bag toward the locker room.'),locker:copy('Je n’ai jamais touché au Golden Pickle !','I never touched the Golden Pickle!')}[p]):({arena:copy('Il portait un bonnet rouge et des clés.','They wore a red hat and carried keys.'),stand:copy('Un pingouin avec un trousseau de clés.','A penguin with a ring of keys.'),locker:copy('Cherchez plutôt du côté de la patinoire.','Try looking near the rink instead.')}[p]);
export const objects=[
 {id:'puck',place:'arena',x:29,y:85,name:copy('Palet','Puck'),result:copy('Un palet ordinaire. Rien de suspect.','An ordinary puck. Nothing suspicious.')},
 {id:'bench',place:'arena',x:16,y:76,name:copy('Banc','Bench'),result:copy('Une photo tombée sous le banc montre Pip avec le Golden Pickle.','A photograph under the bench shows Pip holding the Golden Pickle.')},
 {id:'counter',place:'stand',x:28,y:49,name:copy('Comptoir','Counter'),result:copy('Une délicieuse odeur de hot dogs.','A delicious smell of hot dogs.')},
 {id:'barrels',place:'stand',x:23,y:64,name:copy('Tonneaux','Barrels'),result:copy('Des cornichons ordinaires ! Morris te laisse en prendre trois.','Ordinary pickles! Morris lets you take three.')},
 {id:'scarf',place:'locker',x:12,y:72,name:copy('Écharpe','Scarf'),result:copy('Une écharpe de hockey, aux couleurs de Snowflake.','A hockey scarf in Snowflake colours.')},
 {id:'bag',place:'locker',x:87,y:86,name:copy('Sac','Bag'),result:copy('Le Golden Pickle ! Il était caché dans ce sac.','The Golden Pickle! It was hidden in this bag.')}
] as const;
export type ObjectId=typeof objects[number]['id'];
