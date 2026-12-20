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
 node('turtle-bay',-2.6,.0,1.6),node('secret-dock',.5,.35,1.45),node('spy-turtle-lab',2.65,.45,1.7)
],m=>{
 pavilion(m,-2.6,0,-.5,.95,.8,0xb6a065);m.box(-1.8,0,.75,.65,.17,1.2,0xa17c50,2);
 // A single connected shore rock structure: adjacent cave dock and glass-domed lab.
 cliff(m,.5,0,-.25,2.7,1.45,1.75,0x9f9c82);arch(m,.5,.03,.63,1.15,.65,0x9d987d);
 m.box(1.6,0,.35,1.45,.39,.85,0x9c8157);m.ellipsoid(2.65,.54,.45,1.13,.86,.96,0x659da2,12,6,0x97c3bd);
 m.cone(2.65,0,.45,1.17,.18,0xb28b53,12,1.17);
 for(let i=0;i<6;i++){const a=i*Math.PI/3;m.box(2.65+Math.cos(a)*.88,.12,.45+Math.sin(a)*.73,.07,.44,.07,0xc3a065)}
 trees(m,[[-4,-.7],[-3,1.3],[-1,-1.3],[3.9,-.8]],'palm',1.1);
});
