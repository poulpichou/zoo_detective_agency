import type {World,Language} from '../world/model';
import type {RegistryFilter} from '../cases/dossier';
const fr:Record<string,string>={magpie:'pie',rooster:'coq',crane:'grue',peacock:'paon',nightingale:'rossignol',woodpecker:'pic',toucan:'toucan',gorilla:'gorille',orangutan:'orang-outan',macaque:'macaque',capuchin:'capucin',tapir:'tapir',penguin:'pingouin',panda:'panda',bear:'ours',raccoon:'raton laveur',capybara:'capybara','red-panda':'panda roux','giant-anteater':'tamanoir',tamandua:'tamandua',armadillo:'tatou',ringtail:'bassaris',goose:'oie',fox:'renard',rabbit:'lapin',squirrel:'écureuil',alpaca:'alpaga',axolotl:'axolotl',badger:'blaireau',bat:'chauve-souris',beaver:'castor','black-bear':'ours noir','black-cat':'chat noir','black-squirrel':'écureuil noir',chameleon:'caméléon',chamois:'chamois',chipmunk:'tamia',crab:'crabe',crocodile:'crocodile',elephant:'éléphant',gecko:'gecko','golden-monkey':'singe doré','gray-squirrel':'écureuil gris',hamster:'hamster',hippopotamus:'hippopotame',iguana:'iguane',lizard:'lézard',macaw:'ara',mallard:'canard colvert',mammoth:'mammouth',marmot:'marmotte',mole:'taupe',octopus:'pieuvre',otter:'loutre',owl:'hibou',pelican:'pélican',pigeon:'pigeon','polar-bear':'ours polaire',rat:'rat','red-squirrel':'écureuil roux',salamander:'salamandre','sea-turtle':'tortue marine',snake:'serpent',turtle:'tortue',walrus:'morse'};
export const speciesName=(species:string,lang:Language)=>lang==='fr'?(fr[species]||species.replaceAll('-',' ')):species.replaceAll('-',' ');
// Public species taxonomy, not case involvement or a guessed individual appearance.
export const animalGroups:Record<string,readonly string[]>={bird:['magpie','rooster','crane','peacock','nightingale','woodpecker','toucan','penguin','goose','owl','pigeon','pelican','macaw','mallard'],reptile:['chameleon','crocodile','gecko','iguana','lizard','sea-turtle','snake','turtle'],amphibian:['axolotl','salamander'],aquatic:['crab','octopus'],mammal:['gorilla','orangutan','macaque','capuchin','tapir','panda','bear','raccoon','capybara','red-panda','giant-anteater','tamandua','armadillo','ringtail','fox','rabbit','squirrel','alpaca','badger','bat','beaver','black-bear','black-cat','black-squirrel','chamois','chipmunk','elephant','golden-monkey','gray-squirrel','hamster','hippopotamus','mammoth','marmot','mole','otter','polar-bear','rat','red-squirrel','walrus']};
export function animalGroup(species:string){return Object.keys(animalGroups).find(g=>animalGroups[g].includes(species))}
export const hasPublicTrait=(species:string,trait:string)=>trait==='long-beak'&&['toucan','crane','woodpecker','pelican','macaw'].includes(species);
const normalize=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
export function registryRows(w:World,lang:Language,query='',filter?:RegistryFilter,criteria?:{city?:string;species?:string;region?:string;group?:string}){
 const q=normalize(query.trim());
 return w.residents.flatMap(n=>{
  const place=w.places.find(p=>p.residents.includes(n.id)),city=w.cities.find(c=>c.id===place?.city);
  if(!city||!place||!city.background)return [];
  if(filter&&(filter.city&&filter.city!==city.id||filter.species&&filter.species!==n.species||filter.group&&animalGroup(n.species)!==filter.group||filter.trait&&!hasPublicTrait(n.species,filter.trait)))return [];
  if(criteria&&(criteria.city&&criteria.city!==city.id||criteria.species&&criteria.species!==n.species||criteria.region&&criteria.region!==city.region||criteria.group&&animalGroup(n.species)!==criteria.group))return [];
  if(q&&!normalize([n.name[lang],speciesName(n.species,lang),n.species,city.name[lang],place.name[lang],n.profile?.job[lang]].join(' ')).includes(q))return [];
  return [{npc:n,city,place}];
 }).sort((a,b)=>a.npc.name[lang].localeCompare(b.npc.name[lang],lang));
}
