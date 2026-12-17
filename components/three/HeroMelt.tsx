"use client";
/* Hero: the JASPA Creative wordmark melts as the hero scrolls.
   The JASPA letters are drawn from the brand geometry (CREATIVE stays as crisp type) into a mask (bone letters in red, volt diamonds in
   green) and rendered as liquid: they soften and slump with the melt, and drips grow from the
   bottom edges. Each drip is simulated on the CPU: it swells, accelerates as it gets heavy, necks,
   lets a drop go that falls under gravity, then pulls back and fills again. A few drips bead even
   before scrolling, so the mark is never quite still. The shader shades the liquid as glossy bone
   paint (volt where it comes from a diamond). Progress comes from signal.drip.
   Skipped under reduced motion or without WebGL2: the SVG wordmark shows as it is. */
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { canRunWebGL, signal } from "@/lib/signal";
import { WORD } from "@/components/ui/brand";

const N = 32;

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
#define N ${N}
uniform vec2 uRes;           // canvas pixels
uniform float uPx, uTime, uM, uU;  // px per css px, time, melt 0..1, css px per logo unit
uniform sampler2D uSharp, uSoft;   // r: letters, g: diamonds (on black)
uniform vec4 uDrip[N];       // x, top y, length, width   (css px)
uniform vec4 uDrop[N];       // x, y, radius, stretch
uniform float uCol[N];       // 0 bone, 1 volt
out vec4 o;

float smin(float a, float b, float k, out float h) { h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float sdTaper(vec2 p, vec2 a, vec2 b, float ra, float rb) {
  vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.);
  return length(pa - ba * h) - mix(ra, rb, h);
}
vec2 tuv(vec2 p) { return p / (uRes / uPx); }

// distance to the liquid in css px, and how volt it is
float field(vec2 p, out float volt) {
  float t = uTime, m = uM;
  // the letters slump: sample from a little above, more where the melt is heavier
  float sag = m * m * uU * (5. + 3. * sin(p.x * .021 + t * .35) + 2. * sin(p.x * .057 - t * .5));
  vec2 q = p - vec2(1.2 * m * uU * sin(p.y * .04 + t * .6), sag);
  vec4 a = texture(uSharp, tuv(q)), b = texture(uSoft, tuv(q));
  float soft = smoothstep(0., 1., m) * .9;
  float f = mix(max(a.r, a.g), max(b.r, b.g) * 1.15, soft);
  float d = (.5 - f) * mix(2.2, 8. * uU, soft);
  volt = smoothstep(.3, .7, b.g / max(b.r + b.g, .001));
  for (int i = 0; i < N; i++) {
    vec4 dr = uDrip[i];
    if (dr.w <= 0.) continue;
    if (abs(p.x - dr.x) < dr.w * 4. && p.y > dr.y - dr.w * 3. && p.y < dr.y + dr.z + dr.w * 3.) {
      // a drip only gets its width and heavy head as it grows, so the letters' edges stay clean at rest
      float w = dr.w * smoothstep(0., 2.5 * dr.w, dr.z);
      if (w < .3) continue;
      vec2 tip = vec2(dr.x, dr.y + dr.z);
      float c = sdTaper(p, vec2(dr.x, dr.y - dr.w), tip, w, w * .42);
      float h0; c = smin(c, length(p - tip - vec2(0., w * .2)) - w * (.75 + .25 * smoothstep(0., 6. * dr.w, dr.z)), w * .7, h0);
      float h; d = smin(d, c, dr.w * 1.6, h);
      volt = mix(uCol[i], volt, h);
    }
    vec4 dp = uDrop[i];
    if (dp.z > 0. && abs(p.x - dp.x) < dp.z * 3. && abs(p.y - dp.y) < dp.z * (3. + dp.w)) {
      vec2 e = (p - dp.xy) / vec2(1. - .25 * dp.w, 1. + dp.w);
      float c = length(e) * (1. - .12 * dp.w) - dp.z;
      float h; d = smin(d, c, dp.z * .5, h);
      volt = mix(uCol[i], volt, h);
    }
  }
  return d;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uPx;
  float volt;
  float d = field(p, volt);
  float aa = .8 / uPx;
  float cov = smoothstep(aa, -aa, d);
  if (cov <= 0.) { o = vec4(0.); return; }
  float R = mix(2.5, 6.5, uM) * uU;        // how far in from the edge the surface rounds over: crisp at rest, puffy as it melts
  float e = 1.;
  float v2;
  float h = sqrt(clamp(-d / R, 0., 1.));
  float hx = sqrt(clamp(-field(p + vec2(e, 0.), v2) / R, 0., 1.));
  float hy = sqrt(clamp(-field(p + vec2(0., e), v2) / R, 0., 1.));
  vec3 n = normalize(vec3(-(hx - h) * R * .9, (hy - h) * R * .9, 1.));
  vec3 r = reflect(vec3(0., 0., -1.), n);
  vec3 L = normalize(vec3(-.45, .6, .66));
  float diff = max(dot(n, L), 0.);
  float fre = pow(1. - n.z, 2.);
  vec3 base = mix(vec3(.95, .935, .9), vec3(.83, 1., .23), volt);
  vec3 col = base * (.5 + .5 * diff);
  col *= mix(1., .62, fre);                                            // the edges turn away and darken
  // studio reflections: a soft top strip, magenta and cyan panels, a cool bounce
  float top = smoothstep(.18, .0, abs(r.y - .5));
  float magenta = smoothstep(.25, 0., abs(r.x + .55)) * smoothstep(-.4, .3, r.y);
  float cyan = smoothstep(.25, 0., abs(r.x - .6)) * smoothstep(-.4, .3, r.y);
  vec3 env = top * vec3(1.) + magenta * vec3(1., .17, .84) + cyan * vec3(0., .94, 1.);
  col += env * fre * .45;
  col += pow(max(dot(r, normalize(vec3(-.35, .5, .8))), 0.), 60.) * .9;    // key highlight
  col += pow(max(dot(r, normalize(vec3(.5, .35, .8))), 0.), 140.) * .6;    // a second, smaller one
  col = min(col, vec3(1.));
  o = vec4(col * cov, cov);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

type Drip = { x: number; y: number; w: number; max: number; rate: number; c: number; len: number; v: number; dy: number; dv: number; dr: number; wait: number };

const gem = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy); ctx.closePath(); ctx.fill();
};

// a small seeded random, so the drips land in the same places on every load
const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export function HeroMelt({ markRef }: { markRef: React.RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotion();
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => { setOk(!reduced && canRunWebGL()); }, [reduced]);

  useEffect(() => {
    if (!ok || !ref.current || !markRef.current) return;
    const cv = ref.current, mk = markRef.current;
    const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
    } catch { return; }
    gl.useProgram(prog);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = { res: U("uRes"), px: U("uPx"), time: U("uTime"), m: U("uM"), un: U("uU"), drip: U("uDrip"), drop: U("uDrop"), col: U("uCol") };

    const mkTex = (unit: number, name: string) => {
      const t = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(U(name), unit);
      return t;
    };
    const texSharp = mkTex(0, "uSharp"), texSoft = mkTex(1, "uSoft");
    const mc = document.createElement("canvas"), mctx = mc.getContext("2d", { willReadFrequently: true })!;
    const bc = document.createElement("canvas"), bctx = bc.getContext("2d")!;
    const canFilter = typeof bctx.filter === "string";
    const upload = (unit: number, tex: WebGLTexture, r: number) => {
      if (canFilter) { bc.width = mc.width; bc.height = mc.height; bctx.filter = r > 0 ? `blur(${r}px)` : "none"; }
      else { const s = Math.max(1, r); bc.width = Math.max(2, Math.round(mc.width / s)); bc.height = Math.max(2, Math.round(mc.height / s)); }
      bctx.fillStyle = "#000"; bctx.fillRect(0, 0, bc.width, bc.height);
      bctx.drawImage(mc, 0, 0, bc.width, bc.height);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bc);
    };

    let px = 1, unit = 1, H = 1, drips: Drip[] = [];
    const dripBuf = new Float32Array(N * 4), dropBuf = new Float32Array(N * 4), colBuf = new Float32Array(N);

    const draw = () => {
      const W = cv.clientWidth; H = cv.clientHeight;
      const bx = mk.offsetLeft, by = mk.offsetTop, bw = mk.offsetWidth;
      if (!W || !bw) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      px = dpr * (W < 768 ? 0.75 : 0.8);
      cv.width = Math.max(2, Math.round(W * px)); cv.height = Math.max(2, Math.round(H * px));
      gl.viewport(0, 0, cv.width, cv.height);
      mc.width = cv.width; mc.height = cv.height;
      unit = bw / (WORD.w + 12);
      const ox = bx + 10 * unit, oy = by + 4 * unit;
      mctx.setTransform(1, 0, 0, 1, 0, 0);
      mctx.fillStyle = "#000"; mctx.fillRect(0, 0, mc.width, mc.height);
      mctx.setTransform(px * unit, 0, 0, px * unit, px * ox, px * oy);
      mctx.fillStyle = "#f00"; mctx.strokeStyle = "#f00";
      for (const [x, y, w, h] of WORD.rects) mctx.fillRect(x, y, w, h);
      for (const [d, sw] of WORD.strokes) { mctx.lineWidth = sw; mctx.stroke(new Path2D(d)); }
      mctx.fillStyle = "#0f0";
      for (const [cx, cy, r] of WORD.frames) gem(mctx, cx, cy, r);
      upload(0, texSharp, canFilter ? 0.6 * px : 1);
      upload(1, texSoft, Math.max(2, 4 * unit * px));

      // find the bottom edges of the big letters (not CREATIVE) and hang drips from them
      const img = mctx.getImageData(0, 0, mc.width, mc.height).data;
      const at = (x: number, y: number) => {
        const i = (Math.round(y * px) * mc.width + Math.round(x * px)) * 4;
        return img[i] > 128 ? 1 : img[i + 1] > 128 ? 2 : 0;
      };
      const rand = rng(7);
      const next: Drip[] = [];
      const count = W < 768 ? 18 : N;
      let tries = 0;
      while (next.length < count && tries++ < 600) {
        const lx = rand() * WORD.w, x = ox + lx * unit;
        // lowest edge in this column within the letters (0..104 units)
        let edge = -1, c = 0;
        for (let ly = 104; ly > 2; ly -= 0.5) {
          const y = oy + ly * unit, k = at(x, y - unit);
          if (k && !at(x, y)) { edge = y; c = k; break; }
        }
        if (edge < 0) continue;
        if (next.some((d) => Math.abs(d.x - x) < 9 * unit)) continue;
        const w = (2.6 + rand() * 3.6) * unit * (c === 2 ? 0.8 : 1);
        next.push({ x, y: edge - unit * 0.5, w, max: (22 + rand() * 70) * unit, rate: 0.55 + rand() * 0.9, c: c === 2 ? 1 : 0,
          len: 0, v: 0, dy: 0, dv: 0, dr: 0, wait: rand() * 3 });
      }
      drips = next;
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    mk.classList.add("is-melt");

    const step = (dt: number, t: number) => {
      const m = signal.drip;
      const g = 2600 * unit / 2.2;                 // gravity, in css px per second squared
      drips.forEach((d, i) => {
        // idle beading before the scroll; the melt feeds every drip and the heavy ones run faster
        const idle = i % 4 === 0 ? 1 : 0;
        const feed = (0.06 * idle + m * 1.15) * d.rate;
        if (d.wait > 0) d.wait -= dt;
        else d.v += (feed * 34 * unit * (1 + d.len / (14 * unit)) - d.v) * Math.min(1, dt * 2.5);
        const cap = idle * 5 * unit + m * d.max * 1.4;
        if (d.len > cap) d.v = Math.min(d.v, (cap - d.len) * 3);   // scrolling back pulls the drips up
        d.len = Math.max(0, d.len + d.v * dt);
        // the neck gives: a drop lets go, the drip snaps back and fills again
        if (d.len > d.max * (0.7 + 0.5 * m) && m > 0.08 && d.dr === 0) {
          d.dy = d.y + d.len; d.dv = d.v; d.dr = d.w * (1.05 + 0.15 * Math.sin(t + i));
          d.len *= 0.38; d.v = 0; d.wait = 0.15 + 0.5 * ((i * 0.37) % 1);
        }
        if (d.dr > 0) { d.dv += g * dt; d.dy += d.dv * dt; if (d.dy - d.dr * 3 > H) d.dr = 0; }
        dripBuf.set([d.x, d.y, d.len, d.w], i * 4);
        dropBuf.set([d.x, d.dy, d.dr, Math.min(1.4, d.dv / (900 * unit / 2.2))], i * 4);
        colBuf[i] = d.c;
      });
      for (let i = drips.length; i < N; i++) { dripBuf[i * 4 + 3] = 0; dropBuf[i * 4 + 2] = 0; }
    };

    const sec = cv.closest("section") as HTMLElement;
    let raf = 0, visible = false, prev = performance.now();
    const t0 = prev;
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.visibilityState !== "visible") return;
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      const t = (now - t0) / 1000;
      step(dt, t);
      gl.uniform2f(u.res, cv.width, cv.height);
      gl.uniform1f(u.px, px);
      gl.uniform1f(u.time, t);
      gl.uniform1f(u.m, signal.drip);
      gl.uniform1f(u.un, unit);
      gl.uniform4fv(u.drip, dripBuf);
      gl.uniform4fv(u.drop, dropBuf);
      gl.uniform1fv(u.col, colBuf);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(sec);
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      mk.classList.remove("is-melt");
      document.removeEventListener("visibilitychange", start);
      gl.deleteTexture(texSharp); gl.deleteTexture(texSoft);
      gl.deleteProgram(prog);
    };
  }, [ok, markRef]);

  return ok ? <canvas ref={ref} className="hero-drip" aria-hidden="true" /> : null;
}
