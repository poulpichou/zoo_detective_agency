import {Mesh} from '../mesh';
import type {Vec3} from '../math';
export type Node={id:string;at:Vec3;labelHeight:number};
export type RegionModel={id:string;nodes:readonly Node[];build:()=>Mesh;relief?:(x:number,z:number)=>number};
export const node=(id:string,x:number,z:number,labelHeight=2,y=0):Node=>({id,at:[x,y,z],labelHeight});
export const region=(id:string,nodes:readonly Node[],draw:(m:Mesh)=>void,relief?:RegionModel['relief']):RegionModel=>({id,nodes,relief,build:()=>{const m=new Mesh();draw(m);return m}});
