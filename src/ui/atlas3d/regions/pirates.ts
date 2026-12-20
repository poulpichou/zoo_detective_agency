import {region,node} from './types';
import {house,pavilion,boat,tree,trees,arch,cliff,platform} from './kit';
export const pirates=region('pirate-isles',[
 node('pirate-village',1.5,1.1,2.0),node('pirate-ship',5.0,4.7,2.2,-.25)
],m=>{
 for(const [x,z] of [[.3,.3],[1.7,.4],[3.1,.9],[1.0,1.7]])house(m,x,0,z,1.25,1.0,.95,0xa98254,0x8b6443,2);
 m.box(1.6,0,2.55,3.2,.17,.68,0xa07a4e,2);m.box(2.9,0,3.15,.65,.17,1.9,0xa07a4e,2);
 boat(m,5.0,-.28,4.7,1.15,0xd7c39d);
 trees(m,[[-4,.7],[-2.7,-2.0],[.6,-1.4]],'palm',1.3);
});
export const turtle=region('turtle-bay-cluster',[
 node('turtle-bay',-2.6,.0,1.6),node('secret-dock',.5,.35,1.45,-.32),node('spy-turtle-lab',2.65,.45,1.0,-1.05)
],m=>{
 pavilion(m,-2.6,0,-.5,.95,.8,0xb6a065);m.box(-1.8,0,.75,.65,.17,1.2,0xa17c50,2);
 // Pier crosses the coast to the secret floating dock, with the hidden lab nearby.
 m.box(-.95,-.34,.35,2.55,.19,.63,0xa17c50,2);m.box(.5,-.33,.35,1.5,.24,1.12,0x9c8157,2);
 for(const x of [-1.6,-.7,.6])m.box(x,-.73,.35,.12,.6,.12,0x735b42,2);
 arch(m,.52,-.11,.12,.84,.47,0x9d987d);
 // Almost invisible lab; only a tiny periscope breaks the surface.
 m.box(2.65,-.49,.45,.085,.29,.085,0x607e7b);m.box(2.71,-.21,.45,.18,.09,.09,0x607e7b);
 trees(m,[[-3.7,-.7],[-3,1.3]],'palm',1.1);
});
