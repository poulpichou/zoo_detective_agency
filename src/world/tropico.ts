import {copy as c,type World,type Resident,type Prop} from './model';
import {atlasCities} from './atlas';
const city='tropico',base='/assets/locations/tropico/',sprites='/assets/characters/residents/tropico/';
const map=atlasCities.find(a=>a.id===city)!;
const resident=(id:string,name:string,species:string,x:number,width:number,profile:NonNullable<Resident['profile']>):Resident=>({id,name:c(name,name),species,sprite:sprites+id.replaceAll('-','_')+'.webp',placement:{x,width},profile});
const prop=(id:string,place:string,x:number,y:number,fr:string,en:string,descriptionFr:string,descriptionEn:string,item?:string,quantity=1):Prop=>({id,place,point:{x,y},name:c(fr,en),inspection:c(descriptionFr,descriptionEn),...(item?{collect:{itemId:item,quantity,label:c('Ramasser','Collect'),result:c('Ajouté au sac !','Added to the bag!')}}:{})});
export const tropico:World={
 cities:[{id:city,name:c('Tropico','Tropico'),region:'Mango Jungle',map:{x:map.x,y:map.y},background:'/assets/cities/tropico.webp',travelCost:2}],
 places:[
  {id:'tropico-market',city,name:c("Marché aux fruits","Fruit market"),map:{x:54,y:53},background:base+'market.webp',residents:["mango-mike", "tiki"]},
  {id:'tropico-juice',city,name:c("Fabrique de jus","Juice works"),map:{x:23,y:38},background:base+'juice.webp',residents:["professor-juicy"]},
  {id:'tropico-treehouses',city,name:c("Cabanes dans les arbres","Tree houses"),map:{x:39,y:18},background:base+'treehouses.webp',residents:["coco"]},
  {id:'tropico-workshop',city,name:c("Atelier des inventeurs","Inventors workshop"),map:{x:80,y:25},background:base+'workshop.webp',residents:["monkey-bolt"]},
  {id:'tropico-warehouse',city,name:c("Entrepôt de bananes","Banana warehouse"),map:{x:79,y:69},background:base+'warehouse.webp',residents:["banana-bob"]},
 ],
 residents:[
  resident('mango-mike',"Mango Mike","orangutan",39,13,{personality:'friendly',job:c("Je vends des fruits.","I sell fruit."),hobby:c("Goûter de nouvelles mangues.","Tasting new mangoes."),home:c('Tropico, dans la jungle.','Tropico, in the jungle.'),likes:["mango", "pineapple"],dislikes:['oil'],trade:{give:'pineapple',receive:'mango'}}),
  resident('professor-juicy',"Professor Juicy","tapir",45,15,{personality:'proud',job:c("Je fabrique du jus de mangue.","I make mango juice."),hobby:c("Inventer des recettes.","Inventing recipes."),home:c('Tropico, dans la jungle.','Tropico, in the jungle.'),likes:["mango", "jar"],dislikes:['oil'],trade:{give:'mango',receive:'juice'}}),
  resident('coco',"Coco","capuchin",48,13,{personality:'curious',job:c("Je surveille les cabanes.","I look after the tree houses."),hobby:c("Grimper aux arbres.","Climbing trees."),home:c('Tropico, dans la jungle.','Tropico, in the jungle.'),likes:["banana", "rope"],dislikes:['oil'],trade:{give:'banana',receive:'rope'}}),
  resident('monkey-bolt',"Monkey Bolt","macaque",59,13,{personality:'playful',job:c("Je construis des machines volantes.","I build flying machines."),hobby:c("Faire voler des bananes !","Making bananas fly!"),home:c('Tropico, dans la jungle.','Tropico, in the jungle.'),likes:["gear", "spring"],dislikes:['oil'],trade:{give:'gear',receive:'bird'}}),
  resident('banana-bob',"Banana Bob","gorilla",52,17,{personality:'careful',job:c("Je contrôle les livraisons.","I check deliveries."),hobby:c("Collectionner les caisses.","Collecting crates."),home:c('Tropico, dans la jungle.','Tropico, in the jungle.'),likes:["banana", "rope"],dislikes:['oil'],trade:{give:'rope',receive:'banana'}}),
  resident('tiki',"Tiki","toucan",68,12,{personality:'curious',job:c("Je vends des fruits en voyage.","I sell fruit on my travels."),hobby:c("Découvrir de nouvelles villes.","Discovering new towns."),home:c('Tropico, dans la jungle.','Tropico, in the jungle.'),likes:["pineapple", "feather"],dislikes:['oil'],trade:{give:'flower',receive:'pineapple'}}),
 ],
 props:[
  prop('tropico-market-mango','tropico-market',13,55,"Mangues","Mangoes","Une mangue offerte par Mike.","A mango from Mike.",'mango'),
  prop('tropico-market-scale','tropico-market',22,54,"Balance","Scale","La balance sert à peser les fruits.","The scale weighs fruit."),
  prop('tropico-market-pineapple','tropico-market',56,55,"Ananas","Pineapples","Un ananas bien mûr.","A ripe pineapple.",'pineapple'),
  prop('tropico-market-banana','tropico-market',85,55,"Bananes","Bananas","Une banane pour la route.","A banana for the road.",'banana'),
  prop('tropico-juice-crates','tropico-juice',15,57,"Caisses de mangues","Mango crates","Des mangues prêtes à presser.","Mangoes ready for pressing.",'mango'),
  prop('tropico-juice-press','tropico-juice',38,34,"Presse","Press","Une grande presse à manivelle.","A large hand-cranked press."),
  prop('tropico-juice-tank','tropico-juice',67,29,"Cuve","Tank","Une cuve en cuivre.","A copper tank."),
  prop('tropico-juice-bottles','tropico-juice',83,49,"Bouteilles","Bottles","Une bouteille de jus offerte.","A free bottle of juice.",'juice'),
  prop('tropico-treehouses-hammock','tropico-treehouses',16,53,"Hamac","Hammock","Un hamac pour la sieste.","A hammock for naps."),
  prop('tropico-treehouses-chest','tropico-treehouses',28,39,"Coffre","Chest","Un coffre en bois.","A wooden chest."),
  prop('tropico-treehouses-rope','tropico-treehouses',57,34,"Corde","Rope","Une corde de rechange.","A spare rope.",'rope'),
  prop('tropico-treehouses-bridge','tropico-treehouses',72,33,"Pont suspendu","Rope bridge","Un pont entre les arbres.","A bridge between trees."),
  prop('tropico-treehouses-telescope','tropico-treehouses',78,53,"Longue-vue","Telescope","On peut observer toute la jungle.","You can see the whole jungle."),
  prop('tropico-workshop-plans','tropico-workshop',15,52,"Plans","Plans","Des plans de machines étranges.","Plans for strange machines."),
  prop('tropico-workshop-plane','tropico-workshop',41,43,"Avion en bois","Wooden plane","Une invention prête à décoller !","An invention ready for takeoff!"),
  prop('tropico-workshop-banana-machine','tropico-workshop',76,46,"Machine à bananes","Banana machine","Elle fonctionne à la banane, paraît-il !","It supposedly runs on bananas!"),
  prop('tropico-workshop-toy','tropico-workshop',87,58,"Singe mécanique","Mechanical monkey","Un jouet à remonter.","A wind-up toy."),
  prop('tropico-workshop-gear','tropico-workshop',20,33,"Engrenage","Gear","Un engrenage de rechange.","A spare gear.",'gear'),
  prop('tropico-warehouse-ledger','tropico-warehouse',18,66,"Registre","Ledger","Le registre des livraisons.","The shipping ledger."),
  prop('tropico-warehouse-scale','tropico-warehouse',31,52,"Balance","Scale","Elle pèse les caisses.","It weighs the crates."),
  prop('tropico-warehouse-pulley','tropico-warehouse',68,26,"Poulie","Pulley","Une petite grue indépendante.","A small independent crane."),
  prop('tropico-warehouse-cart','tropico-warehouse',78,64,"Charrette","Cart","Une charrette de bananes.","A cart of bananas.",'banana'),
  prop('tropico-warehouse-giant','tropico-warehouse',86,26,"Banane géante","Giant banana","Une banane beaucoup trop grande !","A ridiculously large banana!"),
 ]
};
