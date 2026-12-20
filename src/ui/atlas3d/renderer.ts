import {makePilotMesh} from './model';
// Static flat-shaded geometry, a single draw call, no textures, no external assets.
export const VERTEX_SHADER='attribute vec3 aPosition;attribute vec3 aColor;uniform mat4 uViewProjection;varying mediump vec3 vColor;void main(){vColor=aColor;gl_Position=uViewProjection*vec4(aPosition,1.0);}';
export const FRAGMENT_SHADER='precision mediump float;varying mediump vec3 vColor;void main(){gl_FragColor=vec4(vColor,1.0);}';
function shader(gl:WebGLRenderingContext,type:number,source:string){
 const result=gl.createShader(type);if(!result)throw new Error('Shader unavailable');
 gl.shaderSource(result,source);gl.compileShader(result);
 if(!gl.getShaderParameter(result,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(result);gl.deleteShader(result);throw new Error(message||'Shader compilation failed')}return result;
}
export function createAtlasRenderer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,depth:true,powerPreference:'low-power'});
 if(!gl)throw new Error('WebGL unavailable');
 const program=gl.createProgram(),buffer=gl.createBuffer();let vs:WebGLShader|undefined,fs:WebGLShader|undefined;
 const dispose=()=>{if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program)};
 try{
  if(!program||!buffer)throw new Error('WebGL allocation failed');
  vs=shader(gl,gl.VERTEX_SHADER,VERTEX_SHADER);fs=shader(gl,gl.FRAGMENT_SHADER,FRAGMENT_SHADER);gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'WebGL link failed');
  const position=gl.getAttribLocation(program,'aPosition'),color=gl.getAttribLocation(program,'aColor'),matrix=gl.getUniformLocation(program,'uViewProjection');
  if(position<0||color<0||!matrix)throw new Error('WebGL attributes unavailable');
  const mesh=makePilotMesh();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);gl.useProgram(program);
  gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,3,gl.FLOAT,false,24,0);
  gl.enableVertexAttribArray(color);gl.vertexAttribPointer(color,3,gl.FLOAT,false,24,12);
  gl.enable(gl.DEPTH_TEST);gl.clearColor(.22,.49,.60,1);
  return {triangles:mesh.length/18,draw(viewProjection:Float32Array){gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(matrix,false,viewProjection);gl.drawArrays(gl.TRIANGLES,0,mesh.length/6)},dispose};
 }catch(error){dispose();throw error}
}
