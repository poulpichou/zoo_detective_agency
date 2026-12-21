import {copy as c} from '../world/model';
const treasure=(name:string,slug:string,descriptionFr:string,descriptionEn:string)=>({name,image:'/assets/items/treasures/'+slug+'.webp',description:c(descriptionFr,descriptionEn)});
export const missionTreasures=[
 treasure('Golden Pickle','golden-pickle','Un cornichon doré, symbole de Squirrel Park.','A golden pickle, symbol of Squirrel Park.'),
 treasure('Golden Corn','golden-corn','Un épi de maïs doré.','A golden ear of corn.'),
 treasure('Golden Flying Harmonica','golden-flying-harmonica','Un harmonica mécanique aux ailes dorées.','A mechanical harmonica with golden wings.'),
 treasure('Golden Banana','golden-banana','Une banane sculptée dans l’or.','A banana sculpted in gold.'),
 treasure('Golden Lama','golden-lama','Un lama doré sculpté, dont le dos s’ouvre comme un coffre.','A sculpted golden llama whose back opens like a treasure box.'),
 treasure('Golden Fishy','golden-fishy','Un poisson mécanique : sa queue-manivelle anime sa bouche et ses nageoires.','A mechanical fish: its crank tail moves its mouth and fins.'),
 treasure('Golden Spaceship','golden-spaceship','Une fusée décorative dorée qui s’ouvre en deux pour ranger des objets.','A decorative golden rocket that opens into two halves to store things.')
] as const;
