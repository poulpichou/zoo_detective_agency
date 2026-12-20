import {mainStreet,district,squirrelPark} from '../landmarks/grandCentral';
import {musicTown} from '../landmarks/musicTown';
import {woodwork,freiroom,sneakerCity,honeyHollow,kangarooSprings} from '../landmarks/valley';
import {region,node} from './types';
import {trees} from './kit';
export const valley=region('valley',[
 node('music-town',-.4,-5.15,3.3),node('woodwork',-7,-.4,1.9),node('freiroom',1.1,2.5,1.7),node('sneaker-city',-5.8,5.3,2.3),node('honey-hollow',7.0,5.0,1.9),node('kangaroo-springs',8,-3.7,1.9)
],m=>{
 trees(m,[[-5,-2],[2,-1],[4,5],[5,-5],[8,2],[-4,3]],'round',1.1);
},undefined,[musicTown,woodwork,freiroom,sneakerCity,honeyHollow,kangarooSprings]);
export const capital=region('grand-central',[
 node('zootown',-4.2,0,3.8),node('main-street',-.1,-.7,4.2),node('squirrel-park',4.3,1.7,2.2)
],()=>{},undefined,[district,mainStreet,squirrelPark]);
