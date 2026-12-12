import {copy as c,type World,type Resident,type Prop} from './model';
import {atlasCities} from './atlas';
const city='music-town',base='/assets/locations/music-town/',sprites='/assets/characters/residents/music-town/';
const map=atlasCities.find(a=>a.id===city)!;
const resident=(id:string,name:string,species:string,x:number,width:number,profile:NonNullable<Resident['profile']>):Resident=>({id,name:c(name,name),species,sprite:sprites+id.replaceAll('-','_')+'.webp',placement:{x,width},profile});
const prop=(id:string,place:string,x:number,y:number,fr:string,en:string,descriptionFr:string,descriptionEn:string,item?:string):Prop=>({id:'music-'+id,place:'music-'+place,point:{x,y},name:c(fr,en),inspection:c(descriptionFr,descriptionEn),...(item?{collect:{itemId:item,quantity:1,label:c('Ramasser','Collect'),result:c('Ajouté au sac !','Added to the bag!')}}:{})});
const home=c('Music Town, la ville des oiseaux musiciens.','Music Town, the town of musical birds.');
export const musicTown:World={
 cities:[{id:city,name:c('Music Town','Music Town'),region:'The Valley',map:{x:map.x,y:map.y},background:'/assets/cities/music-town.webp',travelCost:2}],
 places:[
  {id:'music-workshop',city,name:c("Atelier des harmonicas","Flying harmonica workshop"),map:{x:28,y:64},background:base+'workshop.webp',residents:['maggie-wings']},
  {id:'music-stadium',city,name:c("Concours des harmonicas","Flying harmonica contest"),map:{x:68,y:76},background:base+'stadium.webp',residents:['sir-longlegs']},
  {id:'music-ear-defenders',city,name:c("Protections auditives","Ear defender stall"),map:{x:11,y:73},background:base+'ear-defenders.webp',residents:['mr-cockadoodle']},
  {id:'music-opera-entrance',city,name:c("Entrée de l’opéra","Opera entrance"),map:{x:14,y:30},background:base+'opera-entrance.webp',residents:[]},
  {id:'music-opera-interior',city,name:c("Grand Opéra","Grand Opera"),map:{x:28,y:27},background:base+'opera-interior.webp',residents:['maestro-peacock']},
  {id:'music-violin-shop',city,name:c("Boutique de violons","Violin shop"),map:{x:77,y:29},background:base+'violin-shop.webp',residents:['melody']},
  {id:'music-triangle-shop',city,name:c("Boutique de triangles","Triangle shop"),map:{x:57,y:31},background:base+'triangle-shop.webp',residents:['mr-ting']},
 ],
 residents:[
  resident('mr-cockadoodle','Mr. Cockadoodle','rooster',44,18,{personality:'playful',job:c('COCORICO ! Pardon… Je vends des protections auditives.','COCK-A-DOODLE-DOO! Sorry… I sell ear defenders.'),hobby:c('Chanter dès le lever du soleil, et toute la journée !','Singing at sunrise, and all day long!'),home,likes:['corn','harmonica'],dislikes:['flute'],trade:{give:'corn',receive:'cloth'}}),
  resident('maggie-wings','Maggie Wings','magpie',47,17,{personality:'curious',job:c('Je mesure les bruits affreux et je fabrique les ailes. Rouge pour les plus grandes !','I measure terrible noises and make wings. Red for the biggest ones!'),hobby:c('Inventer des harmonicas qui volent toujours plus loin.','Inventing harmonicas that fly even farther.'),home,likes:['feather','gear','harmonica'],dislikes:['oil'],trade:{give:'gear',receive:'feather'}}),
  resident('sir-longlegs','Sir Longlegs','crane',53,10,{personality:'careful',job:c('Je mesure chaque lancer au millimètre près.','I measure every throw to the nearest millimetre.'),hobby:c('Vérifier mes mètres rubans. Deux fois.','Checking my measuring tapes. Twice.'),home,likes:['tape','paper'],dislikes:['oil'],trade:{give:'paper',receive:'tape'}}),
  resident('maestro-peacock','Maestro Peacock','peacock',58,18,{personality:'proud',job:c('Je dirige le Grand Opéra. Vous connaissez sûrement mes chefs-d’œuvre !','I direct the Grand Opera. Surely you know my masterpieces!'),hobby:c('Admirer mes plumes et recevoir des applaudissements.','Admiring my feathers and receiving applause.'),home,likes:['sheetmusic','flower','ribbon'],dislikes:['harmonica'],trade:{give:'flower',receive:'sheetmusic'}}),
  resident('melody','Melody','nightingale',53,14,{personality:'friendly',job:c('Je fabrique des violons et je chante en travaillant.','I make violins and sing while I work.'),hobby:c('Composer de petites mélodies.','Composing little melodies.'),home,likes:['sheetmusic','plank'],dislikes:['oil'],trade:{give:'plank',receive:'sheetmusic'}}),
  resident('mr-ting','Mr. Ting','woodpecker',51,13,{personality:'proud',job:c('Je fabrique le plus noble des instruments : le triangle !','I make the noblest of instruments: the triangle!'),hobby:c('Répéter mon grand solo de triangle. Ting !','Practising my grand triangle solo. Ting!'),home,likes:['hammer','bell'],dislikes:['oil'],trade:{give:'hammer',receive:'bell'}}),
 ],
 props:[
  prop('horn','workshop',20,48,'Pavillon acoustique','Listening horn','Il conduit le bruit de l’harmonica jusqu’à la jauge.','It carries the harmonica sound to the gauge.'),
  prop('gauge','workshop',30,32,'Jauge sonore','Sound gauge','Vert : supportable. Jaune : agaçant. Rouge : insupportable !','Green: bearable. Yellow: annoying. Red: unbearable!'),
  prop('wings','workshop',63,30,'Étagère des ailes','Wing shelf','Plus le bruit est horrible, plus les ailes sont grandes.','The worse the noise, the bigger the wings.'),
  prop('spare-harmonica','workshop',75,61,'Harmonica','Harmonica','Maggie t’offre un harmonica ordinaire.','Maggie gives you an ordinary harmonica.','harmonica'),
  prop('launch-window','stadium',22,24,'Fenêtre de lancement','Launch window','On lance les harmonicas droit vers le terrain.','Harmonicas are thrown straight toward the field.'),
  prop('stands','stadium',34,43,'Gradins','Grandstands','Les spectateurs viennent encourager les lanceurs.','Spectators come to cheer the throwers.'),
  prop('field','stadium',70,62,'Terrain gradué','Marked field','Les lignes permettent de mesurer la distance des lancers.','The lines help measure throw distances.'),
  prop('registration','stadium',86,77,'Registre du concours','Contest register','Les noms des concurrents sont inscrits ici.','Contestants’ names are recorded here.'),
  prop('ear-display','ear-defenders',23,44,'Casques antibruit','Ear defenders','Il y en a pour toutes les formes d’oreilles !','There are pairs for every ear shape!'),
  prop('padding','ear-defenders',73,66,'Coussinets','Padding','Un peu de tissu doux offert par le coq.','Some soft cloth from the rooster.','cloth'),
  prop('ear-tools','ear-defenders',82,79,'Outils de réparation','Repair tools','Le coq répare aussi les casques trop usés.','The rooster also repairs worn-out ear defenders.'),
  prop('ticket-booth','opera-entrance',12,64,'Guichet','Ticket booth','Le prochain spectacle promet un solo de triangle.','The next show promises a triangle solo.'),
  prop('opera-doors','opera-entrance',54,48,'Portes sculptées','Carved doors','Des portes dorées dignes du Maestro.','Golden doors worthy of the Maestro.'),
  prop('poster','opera-entrance',90,72,'Affiche du spectacle','Show poster','Tous les oiseaux sont invités à chanter.','All birds are invited to sing.'),
  prop('stage','opera-interior',74,64,'Scène','Stage','Le Maestro prépare son prochain spectacle.','The Maestro is preparing his next show.'),
  prop('balconies','opera-interior',25,36,'Balcons','Balconies','Des loges magnifiques pour les spectateurs.','Magnificent boxes for the audience.'),
  prop('music','opera-interior',69,54,'Partition','Sheet music','Une partition distribuée gratuitement.','A free sheet of music.','sheetmusic'),
  prop('violin-rack','violin-shop',22,43,'Violons','Violins','Chaque violon a un son unique.','Every violin has a unique sound.'),
  prop('violin-bow','violin-shop',34,31,'Archets','Bows','Des archets en bois soigneusement préparés.','Carefully prepared wooden bows.'),
  prop('violin-case','violin-shop',86,58,'Étui','Violin case','Un étui doublé de velours.','A velvet-lined case.'),
  prop('forge','triangle-shop',12,46,'Forge','Forge','Mr. Ting façonne les triangles en métal.','Mr. Ting shapes the metal triangles.'),
  prop('grand-triangle','triangle-shop',30,51,'Grand triangle','Grand triangle','Le plus majestueux des triangles !','The most majestic of triangles!'),
  prop('triangle-display','triangle-shop',76,48,'Triangles','Triangles','Des triangles de toutes tailles et de tous métaux.','Triangles of every size and metal.'),
  prop('triangle-tools','triangle-shop',43,32,'Outils','Tools','Des outils pour ajuster le son des triangles.','Tools for adjusting the sound of triangles.'),
 ]
};
