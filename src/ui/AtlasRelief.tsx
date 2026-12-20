import {assetUrl} from './assetUrl';
import {atlasArtwork,atlasClouds,atlasWater} from '../world/atlasLayout';
import {RELIEF_PROFILES,tiltTransform,type ReliefIntensity,type Tilt} from './mapTilt';
import type {Size} from './mapCamera';
import type {CSSProperties} from 'react';
type Frame=Size&{left:number;top:number};
export function AtlasWater({paused}:{paused:boolean}){
 return <div className={'atlas-water-layer'+(paused?' atmosphere-paused':'')} aria-hidden="true">{atlasWater.map((p,i)=><div key={i} className="depth-water" style={{left:p.x+'%',top:p.y+'%',width:p.w+'%',height:p.h+'%','--water-delay':(-i*3.1)+'s'} as CSSProperties}/>)}</div>;
}
// Independent rigid planes at actual CSS perspective depths; the ground image is never warped.
// Clouds have no hit targets and are intentionally sparse/translucent.
export function AtlasClouds({frame,viewport,tilt,intensity,paused}:{frame:Frame;viewport:Size;tilt:Tilt;intensity:ReliefIntensity;paused:boolean}){
 return <div className={'atlas-clouds'+(paused?' atmosphere-paused':'')} aria-hidden="true">{atlasClouds.map((p,i)=><div key={i} className="atlas-cloud-plane" style={{transform:tiltTransform(tilt,intensity,viewport,p.depth*RELIEF_PROFILES[intensity].depth)}}><img src={assetUrl(atlasArtwork.cloud)} alt="" draggable={false} style={{left:frame.left+p.x*frame.width/100,top:frame.top+p.y*frame.height/100,width:p.w*frame.width/100,opacity:p.opacity,'--cloud-delay':p.delay+'s'} as CSSProperties}/></div>)}</div>;
}
