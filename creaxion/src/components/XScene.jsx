// La X originale del logo (public/logo-x.png) come lastra 3D che gira tra anelli di luce.
// L'immagine non viene ridisegnata: è applicata così com'è su fronte e retro (il retro non è
// specchiato, così si legge sempre giusta). Si trascina col mouse o col dito, risponde allo scroll.
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../lib/smooth.js";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float t;
uniform vec2 rot;
uniform sampler2D tex;

const vec3 AQUA = vec3(0.0, 1.0, 0.965);
const vec3 VIOLET = vec3(0.655, 0.482, 0.98);
const vec3 HB = vec3(0.735, 0.80, 0.075);

mat3 R1; mat3 R2; mat3 R3;

mat3 rotX(float a){ float c = cos(a), s = sin(a); return mat3(1.0,0.0,0.0, 0.0,c,s, 0.0,-s,c); }
mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.0,-s, 0.0,1.0,0.0, s,0.0,c); }
mat3 rotZ(float a){ float c = cos(a), s = sin(a); return mat3(c,s,0.0, -s,c,0.0, 0.0,0.0,1.0); }

float torus(vec3 p, vec2 tt){ vec2 q = vec2(length(p.xz) - tt.x, p.y); return length(q) - tt.y; }

float map(vec3 p, out float id){
  float a = torus(R1 * p, vec2(1.30, 0.050));
  float b = torus(R2 * p, vec2(1.52, 0.028));
  float c = torus(R3 * p, vec2(1.12, 0.022));
  id = 1.0; float d = a;
  if (b < d) { d = b; id = 2.0; }
  if (c < d) { d = c; id = 3.0; }
  return d;
}

vec3 env(vec3 d){
  vec3 c = vec3(0.05, 0.05, 0.08);
  c += AQUA * pow(smoothstep(-0.3, 1.0, d.y), 1.6) * 1.5;
  c += VIOLET * pow(smoothstep(-0.3, 1.0, -d.x), 1.6) * 1.3;
  c += vec3(1.0) * pow(max(dot(d, normalize(vec3(0.5, 0.7, 0.6))), 0.0), 60.0) * 2.0;
  return c;
}

float alphaAt(vec2 xy){
  vec2 uv = vec2(xy.x / (2.0 * HB.x) + 0.5, 0.5 - xy.y / (2.0 * HB.y));
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
  return texture2D(tex, uv).a;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
  vec3 ro = vec3(0.0, 0.0, 4.4);
  vec3 rd = normalize(vec3(uv, -1.32));

  R1 = rotX(1.05 + 0.25 * sin(t * 0.31)) * rotZ(t * 0.42);
  R2 = rotX(-0.55) * rotY(0.6) * rotZ(-t * 0.28 + 1.0);
  R3 = rotZ(0.9) * rotX(1.9 + t * 0.36);

  // la X: lastra in spazio oggetto
  mat3 M = rotX(rot.y) * rotY(rot.x);
  vec3 po = M * ro, rdo = M * rd;
  vec3 inv = 1.0 / (rdo + vec3(1e-6));
  vec3 t0 = (-HB - po) * inv, t1 = (HB - po) * inv;
  vec3 tmin = min(t0, t1), tmax = max(t0, t1);
  float tn = max(max(tmin.x, tmin.y), tmin.z);
  float tf = min(min(tmax.x, tmax.y), tmax.z);
  float tX = 1e5;
  vec3 colX = vec3(0.0);
  if (tn < tf && tf > 0.0) {
    for (int i = 0; i < 40; i++) {
      float tt = tn + (tf - tn) * (float(i) + 0.02) / 40.0;
      vec3 p = po + rdo * tt;
      float a = alphaAt(p.xy);
      if (a > 0.5) {
        tX = tt;
        bool face = i == 0 && tmin.z >= tn - 1e-4;
        if (face) {
          vec2 tuv = vec2(p.x / (2.0 * HB.x) + 0.5, 0.5 - p.y / (2.0 * HB.y));
          if (p.z < 0.0) tuv.x = 1.0 - tuv.x; // retro non specchiato
          vec3 n = vec3(0.0, 0.0, sign(p.z));
          vec3 base = texture2D(tex, tuv).rgb;
          float facing = abs(rdo.z);
          float spec = pow(max(dot(reflect(rdo, n), normalize(vec3(-0.45, 0.6, 0.66))), 0.0), 28.0);
          float sweep = smoothstep(0.08, 0.0, abs(tuv.x + tuv.y * 0.6 - fract(t * 0.18) * 2.6 + 0.4)) * 0.22;
          colX = base * (0.88 + 0.12 * facing) + spec * 0.3 + sweep;
        } else {
          float rim = pow(1.0 - abs(rdo.z), 2.0);
          colX = vec3(0.035, 0.03, 0.06) + mix(VIOLET, AQUA, 0.5 + 0.5 * p.y) * rim * 0.35;
        }
        break;
      }
    }
  }

  // anelli: raymarch solo dentro la sfera che li contiene
  vec3 col = vec3(0.0);
  float alpha = 0.0;
  float glowA = 0.0, glowV = 0.0;
  float b = dot(ro, rd), cc = dot(ro, ro) - 1.62 * 1.62, h = b * b - cc;
  float tR = 1e5; float hitId = 0.0;
  if (h > 0.0) {
    float tt = max(-b - sqrt(h), 0.0), tEnd = min(-b + sqrt(h), tX);
    for (int i = 0; i < 72; i++) {
      if (tt > tEnd) break;
      float id;
      float d = map(ro + rd * tt, id);
      float g = exp(-d * 26.0) * 0.03;
      if (id == 2.0) glowV += g; else glowA += g;
      if (d < 0.0015) { tR = tt; hitId = id; break; }
      tt += d * 0.9;
    }
  }

  if (tR < tX) {
    vec3 p = ro + rd * tR; float id;
    vec2 e = vec2(0.0015, 0.0);
    vec3 n = normalize(vec3(map(p + e.xyy, id) - map(p - e.xyy, id), map(p + e.yxy, id) - map(p - e.yxy, id), map(p + e.yyx, id) - map(p - e.yyx, id)));
    vec3 r = reflect(rd, n);
    float fres = 0.35 + 0.65 * pow(1.0 - max(dot(-rd, n), 0.0), 3.0);
    vec3 tint = hitId == 2.0 ? VIOLET : (hitId == 3.0 ? AQUA : vec3(0.9, 0.95, 1.0));
    col = env(r) * fres * mix(vec3(1.0), tint, 0.35) + vec3(0.02);
    alpha = 1.0;
  } else if (tX < 1e4) {
    col = colX;
    alpha = 1.0;
  }
  vec3 glow = AQUA * glowA + VIOLET * glowV;
  col += glow;
  alpha = max(alpha, clamp(max(glow.r, max(glow.g, glow.b)), 0.0, 1.0));
  gl_FragColor = vec4(col, alpha);
}`;

export function XScene({ className = "", scale = 0.7 }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const still = useReducedMotion();
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (still) return;
    const cv = canvas.current, box = wrap.current;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
    } catch (e) { console.warn("XScene", e); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(prog, n);
    const uRes = u("res"), uT = u("t"), uRot = u("rot");

    const texture = gl.createTexture();
    let texReady = false;
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      texReady = true;
    };
    img.src = "/logo-x.png";

    const resize = () => {
      const r = box.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uRes, cv.width, cv.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    resize();

    // rotazione: giro continuo + trascinamento con inerzia + spinta dallo scroll + inclinazione verso il mouse
    const s = { yaw: -0.5, pitch: 0, vel: 0.55, tiltX: 0, tiltY: 0, aimX: 0, aimY: 0, drag: false, lastX: 0, lastT: 0 };
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e) => {
      if (fine) { s.aimX = (e.clientX / innerWidth - 0.5) * 0.5; s.aimY = (e.clientY / innerHeight - 0.5) * 0.35; }
      if (!s.drag) return;
      const now = performance.now(), dx = e.clientX - s.lastX;
      s.yaw += dx * 0.008;
      s.vel = (dx * 0.008) / Math.max(0.008, (now - s.lastT) / 1000);
      s.lastX = e.clientX; s.lastT = now;
    };
    const onDown = (e) => { s.drag = true; s.lastX = e.clientX; s.lastT = performance.now(); box.setPointerCapture?.(e.pointerId); box.classList.add("is-drag"); };
    const onUp = () => { s.drag = false; box.classList.remove("is-drag"); };
    let lastScroll = scrollY;
    const onScroll = () => { const d = scrollY - lastScroll; lastScroll = scrollY; s.vel += d * 0.012; };
    window.addEventListener("pointermove", onMove, { passive: true });
    box.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0, visible = true, last = performance.now(), time = 0, started = false;
    const frame = (now) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
      if (!s.drag) {
        s.vel += (0.55 - s.vel) * (1 - Math.exp(-dt * 1.6)); // torna al giro di crociera
        s.yaw += s.vel * dt;
      }
      s.tiltX += (s.aimX - s.tiltX) * 0.06;
      s.tiltY += (s.aimY - s.tiltY) * 0.06;
      s.pitch = Math.sin(time * 0.5) * 0.12 + s.tiltY;
      gl.uniform1f(uT, time);
      gl.uniform2f(uRot, s.yaw + s.tiltX, s.pitch);
      if (texReady) {
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!started) { started = true; setLive(true); }
      }
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(box);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll);
      gl.deleteTexture(texture); gl.deleteBuffer(buf); gl.deleteProgram(prog);
    };
  }, [still, scale]);

  return (
    <div ref={wrap} className={`x-scene ${live ? "is-live" : ""} ${className}`}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {/* senza WebGL o con «riduci movimento»: la X originale, ferma */}
      <img src="/logo-x.png" alt="" aria-hidden="true" className="x-scene-still" />
    </div>
  );
}
