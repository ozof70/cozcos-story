/* WebGL compositor: shows the current anime scene, and while scrolling between
   scenes runs a gl-transitions shader from the outgoing to the incoming one.
   Post: chromatic aberration (peaks mid-transition), film grain, vignette.
   Wiring follows the gl-transitions WebGL recipe; every parameter is set. */
import TRANS from './vendor/gl-transitions.js';

const VS = `
attribute vec2 _p;
varying vec2 _uv;
void main() { gl_Position = vec4(_p, 0.0, 1.0); _uv = _p * 0.5 + 0.5; }`;

const FS = (glsl) => `
precision highp float;
varying vec2 _uv;
uniform sampler2D from, to;
uniform float progress, ratio;
uniform float _ab, _time, _grain, _vig;
vec4 getFromColor(vec2 uv) { return texture2D(from, clamp(uv, 0.0, 1.0)); }
vec4 getToColor(vec2 uv) { return texture2D(to, clamp(uv, 0.0, 1.0)); }
${glsl}
void main() {
  vec2 uv = _uv;
  vec3 c;
  if (_ab > 0.0005) {
    vec2 d = (uv - 0.5) * _ab;
    c = vec3(transition(uv - d).r, transition(uv).g, transition(uv + d).b);
  } else {
    c = transition(uv).rgb;
  }
  float n = fract(sin(dot(uv * vec2(1280.0, 720.0) + _time * 61.7, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) * _grain;
  float v = smoothstep(1.05, 0.32, length((uv - 0.5) * vec2(ratio, 1.0) / max(ratio, 1.0) * 1.6));
  c *= mix(1.0, v, _vig);
  gl_FragColor = vec4(c, 1.0);
}`;

export function createCompositor(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const compile = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const programs = {};
  function program(name) {
    if (programs[name]) return programs[name];
    const t = TRANS[name] || TRANS.Fade;
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FS(t.glsl)));
    gl.bindAttribLocation(p, 0, '_p'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const locs = {}; const loc = (n) => (n in locs ? locs[n] : (locs[n] = gl.getUniformLocation(p, n)));
    return (programs[name] = { p, t, loc });
  }

  const tex = () => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  };
  const texA = tex(), texB = tex();
  function upload(t, source) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  }

  function setParams(P, values = {}) {
    for (const [name, p] of Object.entries(P.t.params)) {
      const v = [].concat(values[name] ?? p.default ?? 0).map(Number);
      const n = v.length, l = P.loc(name);
      if (/^(int|bool|ivec|bvec)/.test(p.type)) gl[`uniform${n}iv`](l, v);
      else if (p.type.startsWith('mat')) gl[`uniformMatrix${Math.sqrt(n)}fv`](l, false, v);
      else gl[`uniform${n}fv`](l, v);
    }
  }

  /* draw: A only (progress 0) or A→B with transition `name` at `progress` */
  function draw({ a, b = null, name = 'Fade', progress = 0, params, time = 0, ab = 0, grain = .045, vig = .35 }) {
    upload(texA, a); if (b) upload(texB, b);
    const P = program(b ? name : 'Fade');
    gl.useProgram(P.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texA); gl.uniform1i(P.loc('from'), 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b ? texB : texA); gl.uniform1i(P.loc('to'), 1);
    gl.uniform1f(P.loc('progress'), b ? progress : 0);
    gl.uniform1f(P.loc('ratio'), gl.drawingBufferWidth / gl.drawingBufferHeight);
    gl.uniform1f(P.loc('_ab'), ab); gl.uniform1f(P.loc('_time'), time % 100);
    gl.uniform1f(P.loc('_grain'), grain); gl.uniform1f(P.loc('_vig'), vig);
    setParams(P, params);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  /* compile every transition up front so the first scroll into a scene never stalls */
  function warm(names) { names.forEach(n => { try { program(n); } catch (e) { console.warn('transition', n, e); } }); }

  return { draw, warm, gl };
}
export const TRANSITION_CREDITS = Object.fromEntries(Object.entries(TRANS).map(([k, v]) => [k, `${v.author || 'unknown'} (${v.license || 'MIT'})`]));
