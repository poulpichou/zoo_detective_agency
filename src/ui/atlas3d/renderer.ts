import {assembleWorld} from './model';
import {assetUrl} from '../assetUrl';
import {STRIDE} from './mesh';
export const VERTEX_SHADER='attribute vec3 aPosition;attribute vec3 aColor;attribute vec2 aUV;attribute float aMaterial;uniform mat4 uViewProjection;varying mediump vec3 vColor;varying mediump vec2 vUV;varying mediump float vMaterial;void main(){vColor=aColor;vUV=aUV;vMaterial=aMaterial;gl_Position=uViewProjection*vec4(aPosition,1.0);}';
export const FRAGMENT_SHADER='precision mediump float;varying mediump vec3 vColor;varying mediump vec2 vUV;varying mediump float vMaterial;uniform sampler2D uTexture;void main(){float m=floor(vMaterial+.5);vec2 uv=(1.0-abs(fract(vUV*.5)*2.0-1.0))*.47+vec2(mod(m,2.0),floor(m/2.0))*.5+.015;float grain=texture2D(uTexture,uv).r;gl_FragColor=vec4(vColor*(.64+.72*grain),1.0);}';
function shader(gl:WebGLRenderingContext,type:number,source:string){
 const result=gl.createShader(type);if(!result)throw new Error('Shader unavailable');
 gl.shaderSource(result,source);gl.compileShader(result);
 if(!gl.getShaderParameter(result,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(result);gl.deleteShader(result);throw new Error(message||'Shader compilation failed')}return result;
}
export function createAtlasRenderer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,powerPreference:'low-power'});
 if(!gl)throw new Error('WebGL unavailable');
 const program=gl.createProgram(),buffer=gl.createBuffer(),texture=gl.createTexture();let vs:WebGLShader|undefined,fs:WebGLShader|undefined,disposed=false;
 const dispose=()=>{disposed=true;if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);if(texture)gl.deleteTexture(texture)};
 try{
  if(!program||!buffer||!texture)throw new Error('WebGL allocation failed');
  vs=shader(gl,gl.VERTEX_SHADER,VERTEX_SHADER);fs=shader(gl,gl.FRAGMENT_SHADER,FRAGMENT_SHADER);gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'WebGL link failed');
  const matrix=gl.getUniformLocation(program,'uViewProjection'),sampler=gl.getUniformLocation(program,'uTexture');
  if(!matrix||!sampler)throw new Error('WebGL uniforms unavailable');
  const {vertices,triangles,groups}=assembleWorld();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);gl.useProgram(program);
  for(const [name,count,offset] of [['aPosition',3,0],['aColor',3,12],['aUV',2,24],['aMaterial',1,32]] as const){const location=gl.getAttribLocation(program,name);if(location<0)throw new Error('WebGL attributes unavailable');gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,count,gl.FLOAT,false,STRIDE*4,offset)}
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(sampler,0);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);gl.clearColor(.22,.49,.60,1);
  let latest:Float32Array|undefined;
  function draw(viewProjection:Float32Array){latest=viewProjection;gl!.viewport(0,0,canvas.width,canvas.height);gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT);gl!.uniformMatrix4fv(matrix,false,viewProjection);gl!.drawArrays(gl!.TRIANGLES,0,triangles*3)}
  const image=new Image();image.onload=()=>{if(disposed)return;try{gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(latest)draw(latest)}catch{/* Neutral texture remains usable if image upload fails. */}};
  image.src=assetUrl('/assets/maps/3d-materials.webp');
  return {triangles,groups,vertexBytes:vertices.byteLength,draw,dispose};
 }catch(error){dispose();throw error}
}
