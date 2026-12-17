"use client";
/* Act 2 scene: the hero's melting liquid, in 3D. A raymarched mass of blobs that rise as the
   section enters, a tendril that reaches for the cursor, and smaller tendrils that writhe; the skin shivers near the cursor.
   Drops neck off its underside and fall. Shaded as the hero's glossy paint, dimmed to a pearl so the
   copy over it keeps its contrast, with neon strips in the reflections and volt near the cursor. Plain WebGL2, one full-screen
   triangle, rendered at a reduced resolution that adapts to the device. Skipped under reduced motion
   or without WebGL2; the section keeps its CSS look then. */
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { canRunWebGL } from "@/lib/signal";

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime, uRise, uReach, uSide, uMag;
uniform vec3 uM;
out vec4 o;

float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }

// round cone, after Inigo Quilez
float sdRoundCone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
  vec3 ba = b - a; float l2 = dot(ba, ba); float rr = r1 - r2; float a2 = l2 - rr * rr; float il2 = 1. / l2;
  vec3 pa = p - a; float y = dot(pa, ba); float z = y - l2;
  vec3 xv = pa * l2 - ba * y; float x2 = dot(xv, xv); float y2 = y * y * l2; float z2 = z * z * l2;
  float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}

float gMag;
float map(vec3 p) {
  float t = uTime * .55;
  float rise = mix(-3.4, 0., uRise);
  vec3 c = vec3(uSide, rise, 0.);
  float d = 1e3;
  // the mass: blobs that roll and merge
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec3 bp = c + vec3(sin(t * .7 + fi * 1.7) * 1.05, sin(t * .9 + fi * 2.3) * .55 - .25 + .2 * fi / 4., cos(t * .6 + fi * 1.3) * .55);
    d = smin(d, length(p - bp) - (.4 + .12 * sin(fi * 3.1 + t)), .6);
  }
  // drops gather under the mass, stretch on a neck, let go and fall (the same melt as the hero)
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float ph = fract(t * (.42 + .07 * fi) + fi * .37);
    float x = c.x + (fi - 1.) * .62 + .1 * sin(t + fi);
    float y0 = c.y - .72 + .12 * sin(t * .9 + fi * 2.);
    float dy = y0 - .15 - 5.5 * ph * ph;
    float st = 1. + 1.6 * ph;
    float drop = length((p - vec3(x, dy, 0.)) / vec3(1. / sqrt(st), st, 1. / sqrt(st))) * mix(1., .55, ph) - .15;
    d = smin(d, drop, .12);
    float neck = smoothstep(.3, 0., ph);
    if (neck > 0.) d = smin(d, sdRoundCone(p, vec3(x, y0 + .25, 0.), vec3(x, dy, 0.), .22 * neck + .02, .07 * neck + .01), .2);
  }
  // tendrils: three writhe out of the mass, each in two segments so they curve
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float ang = fi * 2.094 + .6 + .35 * sin(t * .8 + fi * 1.9);
    vec3 dir = normalize(vec3(cos(ang), .55 + .35 * sin(t * .6 + fi), sin(ang) * .6));
    float len = (.9 + .35 * sin(t * 1.1 + fi * 2.7)) * uRise;
    vec3 a0 = c + dir * .35;
    vec3 a1 = a0 + dir * len * .55 + vec3(.25 * sin(t * 1.3 + fi), .2 * cos(t * .9 + fi * 2.), 0.);
    vec3 a2 = a1 + normalize(dir + vec3(.6 * sin(t * .7 + fi * 3.), -.3, .2)) * len * .6;
    d = smin(d, sdRoundCone(p, a0, a1, .2, .1), .22);
    d = smin(d, sdRoundCone(p, a1, a2, .1, .025), .1);
  }
  // the hunter: a tendril reaches for the cursor, in two segments with a sag
  vec3 a = c + vec3(0., -.05, 0.);
  vec3 tip = mix(a, uM, uReach * .9);
  vec3 mid = mix(a, tip, .5) + vec3(0., -.25 * uReach + .08 * sin(t * 2.), .1 * cos(t * 1.7));
  d = smin(d, sdRoundCone(p, a, mid, .3, .14), .3);
  d = smin(d, sdRoundCone(p, mid, tip, .14, .035 + .05 * (1. - uReach)), .14);
  // near the cursor the skin tightens and shivers
  gMag = smoothstep(1.6, .1, length(p - uM)) * uMag;
  d += .018 * gMag * sin(p.x * 14. + t * 6.) * sin(p.y * 13. - t * 5.) * sin(p.z * 12.);
  return d;
}

vec3 nor(vec3 p) {
  const vec2 e = vec2(.0015, -.0015);
  return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
  vec3 ro = vec3(0., 0., 5.);
  vec3 rd = normalize(vec3(uv, -1.6));
  float t = 0.; float d = 1.; bool hit = false;
  for (int i = 0; i < 70; i++) {
    vec3 p = ro + rd * t;
    d = map(p);
    if (d < .002) { hit = true; break; }
    t += d * .6;
    if (t > 11.) break;
  }
  if (!hit) { o = vec4(0.); return; }
  vec3 p = ro + rd * t;
  vec3 n = nor(p);
  float mag = gMag;
  vec3 v = -rd;
  vec3 r = reflect(rd, n);
  // the hero's liquid paint, as a dimmer pearl so the copy over it keeps its contrast; volt near the cursor
  vec3 L = normalize(vec3(-.45, .6, .66));
  float diff = max(dot(n, L), 0.);
  float fre = pow(1. - max(dot(n, v), 0.), 2.);
  vec3 base = vec3(.3, .3, .31);
  vec3 col = base * (.35 + .65 * diff) * mix(1., .55, fre);
  float top = smoothstep(.18, .0, abs(r.y - .55));
  float magenta = smoothstep(.25, 0., abs(r.x + .62)) * smoothstep(-.4, .3, r.y);
  float cyan = smoothstep(.25, 0., abs(r.x - .7)) * smoothstep(-.4, .3, r.y);
  col += (top * vec3(1.) + magenta * vec3(1., .17, .84) + cyan * vec3(0., .94, 1.)) * fre * .4;
  col += pow(max(dot(r, normalize(vec3(-.35, .5, .8))), 0.), 60.) * .75;
  col += pow(max(dot(r, normalize(vec3(.5, .35, .8))), 0.), 140.) * .45;
  col += vec3(.83, 1., .23) * fre * smoothstep(.2, .9, mag) * .4;  // a volt edge where the cursor is
  col = min(col, vec3(1.));
  float fade = smoothstep(11., 7., t);
  o = vec4(col * fade, fade);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

export function LiquidScene() {
  const reduced = useReducedMotion();
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => { setOk(!reduced && canRunWebGL()); }, [reduced]);

  useEffect(() => {
    if (!ok || !ref.current) return;
    const cv = ref.current;
    const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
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
    const u = { res: U("uRes"), time: U("uTime"), rise: U("uRise"), reach: U("uReach"), side: U("uSide"), mag: U("uMag"), m: U("uM") };

    const sec = cv.closest("section") as HTMLElement;
    let scale = innerWidth < 768 ? 0.42 : 0.6;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.max(2, Math.round(cv.clientWidth * dpr * scale));
      cv.height = Math.max(2, Math.round(cv.clientHeight * dpr * scale));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    resize();
    window.addEventListener("resize", resize);

    // cursor in world space on the plane z = .5, eased; reach and magnet ease in when it moves
    const mouse = { x: 0.6, y: -0.2, tx: 0.6, ty: -0.2, last: -10 };
    const move = (e: PointerEvent) => { mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = -((e.clientY / innerHeight) * 2 - 1); mouse.last = performance.now(); };
    window.addEventListener("pointermove", move, { passive: true });

    let raf = 0, visible = false, t0 = performance.now(), prev = t0, avg = 16, reach = 0, mag = 0;
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.visibilityState !== "visible") return;
      const dt = Math.min(0.1, (now - prev) / 1000); prev = now;
      avg += (dt * 1000 - avg) * 0.05;
      // adapt the resolution to keep the frame rate up
      if (avg > 36 && scale > 0.34) { scale *= 0.85; resize(); avg = 24; }
      else if (avg < 17 && scale < 0.7) { scale *= 1.06; resize(); avg = 22; }

      const r = sec.getBoundingClientRect();
      const rise = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)));
      const aspect = cv.clientWidth / Math.max(1, cv.clientHeight);
      mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 5));
      mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 5));
      const k = (5 - 0.5) / 1.6; // ray depth to the z = .5 plane
      const mx = mouse.x * 0.5 * aspect * k, my = mouse.y * 0.5 * k;
      const side = innerWidth >= 900 ? 1.35 : 0;
      const active = now - mouse.last < 2500 ? 1 : 0;
      const dist = Math.hypot(mx - side, my);
      reach += ((active ? Math.max(0, Math.min(1, (3.4 - dist) / 2.4)) : 0.25) - reach) * (1 - Math.exp(-dt * 2.5));
      mag += (active * 1 - mag) * (1 - Math.exp(-dt * 3));

      gl.uniform2f(u.res, cv.width, cv.height);
      gl.uniform1f(u.time, (now - t0) / 1000);
      gl.uniform1f(u.rise, rise);
      gl.uniform1f(u.reach, reach);
      gl.uniform1f(u.side, side);
      gl.uniform1f(u.mag, 0.25 + 0.75 * mag);
      gl.uniform3f(u.m, mx, my, 0.5);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible) { prev = performance.now(); raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }, { rootMargin: "10% 0px" });
    io.observe(sec);
    const vis = () => start();
    document.addEventListener("visibilitychange", vis);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      gl.deleteProgram(prog);
    };
  }, [ok]);

  return <div className="liquid" aria-hidden="true">{ok ? <canvas ref={ref} /> : null}</div>;
}
