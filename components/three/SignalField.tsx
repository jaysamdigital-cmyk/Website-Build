"use client";
/* The signal: one particle field behind the whole home page that never stops moving.
   The same particles flow through fifteen formations, driven by scroll:
   0 galaxy, 1 thread, 2 the J mark, 3 to 6 the four brand words, 7 a horizon grid,
   8 neon bars (ads), 9 a film-strip spiral (content), 10 a browser wireframe (web), 11 three orbit rings (proof),
   12 a double helix (process), 13 a phyllotaxis disc and 14 one volt point that becomes the button (signal).
   Between formations each particle blooms out on its own delay and swirls into place.
   The cursor parts the particles; scroll speed stirs the whole field. */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { signal } from "@/lib/signal";

const W = 128;
const HALF_H = 9 * Math.tan((25 * Math.PI) / 180); // camera z 9, fov 50
const N_FORM = 15;

type RGB = [number, number, number];
// rot: 1 galaxy, 2 spin about y, 3 float, 5 spin about z. wave: 1 horizon, 2 bars, 4 helix.
type Look = { a: RGB; b: RGB; alpha: number; size: number; rot: number; wave: number };
const LOOKS: Look[] = [
  { a: [0.72, 0.77, 0.9], b: [0.95, 0.93, 0.89], alpha: 0.32, size: 30, rot: 1, wave: 0 }, // galaxy: cool starlight and bone
  { a: [1, 0.86, 0.7], b: [1, 0.5, 0.25], alpha: 0.95, size: 15, rot: 0, wave: 0 }, // thread
  { a: [0.95, 0.93, 0.89], b: [0.83, 1, 0.23], alpha: 1.0, size: 21, rot: 0, wave: 0 }, // J
  { a: [1, 0.3, 0.14], b: [1, 0.78, 0.55], alpha: 1.1, size: 25, rot: 0, wave: 0 }, // strategy
  { a: [0.32, 0.4, 1], b: [0.65, 0.78, 1], alpha: 1.3, size: 25, rot: 0, wave: 0 }, // naming
  { a: [0.83, 1, 0.23], b: [0.95, 0.93, 0.89], alpha: 1.0, size: 25, rot: 0, wave: 0 }, // identity
  { a: [0.95, 0.93, 0.89], b: [0, 0.94, 1], alpha: 1.0, size: 25, rot: 0, wave: 0 }, // systems
  { a: [0.75, 0.74, 0.72], b: [0.83, 1, 0.23], alpha: 0.5, size: 22, rot: 0, wave: 1 }, // horizon grid
  { a: [0, 0.94, 1], b: [1, 0.17, 0.84], alpha: 1.2, size: 24, rot: 0, wave: 2 }, // ads bars
  { a: [1, 0.71, 0.28], b: [1, 0.42, 0.18], alpha: 1.2, size: 24, rot: 2, wave: 0 }, // film spiral
  { a: [1, 0.85, 0.78], b: [0.81, 0.96, 0.91], alpha: 1.0, size: 22, rot: 3, wave: 0 }, // browser
  { a: [0.83, 1, 0.23], b: [0.95, 0.93, 0.89], alpha: 1.0, size: 22, rot: 2, wave: 0 }, // rings
  { a: [0.95, 0.93, 0.89], b: [0.83, 1, 0.23], alpha: 0.8, size: 20, rot: 0, wave: 4 }, // helix
  { a: [0.83, 1, 0.23], b: [0.95, 0.93, 0.89], alpha: 1.1, size: 22, rot: 5, wave: 0 }, // phyllotaxis
  { a: [0.83, 1, 0.23], b: [1, 1, 1], alpha: 1.4, size: 15, rot: 0, wave: 0 }, // the point
];
// rotation pivots (world x, y) per formation, set when the formations are built
const PIVOTS: [number, number][] = Array.from({ length: 15 }, () => [0, 0]);

const vertex = /* glsl */ `
  uniform sampler2D uFrom, uTo;
  uniform float uMix, uTime, uPR, uVel, uOpacity, uBang;
  uniform float uRotFrom, uRotTo, uWaveFrom, uWaveTo, uSizeFrom, uSizeTo, uAlphaFrom, uAlphaTo;
  uniform vec3 uFromA, uFromB, uToA, uToB;
  uniform vec2 uMouse, uPivotFrom, uPivotTo;
  attribute vec2 aUv;
  attribute float aRand;
  varying float vAlpha;
  varying vec3 vColor;

  vec3 galaxy(vec3 p) {
    float ang = uTime * (0.035 + aRand * 0.03);
    float c = cos(ang), s = sin(ang);
    p.xz = mat2(c, -s, s, c) * p.xz;
    float ct = cos(1.05), st = sin(1.05);
    p.yz = mat2(ct, -st, st, ct) * p.yz;
    return p;
  }
  vec3 wave(vec3 p) {
    p.y += sin(p.x * 0.45 + uTime * 0.7) * 0.45 + cos(p.z * 0.35 - uTime * 0.5) * 0.55;
    return p;
  }
  vec2 spin(vec2 q, vec2 pv, float a) { float c = cos(a), s = sin(a); return pv + mat2(c, -s, s, c) * (q - pv); }
  vec3 shape(vec3 p, float rot, float wv, vec2 pv) {
    if (wv > 3.5) { // helix: x along the strand, y holds the strand offset
      float ph = p.x * 0.7 + uTime * 0.8, s = p.y;
      p = vec3(p.x, s * 0.75 * sin(ph) - 0.5, s * 0.75 * cos(ph));
    } else if (wv > 1.5) { // bars: y holds the height fraction
      float h = 0.18 + 0.82 * (0.5 + 0.5 * sin(p.x * 0.9 + uTime * 1.1 + p.z * 0.6)) * (0.55 + 0.45 * cos(p.z * 1.2 - uTime * 0.7));
      p.y = -2.4 + p.y * h * 3.8;
    } else if (wv > 0.5) p = wave(p);
    if (rot > 4.5) p.xy = spin(p.xy, pv, uTime * 0.12);
    else if (rot > 2.5) { p.y += sin(uTime * 0.6 + p.x * 0.35) * 0.14; p.xz = spin(p.xz, vec2(pv.x, 0.0), sin(uTime * 0.3) * 0.22); }
    else if (rot > 1.5) p.xz = spin(p.xz, vec2(pv.x, 0.0), uTime * 0.22);
    else if (rot > 0.5) p = galaxy(p);
    return p;
  }

  void main() {
    vec4 A = texture2D(uFrom, aUv);
    vec4 B = texture2D(uTo, aUv);
    vec3 pa = shape(A.xyz, uRotFrom, uWaveFrom, uPivotFrom);
    vec3 pb = shape(B.xyz, uRotTo, uWaveTo, uPivotTo);

    // each particle travels on its own delay, blooming out mid-flight
    float m = smoothstep(aRand * 0.45, 0.55 + aRand * 0.45, uMix);
    float bloom = sin(3.14159 * m);
    vec3 p = mix(pa, pb, m);

    // swirl around the centre while in flight
    float sw = bloom * (aRand - 0.5) * 1.6;
    float cs = cos(sw), sn = sin(sw);
    p.xy = mat2(cs, -sn, sn, cs) * p.xy;

    // ever-moving flow, stirred harder mid-flight and by scroll speed
    float t = uTime;
    vec3 flow = vec3(
      sin(p.y * 1.3 + t * 0.7 + aRand * 6.28),
      cos(p.x * 1.1 - t * 0.6 + aRand * 4.0),
      sin(p.x * 0.9 + p.y * 0.7 + t * 0.5)
    );
    p += flow * (0.022 + bloom * 0.5 + min(abs(uVel), 3.0) * 0.12);

    // the big bang: everything starts as one point, detonates, overshoots and settles into the galaxy.
    // uBang is seconds since the bang (negative while waiting); heat runs white-hot to the formation colour.
    float bt = max(uBang, 0.0);
    float spd = 3.2 + aRand * 4.5;
    float grow = 1.0 - exp(-bt * spd);
    // the fastest particles fly past the edges of the screen, then gravity pulls them back
    float kick = 2.6 * aRand * bt * spd * exp(-bt * spd * 0.42);
    float bang = uBang < 0.0 ? 0.0 : (bt > 8.0 ? 1.0 : grow + kick);
    p *= bang;
    float heat = uBang < 0.0 ? 1.0 : exp(-bt * (0.9 + aRand * 0.8));

    // the cursor parts the particles
    vec2 d = p.xy - uMouse;
    float near = smoothstep(1.35, 0.0, length(d));
    p.xy += normalize(d + 0.0001) * near * 0.55;
    p.z += near * 0.5;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float tw = 0.6 + 0.4 * sin(uTime * 1.9 + aRand * 91.0);
    float wait = uBang < 0.0 ? 0.04 : 1.0; // only a faint glint while it waits
    vAlpha = mix(uAlphaFrom, uAlphaTo, m) * tw * (1.0 + near * 1.4) * uOpacity * (1.0 + heat * 3.2) * wait;
    float size = mix(uSizeFrom, uSizeTo, m) * (1.0 + bloom * 0.6) * (1.0 + heat * 1.8);
    gl_PointSize = size * uPR * (0.55 + aRand * 1.1) * (1.0 + near * 0.7) / max(0.6, -mv.z);

    vec3 ca = mix(uFromA, uFromB, A.w);
    vec3 cb = mix(uToA, uToB, B.w);
    vColor = mix(mix(ca, cb, m), vec3(1.0, 0.98, 0.92), heat) + near * 0.15;
  }
`;

const fragment = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`;

const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function galaxy(out: Float32Array, n: number) {
  for (let i = 0; i < n; i++) {
    let x, y, z;
    if (Math.random() < 0.18) {
      const r = 3 + Math.random() * 9, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      x = r * Math.sin(ph) * Math.cos(th); y = r * Math.cos(ph) * 0.5; z = r * Math.sin(ph) * Math.sin(th);
    } else {
      const r = Math.pow(Math.random(), 0.7) * 7.5, arm = (i % 3) * ((Math.PI * 2) / 3);
      const a = arm + r * 0.62 + gauss() * (0.3 + r * 0.04);
      x = Math.cos(a) * r; z = Math.sin(a) * r; y = gauss() * 0.22 * (1 - r / 9);
    }
    out.set([x, y, z, Math.random()], i * 4);
  }
}

function thread(out: Float32Array, n: number, halfW: number) {
  for (let i = 0; i < n; i++) out.set([(Math.random() * 2 - 1) * halfW * 1.15, gauss() * 0.01, (Math.random() - 0.5) * 0.05, Math.random() < 0.3 ? 1 : 0], i * 4);
}

// the J from the logo (16.8): stem, bar reaching left, heavy bowl, and the diamond, in a 200 unit box
function mark(out: Float32Array, n: number) {
  const unit = (0.56 * 2 * HALF_H) / 200;
  const cx = 91, cy = 100;
  const put = (i: number, x: number, y: number, accent: number) =>
    out.set([(x - cx) * unit, -(y - cy) * unit, (Math.random() - 0.5) * 0.08, accent], i * 4);
  for (let i = 0; i < n; i++) {
    const k = Math.random();
    if (k < 0.12) {
      // diamond centred at (62.5, 53), half-diagonal 20.4
      const u = Math.random() * 2 - 1, v = Math.random() * 2 - 1;
      put(i, 62.5 + (u - v) * 10.2, 53 + (u + v) * 10.2, 1);
    } else if (k < 0.2) put(i, 90 + Math.random() * 16, 36 + Math.random() * 34, 0);
    else if (k < 0.58) put(i, 106 + Math.random() * 34, 36 + Math.random() * 88, 0);
    else {
      // lower half ring: centre (97, 124), radii 9 to 43
      const th = Math.random() * Math.PI, r = Math.sqrt(81 + Math.random() * (1849 - 81));
      put(i, 97 + r * Math.cos(th), 124 + r * Math.sin(th), 0);
    }
  }
}

// sample a real DOM word, so the particles land where the type sits on the stage
function word(out: Float32Array, n: number, el: HTMLElement, stage: HTMLElement, halfW: number) {
  const cs = getComputedStyle(el);
  const box = el.parentElement?.classList.contains("w-mask") ? el.parentElement : el;
  const sr = stage.getBoundingClientRect(), r = box.getBoundingClientRect();
  if (!r.width || !sr.width) return false;
  const scale = Math.min(1, 1600 / r.width);
  const cw = Math.ceil(r.width * scale), ch = Math.ceil(r.height * scale);
  const c = document.createElement("canvas"); c.width = cw; c.height = ch;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * scale}px ${cs.fontFamily}`;
  (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${(parseFloat(cs.letterSpacing) || 0) * scale}px`;
  ctx.textAlign = "center"; ctx.fillStyle = "#fff";
  const raw = el.textContent ?? "";
  const text = cs.textTransform === "uppercase" ? raw.toUpperCase() : raw;
  const mt = ctx.measureText(text);
  ctx.fillText(text, cw / 2, ch / 2 + (mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2);
  const px = ctx.getImageData(0, 0, cw, ch).data;
  const hits: number[] = [];
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (px[(y * cw + x) * 4 + 3] > 140) hits.push(x, y);
  if (!hits.length) return false;
  const k = hits.length / 2;
  const ox = r.left - sr.left, oy = r.top - sr.top;
  for (let i = 0; i < n; i++) {
    if (Math.random() < 0.06) {
      out.set([(Math.random() * 2 - 1) * halfW, (Math.random() * 2 - 1) * HALF_H, (Math.random() - 0.5) * 3, 1], i * 4);
      continue;
    }
    const j = Math.floor(Math.random() * k) * 2;
    const sx = ox + (hits[j] + Math.random()) / scale, sy = oy + (hits[j + 1] + Math.random()) / scale;
    out.set([((sx / sr.width) * 2 - 1) * halfW, -((sy / sr.height) * 2 - 1) * HALF_H, (Math.random() - 0.5) * 0.12, Math.random() < 0.15 ? 1 : 0], i * 4);
  }
  return true;
}

function grid(out: Float32Array, n: number) {
  const rows = n / W;
  for (let i = 0; i < n; i++) {
    const col = i % W, row = Math.floor(i / W);
    out.set([(col / (W - 1) - 0.5) * 36, -2.6, -26 + (row / (rows - 1)) * 31, col % 8 === 0 || row % 8 === 0 ? 1 : 0], i * 4);
  }
}

// rising neon columns, 16 by 10, beside the ads copy
function bars(out: Float32Array, n: number, ox: number) {
  for (let i = 0; i < n; i++) {
    const c = i % 16, r = Math.floor(i / 16) % 10, f = Math.random();
    out.set([ox + (c - 7.5) * 0.42 + (Math.random() - 0.5) * 0.12, f, (r - 4.5) * 0.42 - 1 + (Math.random() - 0.5) * 0.12, f > 0.9 ? 1 : 0], i * 4);
  }
}

// a strip of film wound into a spiral, sprocket holes along both edges
function film(out: Float32Array, n: number, ox: number) {
  for (let i = 0; i < n; i++) {
    const u = Math.random(), v = Math.random() * 2 - 1, edge = Math.abs(v) > 0.78;
    const th = u * Math.PI * 2 * 2.4, rad = 2.3;
    const hole = edge && Math.sin(u * 260) > 0.2;
    out.set([ox + rad * Math.cos(th), -3.2 + u * 6.4 + v * 0.5, rad * Math.sin(th), edge && !hole ? 1 : 0], i * 4);
    if (hole) out[i * 4 + 1] += 0.02;
  }
}

// a browser window: frame, address bar, hero block and three cards
function browser(out: Float32Array, n: number, ox: number) {
  const w = 5.4, h = 3.6, x0 = ox - w / 2, y0 = 0.1 - h / 2;
  for (let i = 0; i < n; i++) {
    const k = Math.random();
    let x, y, acc = 0;
    if (k < 0.34) { // frame outline
      const t = Math.random() * 2 * (w + h);
      if (t < w) { x = x0 + t; y = y0; } else if (t < w + h) { x = x0 + w; y = y0 + t - w; }
      else if (t < 2 * w + h) { x = x0 + w - (t - w - h); y = y0 + h; } else { x = x0; y = y0 + h - (t - 2 * w - h); }
    } else if (k < 0.44) { x = x0 + Math.random() * w; y = y0 + h - 0.45; } // bar line
    else if (k < 0.72) { x = x0 + 0.3 + Math.random() * (w - 0.6); y = y0 + h - 0.75 - Math.random() * 1.3; acc = 1; } // hero block
    else { const c = Math.floor(Math.random() * 3), cw = (w - 0.9) / 3; x = x0 + 0.3 + c * (cw + 0.15) + Math.random() * cw; y = y0 + 0.3 + Math.random() * 1.1; }
    out.set([x + (Math.random() - 0.5) * 0.03, y + (Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.1, acc], i * 4);
  }
}

// three tilted orbit rings, one per case study
function rings(out: Float32Array, n: number, ox: number) {
  const tilts = [[1.2, 0.2], [0.4, 1.1], [-0.6, -0.5]];
  for (let i = 0; i < n; i++) {
    const r = i % 3, a = Math.random() * Math.PI * 2, rad = 2.4 + r * 0.35 + gauss() * 0.05;
    let x = Math.cos(a) * rad, y = Math.sin(a) * rad, z = 0;
    const [tx, ty] = tilts[r];
    [y, z] = [y * Math.cos(tx), y * Math.sin(tx)];
    [x, z] = [x * Math.cos(ty) + z * Math.sin(ty), -x * Math.sin(ty) + z * Math.cos(ty)];
    out.set([ox + x, y * 0.9, z, r === 0 ? 1 : 0], i * 4);
  }
}

// a double helix across the screen: two strands and the rungs between them
function helix(out: Float32Array, n: number, halfW: number) {
  for (let i = 0; i < n; i++) {
    const x = (Math.random() * 2 - 1) * halfW * 1.15;
    const rung = Math.random() < 0.25;
    const s = rung ? (Math.random() * 2 - 1) : (Math.random() < 0.5 ? 1 : -1) * (1 + gauss() * 0.04);
    const xr = rung ? Math.round(x / 0.45) * 0.45 : x;
    out.set([xr, s, 0, rung ? 1 : 0], i * 4);
  }
}

// a sunflower disc (phyllotaxis, 137.5 degrees) and the single point it collapses into
function phyllo(out: Float32Array, n: number, cx: number, cy: number) {
  const g = (137.508 * Math.PI) / 180;
  for (let i = 0; i < n; i++) {
    const r = 3.4 * Math.sqrt((i + 0.5) / n), a = i * g;
    out.set([cx + r * Math.cos(a), cy + r * Math.sin(a), (Math.random() - 0.5) * 0.1, i % 13 === 0 ? 1 : 0], i * 4);
  }
}
function point(out: Float32Array, n: number, cx: number, cy: number) {
  for (let i = 0; i < n; i++) {
    const r = Math.abs(gauss()) * 0.35, a = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    out.set([cx + r * Math.sin(ph) * Math.cos(a), cy + r * Math.cos(ph), r * Math.sin(ph) * Math.sin(a), r < 0.12 ? 1 : 0], i * 4);
  }
}

// screen point inside an element's pinned section, in world units
function toWorld(el: Element | null, halfW: number): [number, number] {
  if (!el) return [0, 0];
  const sec = el.closest("section") ?? document.body;
  const r = el.getBoundingClientRect(), sr = sec.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top - sr.top + r.height / 2;
  return [(x / innerWidth * 2 - 1) * halfW, -(y / innerHeight * 2 - 1) * HALF_H];
}

function Field({ count }: { count: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { camera, size, gl } = useThree();
  const st = useRef({ s: 0, vel: 0, lastY: -1, mouse: new THREE.Vector2(), opacity: 0 });

  const { geometry, textures } = useMemo(() => {
    const aUv = new Float32Array(count * 2), aRand = new Float32Array(count);
    const H = count / W;
    for (let i = 0; i < count; i++) { aUv[i * 2] = ((i % W) + 0.5) / W; aUv[i * 2 + 1] = (Math.floor(i / W) + 0.5) / H; aRand[i] = Math.random(); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aUv", new THREE.BufferAttribute(aUv, 2));
    g.setAttribute("aRand", new THREE.BufferAttribute(aRand, 1));
    const textures = Array.from({ length: N_FORM }, () => {
      const t = new THREE.DataTexture(new Float32Array(count * 4), W, H, THREE.RGBAFormat, THREE.FloatType);
      t.minFilter = t.magFilter = THREE.NearestFilter;
      return t;
    });
    return { geometry: g, textures };
  }, [count]);

  // build the formations on mount, when fonts land, when the Act 1 stage is laid out and on resize
  useEffect(() => {
    const data = (i: number) => textures[i].image.data as Float32Array;
    const build = () => {
      const halfW = HALF_H * (innerWidth / innerHeight);
      galaxy(data(0), count); thread(data(1), count, halfW); mark(data(2), count); grid(data(7), count);
      const side = innerWidth >= 900 ? halfW * 0.48 : 0; // beside the copy on wide screens, behind it on phones
      bars(data(8), count, side); film(data(9), count, side); browser(data(10), count, side);
      rings(data(11), count, side * 0.9); helix(data(12), count, halfW);
      const [px, py] = toWorld(document.querySelector(".signal-dot-target"), halfW);
      phyllo(data(13), count, px, py); point(data(14), count, px, py);
      PIVOTS[9] = [side, 0]; PIVOTS[10] = [side, 0]; PIVOTS[11] = [side * 0.9, 0]; PIVOTS[13] = [px, py];
      const stage = document.querySelector<HTMLElement>(".brand.is-staged .brand-stage");
      const words = stage ? [...stage.querySelectorAll<HTMLElement>(".w-main")] : [];
      for (let i = 0; i < 4; i++) {
        const ok = !!words[i] && word(data(3 + i), count, words[i], stage!, halfW);
        if (!ok) data(3 + i).set(data(2));
      }
      textures.forEach((t) => { t.needsUpdate = true; });
    };
    build();
    document.fonts?.ready.then(build);
    let to = 0;
    const later = () => { clearTimeout(to); to = window.setTimeout(build, 250); };
    window.addEventListener("resize", later);
    window.addEventListener("jaspa:staged", later);
    return () => { clearTimeout(to); window.removeEventListener("resize", later); window.removeEventListener("jaspa:staged", later); };
  }, [count, textures]);

  useEffect(() => () => { geometry.dispose(); textures.forEach((t) => t.dispose()); }, [geometry, textures]);

  const uniforms = useMemo(() => ({
    uFrom: { value: textures[0] }, uTo: { value: textures[1] }, uMix: { value: 0 }, uTime: { value: 0 }, uPR: { value: 1 },
    uVel: { value: 0 }, uOpacity: { value: 0 }, uBang: { value: -1 }, uMouse: { value: new THREE.Vector2() },
    uPivotFrom: { value: new THREE.Vector2() }, uPivotTo: { value: new THREE.Vector2() },
    uRotFrom: { value: 1 }, uRotTo: { value: 0 }, uWaveFrom: { value: 0 }, uWaveTo: { value: 0 },
    uSizeFrom: { value: 30 }, uSizeTo: { value: 15 }, uAlphaFrom: { value: 0.3 }, uAlphaTo: { value: 0.9 },
    uFromA: { value: new THREE.Color() }, uFromB: { value: new THREE.Color() }, uToA: { value: new THREE.Color() }, uToB: { value: new THREE.Color() },
  }), [textures]);

  useFrame((_, rawDt) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    const dt = Math.min(rawDt, 0.05);
    const s = st.current;
    u.uTime.value += dt;
    u.uBang.value = signal.bangAt === 0 ? -1 : signal.bangAt < 0 ? 99 : (performance.now() - signal.bangAt) / 1000;

    // where the scroll says we are, eased so the field glides rather than jumps
    // acts below Act 1 mark their formation with data-form; each one flows in as its section rises
    const staged = !!document.querySelector(".brand.is-staged");
    let page = 0, prev = staged ? 7 : 1;
    document.querySelectorAll<HTMLElement>("[data-form]").forEach((el) => {
      const k = Number(el.dataset.form), r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (0.9 * innerHeight - r.top) / (0.6 * innerHeight)));
      if (p > 0) page = prev + p * (k - prev);
      prev = k;
    });
    if (signal.finale > 0) page = 13 + signal.finale;
    const target = page > 0 ? page : signal.brand > 0 ? 1 + signal.brand : signal.hero;
    s.s += (target - s.s) * (1 - Math.exp(-dt * 5));
    const v = Math.max(0, Math.min(N_FORM - 1, s.s));
    const i = Math.min(Math.floor(v), N_FORM - 2), f = v - i;
    const A = LOOKS[i], B = LOOKS[i + 1];
    u.uFrom.value = textures[i]; u.uTo.value = textures[i + 1]; u.uMix.value = f;
    u.uRotFrom.value = A.rot; u.uRotTo.value = B.rot; u.uWaveFrom.value = A.wave; u.uWaveTo.value = B.wave;
    u.uPivotFrom.value.set(...PIVOTS[i]); u.uPivotTo.value.set(...PIVOTS[i + 1]);
    u.uSizeFrom.value = A.size; u.uSizeTo.value = B.size; u.uAlphaFrom.value = A.alpha; u.uAlphaTo.value = B.alpha;
    u.uFromA.value.setRGB(...A.a); u.uFromB.value.setRGB(...A.b); u.uToA.value.setRGB(...B.a); u.uToB.value.setRGB(...B.b);

    // scroll speed in screens per second, eased
    const y = window.scrollY;
    if (s.lastY < 0) s.lastY = y;
    const raw = (y - s.lastY) / Math.max(dt, 0.001) / innerHeight;
    s.lastY = y;
    s.vel += (raw - s.vel) * 0.1;
    u.uVel.value = s.vel;

    // fade the field out as the last section that uses it leaves the screen
    let bottom = 0;
    document.querySelectorAll<HTMLElement>("[data-field]").forEach((el) => { bottom = Math.max(bottom, el.getBoundingClientRect().bottom); });
    // sections with their own scene (data-scene) take over: the field dissolves while they fill the screen
    let cover = 0;
    document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
      const r = el.getBoundingClientRect();
      const inn = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.6)));
      const out = Math.min(1, Math.max(0, r.bottom / (innerHeight * 0.6)));
      cover = Math.max(cover, Math.min(inn, out));
    });
    const want = Math.max(0, Math.min(1, bottom / innerHeight)) * (1 - 0.94 * cover);
    s.opacity += (want - s.opacity) * (1 - Math.exp(-dt * 6));
    u.uOpacity.value = s.opacity;

    const aspect = size.width / size.height;
    s.mouse.lerp(signal.mouse, 1 - Math.exp(-dt * 6));
    // no parting until there is a real cursor, or it would punch a hole in the centre of the bang
    if (signal.moved) u.uMouse.value.set(s.mouse.x * HALF_H * aspect, s.mouse.y * HALF_H);
    else u.uMouse.value.set(999, 999);
    u.uPR.value = gl.getPixelRatio();

    // camera: pushes into the galaxy then pulls back as the thread forms; dips toward the horizon at the end
    const push = Math.sin(Math.PI * Math.min(1, v)) * 4.5;
    const dip = THREE.MathUtils.smoothstep(v, 6, 7) * (1 - THREE.MathUtils.smoothstep(v, 7, 8));
    camera.position.set(s.mouse.x * 0.35, s.mouse.y * 0.22 + dip * 1.4, 9 - push);
    camera.lookAt(0, -dip * 0.9, 0);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms}
        transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function SignalField({ onReady }: { onReady?: () => void }) {
  const count = typeof window !== "undefined" && window.innerWidth < 768 ? W * 40 : W * 100;
  const [active, setActive] = useState(true);

  // render only while a section that uses the field is on screen and the tab is visible
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      let on = false;
      document.querySelectorAll<HTMLElement>("[data-field]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) on = true;
      });
      setActive(on && document.visibilityState === "visible");
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", queue, { passive: true });
    document.addEventListener("visibilitychange", queue);
    window.addEventListener("jaspa:staged", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      document.removeEventListener("visibilitychange", queue);
      window.removeEventListener("jaspa:staged", queue);
    };
  }, []);

  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ fov: 50, position: [0, 0, 9] }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }} onCreated={() => onReady?.()}>
      <Field count={count} />
    </Canvas>
  );
}
