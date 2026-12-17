"use client";
/* Hero: glossy black liquid pours down over the JASPA Creative wordmark as the hero scrolls.
   A 2D signed-distance shader: a wavering front that falls from the top of the screen, with drips
   running ahead of it (capsules with heavy heads that ooze over time). Under the coat the letters
   stay as raised relief, so the wordmark still reads as glossy black on black, lit by the same
   studio strips as the Act 2 liquid. Progress comes from signal.drip (the hero ScrollTrigger).
   The wordmark mask is drawn from the brand geometry and blurred twice into textures for the relief. Skipped under reduced motion or without WebGL2: the plain wordmark shows then. */
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { canRunWebGL, signal } from "@/lib/signal";
import { WORD } from "@/components/ui/brand";

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;      // canvas pixels
uniform float uPx;      // canvas pixels per css pixel
uniform float uTime, uP;
uniform vec4 uMark;     // wordmark box in css px: x, y, w, h
uniform sampler2D uSoft, uWide;   // the wordmark, blurred a little and a lot
out vec4 o;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float sdSeg(vec2 p, vec2 a, vec2 b, float ra, float rb) {
  vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.);
  return length(pa - ba * h) - mix(ra, rb, h);
}

// distance to the liquid (negative inside), in css px
float liquid(vec2 p) {
  float t = uTime;
  float W = uRes.x / uPx;
  float bottom = uMark.y + uMark.w + 70.;  // .w is the box height
  float front = mix(-26., bottom, uP)
    + 9. * sin(p.x * .011 + t * .5) + 6. * sin(p.x * .029 - t * .8) + 3. * sin(p.x * .07 + t * 1.3);
  float d = p.y - front;
  float sp = clamp(W / 22., 34., 70.);
  float ci = floor(p.x / sp);
  float grow = .35 + .65 * smoothstep(0., .5, uP);
  for (int k = -1; k <= 1; k++) {
    float i = ci + float(k);
    float s = hash(i + 3.);
    if (s < .28) continue;                                 // some columns stay dry
    float x = (i + .25 + .5 * hash(i + 11.)) * sp;
    float r = mix(4.5, 12., hash(i + 7.));
    float ooze = .72 + .28 * sin(t * (.25 + .3 * hash(i + 5.)) + s * 6.28);
    float len = mix(30., 230., pow(hash(i + 17.), 1.6)) * grow * ooze;
    float fx = front - 9. * sin(p.x * .011 + t * .5) + 9. * sin(x * .011 + t * .5);
    vec2 a = vec2(x, fx - 6.), b = vec2(x + 3. * sin(t * .4 + s * 9.), fx + len);
    float c = sdSeg(p, a, b, r * 1.25, r * .6);
    c = smin(c, length(p - b - vec2(0., r * .5)) - r * 1.05, r * .9);   // the heavy head
    d = smin(d, c, 16.);
  }
  return d;
}

vec2 tuv(vec2 p) { return p / (uRes / uPx); }

// surface height: a rounded meniscus at the edges, the letters raised under the coat, slow ripples
float height(vec2 p) {
  float d = liquid(p);
  float edge = sqrt(clamp(-d / 18., 0., 1.));
  float letters = texture(uSoft, tuv(p)).a * .8 + texture(uWide, tuv(p)).a * .45;
  float rip = .05 * sin(p.x * .045 + uTime * .9) * sin(p.y * .05 - uTime * .7);
  return edge * (1. + letters + rip);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uPx;
  float d = liquid(p);
  float cov = smoothstep(1.2, -1.2, d);
  // a soft contact shadow just ahead of the liquid, so it sits on the letters
  if (cov <= 0.) { o = vec4(0., 0., 0., .6 * smoothstep(16., 0., d)); return; }
  float e = 1.5;
  float h = height(p);
  vec2 g = vec2(height(p + vec2(e, 0.)) - h, height(p + vec2(0., e)) - h) / e;
  vec3 n = normalize(vec3(-g.x * 22., g.y * 22., 1.));
  vec3 r = reflect(vec3(0., 0., -1.), n);
  float fre = pow(1. - n.z, 1.4);
  // studio reflections, as in the Act 2 liquid: a white strip above, magenta left, cyan right
  float top = smoothstep(.16, .0, abs(r.y - .48));
  float magenta = smoothstep(.22, 0., abs(r.x + .5)) * smoothstep(-.4, .3, r.y);
  float cyan = smoothstep(.22, 0., abs(r.x - .55)) * smoothstep(-.4, .3, r.y);
  vec3 env = top * vec3(.94, .96, .9) + magenta * vec3(1., .17, .84) * .8 + cyan * vec3(0., .94, 1.) * .8;
  env += vec3(.8, .82, .85) * .2 * smoothstep(.05, .9, r.y);              // soft overhead box
  env += vec3(.62, .66, .74) * .34 * smoothstep(-.1, -.75, r.y);         // a cool bounce from below
  vec3 col = vec3(.03, .03, .034);   // about the page ink, so only the light shows the liquid
  col += env * (.06 + .94 * fre);
  col += pow(max(dot(r, normalize(vec3(-.35, .5, .8))), 0.), 60.) * 1.6;   // key light, sharp
  col += pow(max(dot(r, normalize(vec3(.4, .7, .6))), 0.), 9.) * .07;      // broad sheen
  col = mix(vec3(dot(col, vec3(.33))), col, .85);
  col = col / (1. + col);
  o = vec4(col * cov, cov);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

const gem = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy); ctx.closePath(); ctx.fill();
};

export function HeroDrip({ markRef }: { markRef: React.RefObject<HTMLElement | null> }) {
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
    const u = { res: U("uRes"), px: U("uPx"), time: U("uTime"), p: U("uP"), mark: U("uMark") };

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
    const texSoft = mkTex(0, "uSoft"), texWide = mkTex(1, "uWide");
    // blur with the canvas filter where it exists; elsewhere a downscale, which bilinear sampling smooths
    const bc = document.createElement("canvas");
    const bctx = bc.getContext("2d")!;
    const canFilter = typeof bctx.filter === "string";
    const blurInto = (unit: number, tex: WebGLTexture, src: HTMLCanvasElement, r: number) => {
      if (canFilter) {
        bc.width = src.width; bc.height = src.height;
        bctx.filter = `blur(${r}px)`;
      } else {
        bc.width = Math.max(2, Math.round(src.width / r)); bc.height = Math.max(2, Math.round(src.height / r));
      }
      bctx.clearRect(0, 0, bc.width, bc.height);
      bctx.drawImage(src, 0, 0, bc.width, bc.height);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bc);
    };

    const mc = document.createElement("canvas");
    const mctx = mc.getContext("2d")!;
    let px = 1, box = [0, 0, 1, 1];
    const draw = () => {
      // the wordmark's box inside the stage (offsets ignore the stage's own transform)
      const W = cv.clientWidth, H = cv.clientHeight;
      box = [mk.offsetLeft, mk.offsetTop, mk.offsetWidth, mk.offsetHeight];
      const dpr = Math.min(devicePixelRatio || 1, 2);
      px = dpr * (W < 768 ? 0.6 : 0.7);
      cv.width = Math.max(2, Math.round(W * px)); cv.height = Math.max(2, Math.round(H * px));
      gl.viewport(0, 0, cv.width, cv.height);
      mc.width = cv.width; mc.height = cv.height;
      const k = box[2] / (WORD.w + 12);
      mctx.setTransform(px * k, 0, 0, px * k, px * (box[0] + 10 * k), px * (box[1] + 4 * k));
      mctx.clearRect(-1e4, -1e4, 2e4, 2e4);
      mctx.fillStyle = "#fff"; mctx.strokeStyle = "#fff";
      for (const [x, y, w, h] of WORD.rects) mctx.fillRect(x, y, w, h);
      for (const [d, sw] of WORD.strokes) { mctx.lineWidth = sw; mctx.stroke(new Path2D(d)); }
      for (const [cx, cy, r] of WORD.frames) gem(mctx, cx, cy, r);
      // CREATIVE, spaced across the full width like the SVG's textLength
      const fam = getComputedStyle(document.body).getPropertyValue("--font-body").trim() || "sans-serif";
      mctx.font = `500 26px ${fam}, sans-serif`;
      const word = "CREATIVE", widths = [...word].map((c) => mctx.measureText(c).width);
      const gap = (WORD.w - widths.reduce((a, b) => a + b, 0)) / (word.length - 1);
      let x = 0;
      [...word].forEach((c, i) => { mctx.fillText(c, x, 146); x += widths[i] + gap; });
      const unit = box[2] / (WORD.w + 12) * px;   // canvas pixels per logo unit
      blurInto(0, texSoft, mc, Math.max(1, 4 * unit));
      blurInto(1, texWide, mc, Math.max(2, 12 * unit));
    };
    draw();
    document.fonts?.ready.then(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(cv);

    const sec = cv.closest("section") as HTMLElement;
    let raf = 0, visible = false;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.visibilityState !== "visible") return;
      gl.uniform2f(u.res, cv.width, cv.height);
      gl.uniform1f(u.px, px);
      gl.uniform1f(u.time, (now - t0) / 1000);
      gl.uniform1f(u.p, signal.drip);
      gl.uniform4f(u.mark, box[0], box[1], box[2], box[3]);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(sec);
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", start);
      gl.deleteTexture(texSoft); gl.deleteTexture(texWide);
      gl.deleteProgram(prog);
    };
  }, [ok, markRef]);

  return ok ? <canvas ref={ref} className="hero-drip" aria-hidden="true" /> : null;
}
