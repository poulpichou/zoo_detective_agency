import {sandWorld} from './sandWorld';
import {pirateRegion} from './pirateRegion';
import {bearstone} from './bearstone';
import {newCities} from './newCities';
import {musicTown} from './musicTown';
import {tropico} from './tropico';
import {pandaVillage} from './pandaVillage';
import {copy,type World} from './model';
export type {Language,Copy,CityId,PlaceId,NpcId,ObjectId,Sauce} from './model';
export {copy} from './model';
export const world:World={
 cities:[
  {id:'snowflake',name:copy('Snowflake','Snowflake'),region:'Frostlands',map:{x:58,y:43},background:'/assets/cities/snowflake-official.webp',travelCost:2},
  ...pandaVillage.cities,...tropico.cities,...musicTown.cities,...newCities.cities,...bearstone.cities,...pirateRegion.cities,...sandWorld.cities
 ],
 places:[
  {id:'arena',city:'snowflake',name:copy('Arène de hockey','Hockey arena'),map:{x:50,y:63},background:'/assets/locations/snowflake/hockey-arena-close.webp',residents:['timus']},
  {id:'stand',city:'snowflake',name:copy('Stand de hot dogs','Hot dog stand'),map:{x:12,y:67},background:'/assets/locations/snowflake/hot-dog-stand-landscape.webp',residents:['morris']},
  {id:'locker',city:'snowflake',name:copy('Vestiaire','Locker room'),map:{x:88,y:67},background:'/assets/locations/snowflake/locker-room.webp',residents:['pip']}
  ,...pandaVillage.places,...tropico.places,...musicTown.places,...newCities.places,...bearstone.places,...pirateRegion.places,...sandWorld.places
 ],
 residents:[
  {id:'timus',name:copy('Timus, joueur','Timus, player'),species:'polar-bear',sprite:'/assets/characters/residents/boris.webp',placement:{x:45,width:20},profile:{personality:'playful',job:copy('Je joue au hockey pour Snowflake.','I play hockey for Snowflake.'),hobby:copy('Je collectionne les palets !','I collect hockey pucks!'),home:copy('Oui, depuis toujours.','Yes, all my life.'),likes:['puck','pickle','stick'],dislikes:['eucalyptus'],initialTrust:1,topics:{sport:copy('Le hockey, évidemment !','Hockey, obviously!'),festival:copy('Le tournoi annuel attire tout le village.','The annual tournament brings the whole village together.'),favoritePlace:copy('La patinoire au coucher du soleil.','The rink at sunset.')},service:{item:'cloth',request:copy('Tu peux me prêter un tissu pour essuyer ma crosse ?','Could I borrow a cloth to wipe my stick?'),thanks:copy('Merci ! Voilà une crosse toute propre.','Thanks! My stick is clean now.')}}},
  {id:'morris',name:copy('Morris, vendeur','Morris, vendor'),species:'mammoth',sprite:'/assets/characters/residents/morris.webp',placement:{x:47,width:20},activity:'hotdog',profile:{personality:'friendly',job:copy('Je prépare les meilleurs hot dogs de Snowflake.','I make the best hot dogs in Snowflake.'),hobby:copy('J’invente des sauces rigolotes.','I invent funny sauces.'),home:copy('Oui, juste à côté du lac.','Yes, right by the lake.'),likes:['pickle','honey','apple'],dislikes:['gear'],initialTrust:1,topics:{food:copy('Nos hot dogs et cornichons !','Our hot dogs and pickles!'),invention:copy('Je rêve d’une machine à sauces !','I dream of a sauce machine!'),weather:copy('Toujours froid, parfait pour le hockey.','Always cold, perfect for hockey.')},trade:{give:'pickle',receive:'honey'}}},
  {id:'pip',name:copy('Pip, gardien','Pip, caretaker'),species:'penguin',sprite:'/assets/characters/residents/pip.webp',placement:{x:45,width:20},profile:{personality:'careful',job:copy('Je garde les affaires des joueurs.','I look after the players’ belongings.'),hobby:copy('Je collectionne les clés anciennes.','I collect old keys.'),home:copy('Oui, près du vestiaire.','Yes, near the locker room.'),likes:['key','pickle','scarf'],dislikes:['hotdog-mayo'],initialTrust:-1,topics:{souvenir:copy('Une petite clé ancienne.','A little antique key.'),friends:copy('Je connais les joueurs du club.','I know the club players.'),travel:copy('Je préfère rester ici.','I prefer staying here.')}}}
  ,...pandaVillage.residents,...tropico.residents,...musicTown.residents,...newCities.residents,...bearstone.residents,...pirateRegion.residents,...sandWorld.residents
 ],
 props:[
  {id:'puck',place:'arena',point:{x:29,y:85},name:copy('Palet','Puck'),inspection:copy('Un palet ordinaire. Rien de suspect.','An ordinary puck. Nothing suspicious.')},
  {id:'bench',place:'arena',point:{x:16,y:76},name:copy('Banc','Bench'),inspection:copy('Un banc près de la patinoire.','A bench beside the rink.')},
  {id:'counter',place:'stand',point:{x:28,y:49},name:copy('Comptoir','Counter'),inspection:copy('Une délicieuse odeur de hot dogs.','A delicious smell of hot dogs.')},
  {id:'barrels',place:'stand',point:{x:23,y:64},name:copy('Tonneaux','Barrels'),inspection:copy('Des cornichons ordinaires ! Morris te laisse en prendre trois.','Ordinary pickles! Morris lets you take three.'),collect:{itemId:"pickle",quantity:3,label:copy('Ramasser 3 cornichons','Collect 3 pickles'),result:copy('Trois cornichons ajoutés au sac.','Three pickles added to the bag.')}},
  {id:'scarf',place:'locker',point:{x:12,y:72},name:copy('Écharpe','Scarf'),inspection:copy('Une écharpe de hockey, aux couleurs de Snowflake.','A hockey scarf in Snowflake colours.')},
  {id:'bag',place:'locker',point:{x:87,y:86},name:copy('Sac','Bag'),inspection:copy('Un sac de sport.','A sports bag.')}
  ,...pandaVillage.props,...tropico.props,...musicTown.props,...newCities.props,...bearstone.props,...pirateRegion.props,...sandWorld.props
 ]
};
