import { useEffect, useRef } from "react";
import { reduceMotion } from "../lib/smooth.js";

// «Luce liquida»: fasci di fili di luce aqua e viola che si piegano come seta,
// con una goccia di vetro che galleggia, ingrandisce e scompone la luce ai bordi.
// Un solo shader WebGL a risoluzione ridotta, fermo fuori schermo e con
// «riduci movimento». Senza WebGL resta il gradiente CSS di riserva.
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float t;
uniform vec2 lens;
uniform float lensOn;
uniform float bands;
uniform float calmText;
uniform float fill;
const vec3 AQUA = vec3(0.0, 1.0, 0.965);
const vec3 VIOLET = vec3(0.655, 0.482, 0.98);
const int STRANDS = 16;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

// un fascio di fili: la stessa onda, con i fili che si aprono e si chiudono come un tessuto
vec3 silk(vec2 uv, float seed, float amp, float spread, vec3 cA, vec3 cB, float px) {
  vec3 col = vec3(0.0);
  float base = sin(uv.x * 1.25 + t * 0.21 + seed) * amp
             + sin(uv.x * 2.7 - t * 0.17 + seed * 2.1) * amp * 0.38
             + sin(uv.x * 0.55 + t * 0.09 + seed * 3.7) * amp * 0.9;
  float twist = sin(uv.x * 1.1 - t * 0.27 + seed * 1.3);
  for (int j = 0; j < STRANDS; j++) {
    float f = float(j) / float(STRANDS - 1) - 0.5;
    float y = base + f * spread * twist + f * spread * 0.18;
    float d = abs(uv.y - y);
    float line = exp(-d / px);
    float edge = 1.0 - abs(f) * 1.4;
    col += mix(cA, cB, f + 0.5) * line * (0.26 + 0.2 * edge);
  }
  float halo = exp(-abs(uv.y - base) * 4.0) * 0.09;
  col += mix(cA, cB, 0.5) * halo;
  return col;
}

vec3 scene(vec2 uv, float px) {
  vec3 col = vec3(0.0);
  col += silk(uv, 0.0, 0.17, 0.22, AQUA, VIOLET, px);
  if (bands > 1.5) col += silk(uv * vec2(1.0, 1.15) + vec2(0.0, 0.05), 2.1, 0.21, 0.3, VIOLET, AQUA, px) * 0.8;
  if (bands > 2.5) col += silk(uv * vec2(0.9, 1.3) - vec2(0.0, 0.02), 4.3, 0.14, 0.16, AQUA, AQUA * 0.6 + VIOLET * 0.4, px * 1.3) * 0.55;
  col += VIOLET * exp(-length(uv - vec2(0.25, -0.7)) * 1.8) * 0.10;
  col += AQUA * exp(-length(uv - vec2(-0.6, -0.55)) * 2.2) * 0.05;
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
  float px = 1.15 / res.y;
  vec3 col;
  float R = 0.15;
  vec2 dl = uv - lens;
  float r = length(dl);
  if (lensOn > 0.5 && r < R) {
    // dentro la goccia: ingrandisce e separa i colori ai bordi
    float k = r / R;
    float mag = 0.62 + 0.38 * k * k;
    vec2 q = lens + dl * mag;
    float ca = 0.012 * k * k * k;
    vec2 dir = normalize(dl + 1e-5);
    col.r = scene(q + dir * ca, px * 0.8).r;
    col.g = scene(q, px * 0.8).g;
    col.b = scene(q - dir * ca, px * 0.8).b;
    col = col * 1.15 + vec3(0.035);
    float rim = smoothstep(R - 0.012, R, r);
    col += vec3(1.0) * rim * 0.5;
    float spec = exp(-length(dl - vec2(-0.055, 0.06)) * 38.0);
    col += vec3(1.0) * spec * 0.35;
  } else {
    col = scene(uv, px);
    if (lensOn > 0.5) col *= 1.0 - exp(-max(r - R, 0.0) * 30.0) * 0.35;
  }
  if (calmText > 0.5) {
    float calm = smoothstep(0.08, 0.7, length((uv - vec2(-0.25, 0.02)) * vec2(0.7, 1.15)));
    col *= 0.28 + 0.72 * calm;
  }
  if (fill > 0.5) {
    // dentro le parole giganti: luce più piena e una base di colore sempre leggibile
    float gx = gl_FragCoord.x / res.x;
    col = col * 1.7 + mix(VIOLET, AQUA, gx) * (0.34 + 0.08 * sin(gx * 6.0 + t * 0.4));
  } else {
    col *= smoothstep(1.4, 0.3, length(uv * vec2(0.7, 1.0)));
  }
  col += (hash(gl_FragCoord.xy + fract(t) * 91.0) - 0.5) * 0.035;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

export function LightField({ className = "", scale = 0.6, bands = 3, glassDrop = true, calmText = true, fill = false }) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el || reduceMotion()) return;
    const gl = el.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(prog, n);
    const uRes = u("res"), uT = u("t"), uLens = u("lens"), uLensOn = u("lensOn");
    gl.uniform1f(u("bands"), bands);
    gl.uniform1f(u("calmText"), calmText ? 1 : 0);
    gl.uniform1f(u("fill"), fill ? 1 : 0);

    let aspect = 1;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const k = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
      el.width = Math.max(1, Math.round(r.width * k));
      el.height = Math.max(1, Math.round(r.height * k));
      aspect = r.width / Math.max(1, r.height);
      // la goccia solo su schermi larghi: su telefono coprirebbe il titolo
      gl.uniform1f(uLensOn, glassDrop && r.width >= 1024 ? 1 : 0);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uRes, el.width, el.height);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    // la goccia gira piano da sola; su desktop si lascia attirare dal mouse
    const pointer = { x: 0, y: 0, active: false };
    const fine = glassDrop && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) { pointer.active = false; return; }
      pointer.x = (e.clientX - r.left) / r.height - 0.5 * r.width / r.height;
      pointer.y = 0.5 - (e.clientY - r.top) / r.height;
      pointer.active = true;
    };
    if (fine) window.addEventListener("pointermove", move, { passive: true });

    let frame = 0, on = true;
    const start = performance.now();
    const drop = { x: 0.45, y: 0.3 };
    const draw = (now) => {
      frame = 0;
      if (!on) return;
      const s = (now - start) / 1000;
      const homeX = Math.min(0.5 * aspect - 0.32, 0.6) + Math.sin(s * 0.23) * 0.08;
      const homeY = 0.3 + Math.sin(s * 0.31 + 1.2) * 0.05;
      const tx = pointer.active ? pointer.x : homeX;
      const ty = pointer.active ? pointer.y : homeY;
      drop.x += (tx - drop.x) * 0.035;
      drop.y += (ty - drop.y) * 0.035;
      gl.uniform1f(uT, s);
      gl.uniform2f(uLens, drop.x, drop.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !frame) frame = requestAnimationFrame(draw);
    });
    io.observe(el);
    el.classList.add("is-live");
    return () => {
      on = false; cancelAnimationFrame(frame); io.disconnect(); ro.disconnect();
      if (fine) window.removeEventListener("pointermove", move);
      // niente loseContext(): la tela riusa lo stesso contesto se l'effetto riparte
      gl.deleteBuffer(buf); gl.deleteProgram(prog);
    };
  }, [scale, bands, glassDrop, calmText, fill]);
  return <canvas ref={canvas} aria-hidden="true" className={`light-field ${className}`} />;
}
