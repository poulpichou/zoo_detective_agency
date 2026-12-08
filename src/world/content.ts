import {copy,type World} from './model';
export type {Language,Copy,CityId,PlaceId,NpcId,ObjectId,Sauce} from './model';
export {copy} from './model';
export const world:World={
 cities:[
  {id:'snowflake',name:copy('Snowflake','Snowflake'),region:'Frostlands',map:{x:58,y:43},background:'/assets/cities/snowflake-official.webp',travelCost:2},
  {id:'zootown',name:copy('Zootown','Zootown'),region:'Grand Central',map:{x:30,y:55},travelCost:1,headquarters:true}
 ],
 places:[
  {id:'arena',city:'snowflake',name:copy('Arène de hockey','Hockey arena'),map:{x:50,y:63},background:'/assets/locations/snowflake/hockey-arena-close.webp',residents:['timus']},
  {id:'stand',city:'snowflake',name:copy('Stand de hot dogs','Hot dog stand'),map:{x:12,y:67},background:'/assets/locations/snowflake/hot-dog-stand-landscape.webp',residents:['morris']},
  {id:'locker',city:'snowflake',name:copy('Vestiaire','Locker room'),map:{x:88,y:67},background:'/assets/locations/snowflake/locker-room.webp',residents:['pip']}
 ],
 residents:[
  {id:'timus',name:copy('Timus, joueur','Timus, player'),species:'polar-bear',sprite:'/assets/characters/residents/boris.webp',placement:{x:45,width:20}},
  {id:'morris',name:copy('Morris, vendeur','Morris, vendor'),species:'mammoth',sprite:'/assets/characters/residents/morris.webp',placement:{x:47,width:20},activity:'hotdog'},
  {id:'pip',name:copy('Pip, gardien','Pip, caretaker'),species:'penguin',sprite:'/assets/characters/residents/pip.webp',placement:{x:45,width:20}}
 ],
 props:[
  {id:'puck',place:'arena',point:{x:29,y:85},name:copy('Palet','Puck'),inspection:copy('Un palet ordinaire. Rien de suspect.','An ordinary puck. Nothing suspicious.')},
  {id:'bench',place:'arena',point:{x:16,y:76},name:copy('Banc','Bench'),inspection:copy('Un banc près de la patinoire.','A bench beside the rink.')},
  {id:'counter',place:'stand',point:{x:28,y:49},name:copy('Comptoir','Counter'),inspection:copy('Une délicieuse odeur de hot dogs.','A delicious smell of hot dogs.')},
  {id:'barrels',place:'stand',point:{x:23,y:64},name:copy('Tonneaux','Barrels'),inspection:copy('Des cornichons ordinaires ! Morris te laisse en prendre trois.','Ordinary pickles! Morris lets you take three.'),collect:{itemId:"pickle",quantity:3,label:copy('Ramasser 3 cornichons','Collect 3 pickles'),result:copy('Trois cornichons ajoutés au sac.','Three pickles added to the bag.')}},
  {id:'scarf',place:'locker',point:{x:12,y:72},name:copy('Écharpe','Scarf'),inspection:copy('Une écharpe de hockey, aux couleurs de Snowflake.','A hockey scarf in Snowflake colours.')},
  {id:'bag',place:'locker',point:{x:87,y:86},name:copy('Sac','Bag'),inspection:copy('Un sac de sport.','A sports bag.')}
 ]
};
