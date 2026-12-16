"use client";
/* Act 0 WebGL: a slowly turning field of light. A spotlight follows the cursor (eased, not 1:1).
   As you scroll, the camera pushes in and every particle gathers into one horizontal thread of light.
   Client only, loaded after first paint. Renders only while the hero is on screen and the tab is visible. */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { heroState } from "@/lib/heroState";

const vertex = /* glsl */ `
  uniform float uTime, uProgress, uSize, uPR, uAspect;
  uniform vec2 uMouse;
  attribute vec3 aLine;
  attribute float aRand;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec3 p = position;
    float ang = uTime * (0.035 + aRand * 0.03) * (1.0 + uProgress * 4.0);
    float c = cos(ang), s = sin(ang);
    p.xz = mat2(c, -s, s, c) * p.xz;
    p.y += sin(uTime * 0.5 + aRand * 6.2831) * 0.06;
    // tilt the disc so we look across it
    float t = 1.05; float ct = cos(t), st = sin(t);
    p.yz = mat2(ct, -st, st, ct) * p.yz;
    // gather into the thread, each particle on its own delay
    float g = smoothstep(0.18 + aRand * 0.32, 0.62 + aRand * 0.2, uProgress);
    vec3 q = mix(p, aLine, g);
    vec4 mv = modelViewMatrix * vec4(q, 1.0);
    gl_Position = projectionMatrix * mv;
    vec2 ndc = gl_Position.xy / gl_Position.w;
    float spot = 1.0 - smoothstep(0.0, 0.6, distance(vec2(ndc.x * uAspect, ndc.y), vec2(uMouse.x * uAspect, uMouse.y)));
    float tw = 0.55 + 0.45 * sin(uTime * 1.7 + aRand * 91.0);
    vAlpha = (0.16 + spot * spot * 1.1) * tw * (1.0 - g) + g * (0.55 + 0.45 * tw);
    gl_PointSize = uSize * uPR * (0.5 + aRand * 1.3) * (1.0 + spot * 0.8) / max(0.5, -mv.z);
    gl_PointSize *= mix(1.0, 0.55, g);
    vec3 ember = vec3(1.0, 0.36, 0.13);
    vec3 bone = vec3(0.95, 0.93, 0.89);
    vColor = mix(ember, bone, smoothstep(0.25, 0.85, aRand));
    vColor = mix(vColor, vec3(1.0, 0.86, 0.7), g * 0.6);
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

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function Field({ count }: { count: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const eased = useRef(new THREE.Vector2());
  const { camera, size, gl } = useThree();

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3), line = new Float32Array(count * 3), rnd = new Float32Array(count);
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    for (let i = 0; i < count; i++) {
      const dust = Math.random() < 0.18;
      let x, y, z;
      if (dust) {
        const r = 3 + Math.random() * 9, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        x = r * Math.sin(ph) * Math.cos(th); y = r * Math.cos(ph) * 0.5; z = r * Math.sin(ph) * Math.sin(th);
      } else {
        const r = Math.pow(Math.random(), 0.7) * 7.5, arm = (i % 3) * (Math.PI * 2 / 3);
        const a = arm + r * 0.62 + gauss() * (0.3 + r * 0.04);
        x = Math.cos(a) * r; z = Math.sin(a) * r; y = gauss() * 0.22 * (1 - r / 9);
      }
      pos.set([x, y, z], i * 3);
      line.set([(Math.random() * 2 - 1) * 7, gauss() * 0.006, (Math.random() - 0.5) * 0.05], i * 3);
      rnd[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aLine", new THREE.BufferAttribute(line, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
    return g;
  }, [count]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 }, uProgress: { value: 0 }, uSize: { value: 30 }, uPR: { value: 1 }, uAspect: { value: 1 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, dt) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uTime.value += Math.min(dt, 0.05);
    eased.current.lerp(heroState.mouse, 0.04);
    u.uMouse.value.copy(eased.current);
    u.uProgress.value += (heroState.progress - u.uProgress.value) * 0.14;
    const e = u.uProgress.value;
    camera.position.set(eased.current.x * 0.4 * (1 - e), eased.current.y * 0.25 * (1 - e), 9 - 5.6 * ease(Math.min(1, e / 0.75)));
    camera.lookAt(0, 0, 0);
    u.uAspect.value = size.width / size.height;
    u.uPR.value = gl.getPixelRatio();
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms}
        transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const count = typeof window !== "undefined" && window.innerWidth < 768 ? 3800 : 9000;

  useEffect(() => {
    let onScreen = true;
    const sync = () => setActive(onScreen && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
    if (wrap.current) io.observe(wrap.current);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);

  return (
    <div ref={wrap} style={{ position: "absolute", inset: 0 }}>
      <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ fov: 50, position: [0, 0, 9] }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }} onCreated={() => onReady?.()}>
        <Field count={count} />
      </Canvas>
    </div>
  );
}
