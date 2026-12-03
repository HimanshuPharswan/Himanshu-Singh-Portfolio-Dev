import { useEffect, useRef } from "react";
import { MOTION, clamp } from "../lib.js";

/* =====================================================================
   Wave field: a 3D landscape of glowing dots that rolls like a slow sea.
   - the pointer lifts the dots under it; a click/tap sends a ripple ring
   - one draw call of ~10k points, so it stays light on laptops and phones
   - only renders while the hero or contact section is on screen
   - one still frame when reduced motion is requested
   ===================================================================== */

const VERT = `
attribute vec2 aPos;
uniform float uTime, uAspect, uDpr, uCamY, uShockT, uMouseAmt, uSpread;
uniform vec2 uMouse, uShock;
varying float vAlpha;
varying vec3 vCol;
const float PITCH_C = 0.949, PITCH_S = 0.316, F = 1.6;
void main() {
  float z = -1.0 - aPos.y * 17.0;
  float x = aPos.x * (6.0 + aPos.y * 24.0) * uSpread;
  float t = uTime;
  float y = sin(x * 0.42 + t * 0.7) * 0.32
          + sin(z * 0.33 - t * 0.55) * 0.42
          + sin((x + z) * 0.85 + t * 1.15) * 0.12;
  vec2 dm = vec2(x, z) - uMouse;
  y += exp(-dot(dm, dm) * 0.45) * 0.8 * uMouseAmt;
  float sd = length(vec2(x, z) - uShock);
  y += exp(-pow(sd - uShockT * 7.0, 2.0) * 1.2) * exp(-uShockT * 1.1) * 1.3;

  vec3 p = vec3(x, y - uCamY, z);
  p = vec3(p.x, p.y * PITCH_C - p.z * PITCH_S, p.y * PITCH_S + p.z * PITCH_C);
  gl_Position = vec4(p.x * F / uAspect, p.y * F, 0.0, -p.z);
  float depth = clamp((-p.z - 1.0) / 17.0, 0.0, 1.0);
  gl_PointSize = max(1.0, 2.4 * uDpr * 6.0 / -p.z);
  vec3 near = vec3(0.56, 0.95, 1.0), far = vec3(0.66, 0.58, 1.0), peak = vec3(1.0, 0.52, 0.75);
  vCol = mix(mix(near, far, depth), peak, smoothstep(0.55, 1.3, y));
  vAlpha = (1.0 - depth * 0.8) * (0.3 + 0.7 * clamp(y * 0.45 + 0.55, 0.0, 1.0));
}`;

const FRAG = `
precision mediump float;
varying float vAlpha;
varying vec3 vCol;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.05, d) * vAlpha;
  gl_FragColor = vec4(vCol * a, a);
}`;

const PC = 0.949, PS = 0.316, F = 1.6;

export default function WaveField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const root = document.documentElement;
    let gl = null;
    try { gl = canvas.getContext("webgl", { antialias: false, alpha: true, depth: false, powerPreference: "high-performance" }); } catch { gl = null; }
    if (!gl) { root.classList.add("no-gl"); return; }

    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { root.classList.add("no-gl"); return; }
    gl.useProgram(prog);

    // grid of points; fewer on phones
    const small = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    const COLS = small ? 90 : 150, ROWS = small ? 48 : 72;
    const pts = new Float32Array(COLS * ROWS * 2);
    let k = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        pts[k++] = (c / (COLS - 1)) * 2 - 1;
        pts[k++] = Math.pow(r / (ROWS - 1), 1.35); // rows bunch up near the viewer
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    const U = {};
    ["uTime", "uAspect", "uDpr", "uCamY", "uShockT", "uMouseAmt", "uSpread", "uMouse", "uShock"].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 1, H = 1, camY = 2.6, camT = 2.6;
    const mouse = { x: 0, z: -6, tx: 0, tz: -6, amt: 0, tAmt: 0 };
    const shock = { x: 0, z: -6, t: 99 };
    const hero = document.getElementById("top"), contact = document.getElementById("contact");
    let visible = true, running = false, raf = 0, t0 = performance.now(), last = 0;

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    // screen point -> spot on the water plane (y = 0)
    const toWorld = (cx, cy) => {
      const mx = (cx / W) * 2 - 1, my = -((cy / H) * 2 - 1);
      let z = (-camY * (F * PC + my * PS)) / (F * PS - my * PC);
      if (!(z < -1)) z = -18; // pointer above the horizon: aim far away
      z = clamp(z, -18, -1);
      const zc = -camY * PS + z * PC;
      return { x: (mx * (W / H) * -zc) / F, z };
    };

    const onMove = (e) => {
      const w = toWorld(e.clientX, e.clientY);
      mouse.tx = w.x; mouse.tz = w.z; mouse.tAmt = 1;
    };
    const onDown = (e) => {
      if (!visible) return;
      if (e.target.closest && e.target.closest("a, button, summary, input, .glass, .work-frame")) return;
      const w = toWorld(e.clientX, e.clientY);
      shock.x = w.x; shock.z = w.z; shock.t = 0;
      if (!MOTION) draw(performance.now());
    };
    const onLeave = () => { mouse.tAmt = 0; };

    const measure = () => {
      const vh = window.innerHeight;
      const hr = hero && hero.getBoundingClientRect();
      const cr = contact && contact.getBoundingClientRect();
      const heroVis = hr && hr.bottom > 0;
      const contVis = cr && cr.top < vh && cr.bottom > 0;
      let op = 0;
      if (heroVis) {
        const p = clamp(-hr.top / (hr.height * 0.9), 0, 1);
        op = 1 - p; camT = 2.6 + p * 2.2; // rise up and away as you scroll
      } else if (contVis) {
        const p = clamp((vh - cr.top) / vh, 0, 1);
        op = p; camT = 4.8 - p * 2.4;    // settle back down at the end
      }
      canvas.style.opacity = op.toFixed(3);
      const v = !!(heroVis || contVis);
      if (v !== visible) { visible = v; if (v) start(); }
      if (!MOTION) draw(performance.now());
    };

    function draw(now) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      const ease = MOTION ? 1 - Math.pow(0.0015, dt) : 1;
      mouse.x += (mouse.tx - mouse.x) * ease; mouse.z += (mouse.tz - mouse.z) * ease;
      mouse.amt += (mouse.tAmt - mouse.amt) * ease * 0.6;
      camY += (camT - camY) * (MOTION ? 1 - Math.pow(0.02, dt) : 1);
      shock.t += dt;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U.uTime, MOTION ? (now - t0) / 1000 : 3);
      gl.uniform1f(U.uAspect, W / H);
      gl.uniform1f(U.uSpread, clamp(W / H / 1.6, 0.4, 1));
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform1f(U.uCamY, camY);
      gl.uniform1f(U.uShockT, MOTION ? shock.t : 99);
      gl.uniform1f(U.uMouseAmt, mouse.amt);
      gl.uniform2f(U.uMouse, mouse.x, mouse.z);
      gl.uniform2f(U.uShock, shock.x, shock.z);
      gl.drawArrays(gl.POINTS, 0, COLS * ROWS);
    }
    const frame = (now) => {
      if (!visible || document.hidden) { running = false; return; }
      draw(now);
      raf = requestAnimationFrame(frame);
    };
    function start() {
      if (!MOTION || running) return;
      running = true; last = 0;
      raf = requestAnimationFrame(frame);
    }
    const onVis = () => { if (!document.hidden && visible) start(); };
    const onResize = () => { resize(); measure(); };

    resize();
    measure();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); running = false; visible = false; root.classList.add("no-gl"); });
    if (MOTION) start(); else draw(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <>
      <div className="field-glow" aria-hidden="true" />
      <canvas ref={ref} className="field" aria-hidden="true" />
    </>
  );
}
