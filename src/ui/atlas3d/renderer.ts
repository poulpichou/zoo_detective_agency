import {assembleWorld} from './model';
import {assetUrl} from '../assetUrl';
import {STRIDE} from './mesh';
import {makeSurfaceMask,SURFACE_MASK_SIZE,SURFACE_BOUNDS} from './terrainSurface';
export const VERTEX_SHADER=`attribute vec3 aPosition;attribute vec3 aColor;attribute vec2 aUV;attribute float aMaterial;
uniform mat4 uViewProjection;varying mediump vec3 vColor;varying mediump vec2 vUV;varying mediump float vMaterial;varying mediump vec2 vWorld;
void main(){vColor=aColor;vUV=aUV;vMaterial=aMaterial;vWorld=aPosition.xz;gl_Position=uViewProjection*vec4(aPosition,1.0);}`;
const b=SURFACE_BOUNDS;
export const FRAGMENT_SHADER=`precision mediump float;
varying mediump vec3 vColor;varying mediump vec2 vUV;varying mediump float vMaterial;varying mediump vec2 vWorld;
uniform sampler2D uTexture;uniform sampler2D uTerrain;uniform sampler2D uSurfaceMask;uniform float uTerrainReady;
vec2 mirror(vec2 uv){return 1.0-abs(fract(uv*.5)*2.0-1.0);}
vec2 swatch(vec2 uv,vec2 quadrant){return mirror(uv)*.47+quadrant*.5+.015;}
void main(){
 float m=floor(vMaterial+.5),detail=m>3.5?0.0:m;
 float grain=texture2D(uTexture,swatch(vUV,vec2(mod(detail,2.0),floor(detail/2.0)))).r;
 vec3 color=vColor*(.64+.72*grain);
 if(m>3.5&&uTerrainReady>.5){
  vec2 q=(vWorld-vec2(${b.left.toFixed(1)},${b.top.toFixed(1)}))/vec2(${b.width.toFixed(1)},${b.depth.toFixed(1)});
  vec4 w=texture2D(uSurfaceMask,q);w/=max(dot(w,vec4(1.0)),.001);
  // Broad, distinct swatches use different orientations and world scales; micro-grain remains separate.
  vec2 warped=vWorld+2.1*vec2(sin(vWorld.y*.21+vWorld.x*.05),cos(vWorld.x*.18-vWorld.y*.07));
  vec3 meadow=texture2D(uTerrain,swatch(warped/20.0+vec2(.17,.43),vec2(0.,0.))).rgb;
  vec3 snow=texture2D(uTerrain,swatch(vec2(-warped.y,warped.x)/28.0+vec2(.31,.16),vec2(1.,0.))).rgb;
  vec3 sand=texture2D(uTerrain,swatch(warped/28.0+vec2(.23,.57),vec2(0.,1.))).rgb;
  vec3 tropic=texture2D(uTerrain,swatch(vec2(warped.y,-warped.x)/15.0+vec2(.41,.22),vec2(1.,1.))).rgb;
  vec3 paint=meadow*w.r+snow*w.g+sand*w.b+tropic*w.a;
  color=mix(vColor,paint,.86)*(.84+.32*grain);
  if(m>4.5)color*=clamp(vColor.r/.47,.70,1.08);
 }
 gl_FragColor=vec4(color,1.0);
}`;
function shader(gl:WebGLRenderingContext,type:number,source:string){
 const result=gl.createShader(type);if(!result)throw new Error('Shader unavailable');
 gl.shaderSource(result,source);gl.compileShader(result);
 if(!gl.getShaderParameter(result,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(result);gl.deleteShader(result);throw new Error(message||'Shader compilation failed')}return result;
}
export function createAtlasRenderer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,powerPreference:'low-power'});
 if(!gl)throw new Error('WebGL unavailable');
 const program=gl.createProgram(),buffer=gl.createBuffer(),textures=[gl.createTexture(),gl.createTexture(),gl.createTexture()];let vs:WebGLShader|undefined,fs:WebGLShader|undefined,disposed=false;
 const dispose=()=>{disposed=true;if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);for(const t of textures)if(t)gl.deleteTexture(t)};
 try{
  if(!program||!buffer||textures.some(t=>!t))throw new Error('WebGL allocation failed');
  vs=shader(gl,gl.VERTEX_SHADER,VERTEX_SHADER);fs=shader(gl,gl.FRAGMENT_SHADER,FRAGMENT_SHADER);gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'WebGL link failed');
  const matrix=gl.getUniformLocation(program,'uViewProjection'),ready=gl.getUniformLocation(program,'uTerrainReady');
  if(!matrix||!ready)throw new Error('WebGL uniforms unavailable');
  const {vertices,triangles,groups}=assembleWorld();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);gl.useProgram(program);
  for(const [name,count,offset] of [['aPosition',3,0],['aColor',3,12],['aUV',2,24],['aMaterial',1,32]] as const){const location=gl.getAttribLocation(program,name);if(location<0)throw new Error('WebGL attributes unavailable');gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,count,gl.FLOAT,false,STRIDE*4,offset)}
  for(const [i,name] of ['uTexture','uTerrain','uSurfaceMask'].entries()){
   const sampler=gl.getUniformLocation(program,name);if(!sampler)throw new Error('WebGL texture uniform unavailable');
   gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);gl.uniform1i(sampler,i);
   const mask=i===2,n=mask?SURFACE_MASK_SIZE:1;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,mask?makeSurfaceMask():new Uint8Array([128,128,128,255]));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  }
  gl.uniform1f(ready,0);gl.enable(gl.DEPTH_TEST);gl.clearColor(.22,.49,.60,1);
  let latest:Float32Array|undefined;
  function draw(viewProjection:Float32Array){latest=viewProjection;gl!.viewport(0,0,canvas.width,canvas.height);gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT);gl!.uniformMatrix4fv(matrix,false,viewProjection);gl!.drawArrays(gl!.TRIANGLES,0,triangles*3)}
  for(const [i,path] of ['/assets/maps/3d-materials.webp','/assets/maps/3d-terrain-biomes.webp'].entries()){
   const image=new Image();image.onload=()=>{if(disposed)return;try{
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    if((image.width&(image.width-1))===0&&(image.height&(image.height-1))===0){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
    if(i===1&&gl.getError()===gl.NO_ERROR)gl.uniform1f(ready,1);if(latest)draw(latest);
   }catch{/* Old colored terrain remains usable if the new image cannot upload. */}};
   image.src=assetUrl(path);
  }
  return {triangles,groups,vertexBytes:vertices.byteLength,draw,dispose};
 }catch(error){dispose();throw error}
}
