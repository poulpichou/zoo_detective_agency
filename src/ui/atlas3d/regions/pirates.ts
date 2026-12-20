import {region,node} from './types';
import {house,pavilion,boat,tree,trees,arch,cliff,platform} from './kit';
import {rgb} from '../mesh';
export const pirates=region('pirate-isles',[
 node('pirate-village',-1.8,-.4,2.0),node('pirate-ship',7.3,2.0,2.2,-.25)
],m=>{
 for(const [x,z] of [[-3,-.6],[-1.6,-1],[-.3,-.1],[-2.4,.9]])house(m,x,0,z,1.25,1.0,.95,0xa98254,0x8b6443,2);
 m.box(-1.0,0,1.6,3.2,.17,.68,0xa07a4e,2);m.box(.5,0,2.2,.65,.17,1.9,0xa07a4e,2);
 boat(m,7.3,-.28,2,1.15,0xd7c39d);
 trees(m,[[-4,.7],[-2.7,-2.0],[.6,-1.4]],'palm',1.3);
});
export const turtle=region('turtle-bay-cluster',[
 node('turtle-bay',-2.6,.0,1.6),node('secret-dock',.5,.35,1.45,-.32),node('spy-turtle-lab',2.65,.45,2.4,-1.05)
],m=>{
 pavilion(m,-2.6,0,-.5,.95,.8,0xb6a065);m.box(-1.8,0,.75,.65,.17,1.2,0xa17c50,2);
 // Pier crosses the coast to the secret floating dock, linked to a genuinely submerged dome.
 m.box(-.95,-.34,.35,2.55,.19,.63,0xa17c50,2);m.box(.5,-.33,.35,1.5,.24,1.12,0x9c8157,2);
 for(const x of [-1.6,-.7,.6])m.box(x,-.73,.35,.12,.6,.12,0x735b42,2);
 arch(m,.52,-.11,.12,.84,.47,0x9d987d);m.box(1.54,-1.12,.35,1.15,.21,.40,0x7b9a9b,1);
 // A stylized ocean cutaway in renderer.ts reveals the dome below sea level.
 m.ellipsoid(2.65,-1.17,.45,1.08,.72,.90,0x659da2,12,6,0x97c3bd);
 m.cone(2.65,-1.83,.45,1.10,.16,0x789d9b,12,1.10);
 m.ellipsoid(2.65,-1.13,.45,.73,.55,.62,0x91c5d3,10,5,0x6ca9bb);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;m.box(2.65+Math.cos(a)*.88,-1.65,.45+Math.sin(a)*.73,.07,.48,.07,0xc3a065)}
 m.quad([1,-1.95,-1.2],[4.3,-1.95,-1.2],[4.3,-1.95,2.1],[1,-1.95,2.1],rgb(0x337f91),3,true);
 trees(m,[[-3.7,-.7],[-3,1.3]],'palm',1.1);
});
