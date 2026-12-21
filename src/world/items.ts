import {copy,type Copy} from './model';
export type ItemId=string;
export type Item={id:ItemId;name:Copy;icon:string;category:string;edible?:boolean;permanent?:boolean};
const groups:[string,boolean,string][]=[
 ['fruit',true,'banana|Banane|Banana|🍌;mango|Mangue|Mango|🥭;apple|Pomme|Apple|🍎;pear|Poire|Pear|🍐;pineapple|Ananas|Pineapple|🍍;coconut|Noix de coco|Coconut|🥥;strawberry|Fraise|Strawberry|🍓;blueberry|Myrtille|Blueberry|🫐;orange|Orange|Orange|🍊;grapes|Raisin|Grapes|🍇'],
 ['plants',true,'pickle|Cornichon|Pickle|🥒;corn|Maïs|Corn cob|🌽;carrot|Carotte|Carrot|🥕;cucumber|Concombre|Cucumber|🥒;bamboo|Pousse de bambou|Bamboo shoot|🎋;eucalyptus|Eucalyptus|Eucalyptus|🌿;basil|Basilic|Basil|🌿;lettuce|Salade|Lettuce|🥬;mushroom|Champignon|Mushroom|🍄;pumpkin|Citrouille|Pumpkin|🎃'],
 ['meals',true,'hotdog|Hot dog|Hot dog|🌭;pesto|Pâtes au pesto|Pesto pasta|🍝;momo|Momos|Momo dumplings|🥟;sushi|Sushi|Sushi|🍣;crunchy-sushi|Sushi croustillant|Crunchy sushi|🍣;ramen|Ramen|Ramen|🍜;pizza|Pizza|Pizza slice|🍕;fries|Frites|Fries|🍟;crepe|Crêpe|Crêpe|🥞;icecream|Glace|Ice cream|🍦'],
 ['snacks',true,'peanut-butter|Beurre de cacahuète|Peanut butter|🥜;honey|Miel|Honey|🍯;chocolate|Chocolat|Chocolate|🍫;cheese|Fromage|Cheese|🧀;bread|Petit pain|Bread roll|🥖;jam|Confiture|Jam|🍓;acorn|Gland|Acorn|🌰;hazelnuts|Noisettes|Hazelnuts|🌰;tea|Thé|Tea sachet|🍵;juice|Jus de fruits|Fruit juice|🧃'],
 ['tools',false,'rope|Corde|Rope|🪢;key|Petite clé|Small key|🗝️;screwdriver|Tournevis|Screwdriver|🪛;hammer|Marteau en bois|Wooden hammer|🔨;wrench|Clé anglaise|Wrench|🔧;scissors|Ciseaux|Scissors|✂️;oil|Burette d’huile|Oil can|🏺;lantern|Lanterne|Hand lantern|🏮;tape|Mètre ruban|Measuring tape|📏;brush|Brosse|Brush|🪮'],
 ['craft',false,'plank|Planche|Wooden plank|🪵;cloth|Tissu|Cloth|🧵;thread|Fil|Thread|🧵;gear|Engrenage|Brass gear|⚙️;spring|Ressort|Spring|🌀;wax|Cire|Wax|🕯️;paper|Papier|Paper|📄;ink|Encre|Ink|✒️;clay|Argile|Clay|🏺;ribbon|Ruban|Ribbon|🎀'],
 ['sport',false,'puck|Palet|Hockey puck|🏒;stick|Crosse|Hockey stick|🏒;skates|Patins|Ice skates|⛸️;sneakers|Baskets montantes|High-top sneakers|👟;scarf|Écharpe|Scarf|🧣;mittens|Moufles|Mittens|🧤;cap|Casquette|Cap|🧢;cushion|Coussin|Cushion|🛏️;bottle|Gourde|Water bottle|🫗;towel|Serviette|Towel|🧺'],
 ['art',false,'harmonica|Harmonica|Harmonica|🎵;guitar|Guitare|Guitar|🎸;drum|Tambour|Drum|🥁;flute|Flûte|Flute|🪈;comic|BD|Comic book|📚;sketchbook|Carnet à dessin|Sketchbook|📒;pencils|Crayons de couleur|Colored pencils|✏️;paint|Peinture|Paint pot|🎨;paintbrush|Pinceau|Paintbrush|🖌️;sheetmusic|Partition|Sheet music|🎼'],
 ['nature',false,'shell|Coquillage|Shell|🐚;feather|Plume|Feather|🪶;pinecone|Pomme de pin|Pinecone|🌲;pebble|Caillou lisse|Smooth pebble|🪨;flower|Fleur|Flower|🌸;leaf|Feuille|Leaf|🍃;compass|Boussole|Compass|🧭;sailcloth|Toile de voile|Sailcloth|⛵;postcard|Carte postale|Postcard|✉️;jar|Bocal vide|Empty glass jar|🫙'],
 ['curiosity',false,'robot|Robot jouet|Toy robot|🤖;bird|Oiseau mécanique|Wind-up bird|🐦;puzzle|Puzzle en bois|Wooden puzzle|🧩;ship|Bateau miniature|Miniature ship|⛵;dinosaur|Dinosaure sculpté|Carved dinosaur|🦕;mammoth|Mammouth jouet|Toy mammoth|🦣;bell|Clochette|Little bell|🔔;crystal|Cristal grossissant|Magnifying crystal|🔮;mask|Masque rigolo|Funny mask|🎭;button|Bouton décoratif|Decorative button|🔘']
];
export const ordinaryItems:Item[]=groups.flatMap(([category,edible,list])=>list.split(';').map(entry=>{const [id,fr,en,icon]=entry.split('|');return {id,name:copy(fr,en),icon,category,edible}}));
export const items:Item[]=[...ordinaryItems,{id:'needle',name:copy('Aiguille','Needle'),icon:'🪡',category:'tools'},{id:'flying-harmonica',name:copy('Harmonica volant','Flying harmonica'),icon:'🎵',category:'crafted'},{id:'candy',name:copy('Bonbon','Candy'),icon:'🍬',category:'snacks',edible:true},{id:'peanuts',name:copy('Cacahuètes','Peanuts'),icon:'🥜',category:'snacks',edible:true},{id:'hotdog-mayo',name:copy('Hot dog mayo','Hot dog mayo'),icon:'🌭',category:'meals',edible:true},{id:'hotdog-tomato',name:copy('Hot dog tomate','Hot dog tomato'),icon:'🌭',category:'meals',edible:true},{id:'zda-badge',name:copy('Badge ZDA','ZDA badge'),icon:'🛡️',category:'kit',permanent:true},{id:'zda-lens',name:copy('Loupe ZDA','ZDA magnifier'),icon:'🔍',category:'kit',permanent:true},{id:'zda-notebook',name:copy('Carnet ZDA','ZDA notebook'),icon:'📓',category:'kit',permanent:true}];
export const itemById=Object.fromEntries(items.map(i=>[i.id,i])) as Record<ItemId,Item>;
export type Bag=Record<ItemId,number>;
export const quantity=(bag:Bag,id:ItemId)=>bag[id]||0;
export function adjustBag(bag:Bag,id:ItemId,delta:number):Bag{
 if(!Object.hasOwn(itemById,id)||itemById[id].permanent||!Number.isSafeInteger(delta))return bag;
 const next=quantity(bag,id)+delta;if(next<0||!Number.isSafeInteger(next))return bag;
 const out={...bag};if(next)out[id]=next;else delete out[id];return out;
}
export const kit=items.filter(i=>i.permanent);
export function startingBag(seed:number,required:Bag={}):Bag{
 let bag={...required},remaining=10-Object.values(bag).reduce((a,b)=>a+b,0),n=seed>>>0;
 const pool=ordinaryItems.filter(i=>!bag[i.id]);
 while(remaining-->0&&pool.length){n=(Math.imul(n,1664525)+1013904223)>>>0;const item=pool.splice(n%pool.length,1)[0];bag=adjustBag(bag,item.id,1)}
 return bag;
}
