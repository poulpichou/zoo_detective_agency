import {copy as c,type World,type Resident,type Prop} from './model';
import {atlasCities} from './atlas';
const city='panda-village',base='/assets/locations/panda-village/',sprites='/assets/characters/residents/panda-village/';
const map=atlasCities.find(a=>a.id===city)!;
const resident=(id:string,name:string,species:string,x:number,width:number,profile:NonNullable<Resident['profile']>):Resident=>({id,name:c(name,name),species,sprite:sprites+id.replaceAll('-','_')+'.webp',placement:{x,width},profile});
const prop=(id:string,place:string,x:number,y:number,fr:string,en:string,descriptionFr:string,descriptionEn:string,item?:string,quantity=1):Prop=>({id,place,point:{x,y},name:c(fr,en),inspection:c(descriptionFr,descriptionEn),...(item?{collect:{itemId:item,quantity,label:c('Ramasser','Collect'),result:c('Ajouté au sac !','Added to the bag!')}}:{})});
export const pandaVillage:World={
 cities:[{id:city,name:c('Panda Village','Panda Village'),region:'Mango Jungle',map:{x:map.x,y:map.y},background:'/assets/cities/panda-village.webp',travelCost:2}],
 places:[
  {id:'panda-sushi',city,name:c('Restaurant de sushi','Sushi restaurant'),map:{x:23,y:48},background:base+'sushi.webp',residents:['chef-maki']},
  {id:'panda-peanut',city,name:c('Fabrique de beurre de cacahuètes','Peanut butter workshop'),map:{x:37,y:33},background:base+'peanut-workshop.webp',residents:['peanut']},
  {id:'panda-forest',city,name:c('Forêt de bambous','Bamboo forest'),map:{x:48,y:55},background:base+'bamboo-forest.webp',residents:['grandpa-bamboo']},
  {id:'panda-market',city,name:c('Marché du village','Village market'),map:{x:80,y:40},background:base+'market.webp',residents:['momo','bella-basket','wukong']}
 ],
 residents:[
  resident('chef-maki','Chef Maki','panda',62,14,{personality:'proud',job:c('Je prépare les meilleurs sushi croustillants et ramen du village !','I make the finest crunchy sushi and ramen in the village!'),hobby:c('Inventer des recettes.','Inventing recipes.'),home:c('Oui, près de la rivière.','Yes, by the river.'),likes:['candy','bamboo','tea'],dislikes:['oil'],topics:{food:c('Nos sushi croustillants ! Les bonbons à l’entrée sont pour les gourmands.','Our crunchy sushi! The sweets by the entrance are for anyone with a sweet tooth.')},trade:{give:'bamboo',receive:'crunchy-sushi'}}),
  resident('peanut','Peanut','red-panda',63,14,{personality:'friendly',job:c('Je fabrique du beurre de cacahuètes !','I make peanut butter!'),hobby:c('Construire des machines.','Building machines.'),home:c('Oui, juste derrière l’atelier.','Yes, just behind the workshop.'),likes:['peanuts','gear'],dislikes:['pickle'],topics:{invention:c('Ma manivelle fait des merveilles.','My crank works wonders.')},trade:{give:'peanuts',receive:'peanut-butter'}}),
  resident('grandpa-bamboo','Grandpa Bamboo','panda',45,16,{personality:'careful',job:c('Je veille sur la forêt.','I look after the forest.'),hobby:c('Observer les oiseaux.','Watching birds.'),home:c('Depuis très longtemps.','For a very long time.'),likes:['bamboo','tea'],dislikes:['gear'],topics:{favoritePlace:c('Le petit pont du ruisseau.','The little bridge over the creek.')}}),
  resident('momo','Momo','red-panda',31,13,{personality:'curious',job:c('Je vends les fruits du village.','I sell village fruit.'),hobby:c('Écouter les histoires des voyageurs.','Listening to travellers’ stories.'),home:c('Oui, près du marché.','Yes, near the market.'),likes:['mango','flower'],dislikes:['oil'],trade:{give:'flower',receive:'pear'}}),
  resident('bella-basket','Bella Basket','black-bear',65,11,{personality:'friendly',job:c('Je tresse des paniers.','I weave baskets.'),hobby:c('Créer de nouveaux motifs.','Creating new patterns.'),home:c('Oui, depuis toujours.','Yes, all my life.'),likes:['rope','bamboo'],dislikes:['spring'],trade:{give:'bamboo',receive:'rope'}}),
  resident('wukong','Wukong','golden-monkey',77,10,{personality:'playful',job:c('Je fabrique des jouets en bois.','I make wooden toys.'),hobby:c('Faire des farces !','Playing tricks!'),home:c('Oui, dans les arbres.','Yes, up in the trees.'),likes:['banana','dinosaur'],dislikes:['oil'],trade:{give:'banana',receive:'puzzle'}})
 ],
 props:[
  prop('panda-candy','panda-sushi',15,63,'Bol de bonbons','Candy bowl','Des bonbons pour les visiteurs ! Tu peux en prendre une poignée.','Sweets for visitors! You may take a handful.','candy',5),
  prop('panda-sushi-platter','panda-sushi',37,46,'Plat de sushi','Sushi platter','De délicieux sushi croustillants.','Delicious crunchy sushi.'),
  prop('panda-ramen','panda-sushi',51,45,'Bol de ramen','Ramen bowl','Ça sent délicieusement bon.','It smells delicious.'),
  prop('panda-jars','panda-peanut',15,53,'Pots','Jars','Un pot de beurre de cacahuètes offert par Peanut.','A jar of peanut butter from Peanut.','peanut-butter'),
  prop('panda-scale','panda-peanut',27,49,'Balance','Scale','Une balance de précision.','A precision scale.'),
  prop('panda-grinder','panda-peanut',48,40,'Broyeur','Grinder','La manivelle fait tourner le broyeur.','The crank turns the grinder.'),
  prop('panda-peanuts','panda-peanut',85,63,'Panier de cacahuètes','Peanut basket','Peanut te laisse prendre quelques cacahuètes.','Peanut lets you take some peanuts.','peanuts',3),
  prop('panda-shoots','panda-forest',13,75,'Pousses de bambou','Bamboo shoots','De jeunes pousses de bambou.','Young bamboo shoots.','bamboo',2),
  prop('panda-stone','panda-forest',18,55,'Pierre gravée','Carved stone','Un ancien symbole du panda.','An ancient panda symbol.'),
  prop('panda-hut','panda-forest',26,35,'Cabane','Hut','Une petite cabane en bambou.','A little bamboo hut.'),
  prop('panda-bridge','panda-forest',65,48,'Pont','Bridge','Le pont traverse le ruisseau.','The bridge crosses the creek.'),
  prop('panda-stump','panda-forest',82,72,'Souche creuse','Hollow stump','Une curieuse cachette naturelle.','A curious natural hiding place.'),
  prop('panda-pebble','panda-forest',72,65,'Caillou','Pebble','Un joli caillou poli par l’eau.','A pretty pebble polished by water.','pebble'),
  prop('panda-fruit','panda-market',15,48,'Fruits','Fruit','Momo offre une poire aux visiteurs.','Momo offers visitors a pear.','pear'),
  prop('panda-fountain','panda-market',45,54,'Fontaine','Fountain','Une fontaine en forme de panda.','A panda-shaped fountain.'),
  prop('panda-baskets','panda-market',54,35,'Paniers','Baskets','Des paniers tressés à la main.','Handwoven baskets.'),
  prop('panda-toys','panda-market',87,48,'Jouets en bois','Wooden toys','Un petit puzzle offert par Wukong.','A little puzzle from Wukong.','puzzle'),
  prop('panda-fabric','panda-market',87,34,'Tissus','Fabrics','De jolis tissus aux motifs de fleurs.','Pretty fabrics with floral patterns.')
 ]
};
