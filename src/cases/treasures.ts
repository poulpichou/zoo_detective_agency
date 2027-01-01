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

// Keep the V5 pool frozen: the order and length are part of shared case codes.
export const missionTreasuresV6=[
 ...missionTreasures,
 treasure('Golden Book','golden-book','Une édition dorée de Genius Raccoon, avec sa couverture en relief.','A golden edition of Genius Raccoon with an embossed cover.'),
 treasure('Golden Serum','golden-serum','Un élégant flacon de sérum entièrement doré.','An elegant all-gold serum bottle.'),
 treasure('Golden Egg','golden-egg','Un œuf de dragon précieux, doré et orné de pois de tailles variées.','A precious golden dragon egg decorated with dots of different sizes.'),
 treasure('Golden Dinosaur Transformer','golden-dinosaur-transformer','Un dinosaure transformable, une invention mécanique dorée.','A transformable dinosaur, a golden mechanical invention.'),
 treasure('Golden Knight Bear','golden-knight-bear','Un ours chevalier archer sculpté dans l’or.','A golden sculpture of a knight bear archer.')
] as const;
// Authored catalogue may grow without changing the frozen ZDA5/ZDA6 seed pools.
export const goldenHat=treasure('Golden Hat','golden-hat','Une casquette snapback entièrement dorée, à visière plate et deux longues oreilles pointues.','An all-gold snapback cap with a flat brim and two long pointed animal ears.');
export const emeraldWindupTurtle=treasure('Emerald Wind-up Turtle','emerald-wind-up-turtle','Une tortue mécanique en émail vert émeraude et or, avec une petite manivelle sur le flanc.','A mechanical turtle in emerald-green enamel and gold, with a small winding knob on its side.');
export const ivoryDinosaur=treasure('Ivory Dinosaur','ivory-dinosaur','Un étrange dinosaure sculpté en ivoire, aux dents triangulaires, aux boutons arrondis sur le dos et aux pieds bordés d’or.','An unusual carved ivory dinosaur with triangular teeth, rounded studs along its back and gold-trimmed feet.');
export const preciousReindeerHerd=treasure('Precious Reindeer Herd','precious-reindeer-herd','Un troupeau de sept petits rennes sculptés : trois en or, trois en argent et un en cuivre.','A herd of seven small sculpted reindeer: three gold, three silver and one copper.');
export const authoredTreasures=[...missionTreasuresV6,goldenHat,emeraldWindupTurtle,ivoryDinosaur,preciousReindeerHerd] as const;
