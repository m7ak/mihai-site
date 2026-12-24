const $ = id => document.getElementById(id), cv = $("sky"), cards = [...document.querySelectorAll(".glass")];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(hover: hover) and (pointer: fine)");
const gl = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });

function program(id) {
  const p = gl.createProgram();
  const add = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
    gl.attachShader(p, s);
  };
  add(gl.VERTEX_SHADER, "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}");
  add(gl.FRAGMENT_SHADER, $(id).textContent);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {};
  for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  return { p, u };
}

let A, B, tex, fbo, W, H, px, scale = 1;
let time = 40, last = 0, next = 0, slow = 0, wind = 0, snow = 4;
const light = { x: 0, y: 0, on: false }, box = new Float32Array(8);

function size() {
  W = innerWidth; H = innerHeight; px = Math.min(devicePixelRatio || 1, 1.5) * scale;
  cv.width = Math.round(W * px); cv.height = Math.round(H * px);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
}
function setup() {
  A = program("scene"); B = program("lens");
  gl.bindVertexArray(gl.createVertexArray());
  tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  size();
  fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
}
function render() {
  gl.viewport(0, 0, cv.width, cv.height);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.useProgram(A.p); gl.bindTexture(gl.TEXTURE_2D, null);
  gl.uniform2f(A.u.uR, W, H); gl.uniform1f(A.u.uPx, px); gl.uniform1f(A.u.uT, time); gl.uniform1f(A.u.uWind, wind);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(B.p); gl.bindTexture(gl.TEXTURE_2D, tex); gl.generateMipmap(gl.TEXTURE_2D);
  cards.forEach((el, i) => { const r = el.getBoundingClientRect(); box.set([r.left + r.width / 2, r.top + r.height / 2, r.width / 2, r.height / 2], i * 4); });
  gl.uniform2f(B.u.uR, W, H); gl.uniform1f(B.u.uPx, px); gl.uniform4fv(B.u["uCard[0]"], box);
  gl.uniform1f(B.u.uRad, 36); gl.uniform1f(B.u.uSnow, snow);
  gl.uniform2f(B.u.uL, light.on ? light.x : W * .3, light.on ? light.y : 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function frame(ms) {
  requestAnimationFrame(frame);
  if (ms < next - 1.5) return;                      // cel mult 60 de cadre pe secundă, pe orice monitor
  next = ms - next > 50 ? ms + 1000 / 60 : next + 1000 / 60;
  const raw = ms - last, dt = Math.min(raw, 50) / 1000; last = ms;
  slow = raw > 24 && raw < 200 ? slow + 1 : Math.max(0, slow - .5);
  if (slow > 40 && scale > .55) { scale *= .8; slow = 0; size(); }   // calculator mai slab: rezoluție mai mică
  const pace = calm.matches ? .6 : 1;
  time += dt * pace;
  wind += (12 + 8 * Math.sin(time * .17)) * dt * pace;
  snow += (15 - snow) * dt * .05;                   // se strânge încet pe carduri
  render();
}
addEventListener("pointermove", e => { if (fine.matches) { light.x = e.clientX; light.y = e.clientY; light.on = true; } });
document.documentElement.addEventListener("pointerleave", () => light.on = false);

try {
  if (!gl) throw new Error("WebGL2 lipsește");
  setup(); addEventListener("resize", size);
  cv.addEventListener("webglcontextlost", e => e.preventDefault());
  cv.addEventListener("webglcontextrestored", setup);
  requestAnimationFrame(frame);
} catch (e) { console.warn(e); cv.remove(); document.body.classList.add("plain"); }
