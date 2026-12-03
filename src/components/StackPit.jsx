import { useEffect, useRef } from "react";
import {
  siHtml5, siCss, siJavascript, siPhp, siReact, siNodedotjs, siMysql, siWordpress, siElementor,
  siWebflow, siShopify, siGooglesearchconsole, siGoogleanalytics, siRazorpay, siStripe, siN8n,
  siClaude, siGooglegemini, siFigma, siGit, siGithub,
} from "simple-icons";
import { MOTION, FINE, clamp } from "../lib.js";

/* =====================================================================
   The stack: a glass box full of logo balls, one per tool in the toolbox.
   Balls drop in when the box scrolls into view. Grab and throw them with a
   mouse, stir them by moving across, click (or tap) to bounce them up.
   Runs only while the box is on screen, and sleeps once everything settles.
   To add a ball: add a line below. `icon` is a Simple Icons logo; tools
   without one get a text label (`mono`) on their brand colour.
   ===================================================================== */
const BALLS = [
  { name: "HTML5", icon: siHtml5 },
  { name: "CSS", icon: siCss },
  { name: "JavaScript", icon: siJavascript },
  { name: "PHP", icon: siPhp },
  { name: "SQL", mono: "SQL", hex: "336791" },
  { name: "React", icon: siReact, hex: "20232A", fg: "61DAFB" },
  { name: "Node.js", icon: siNodedotjs },
  { name: "MySQL", icon: siMysql },
  { name: "Oracle", mono: "Oracle", hex: "C74634" },
  { name: "REST APIs", mono: "API", hex: "0E7490" },
  { name: "WordPress", icon: siWordpress, big: true },
  { name: "Elementor", icon: siElementor },
  { name: "Webflow", icon: siWebflow },
  { name: "Shopify", icon: siShopify },
  { name: "Search Console", icon: siGooglesearchconsole },
  { name: "Google Analytics 4", icon: siGoogleanalytics },
  { name: "SEO", mono: "SEO", hex: "7C3AED" },
  { name: "Razorpay", icon: siRazorpay, hex: "3395FF" },
  { name: "Stripe", icon: siStripe },
  { name: "n8n", icon: siN8n, hex: "EA4B71" },
  { name: "GoHighLevel", mono: "HL", hex: "188BF6" },
  { name: "Claude", icon: siClaude },
  { name: "ChatGPT", mono: "GPT", hex: "10A37F" },
  { name: "Gemini", icon: siGooglegemini },
  { name: "Figma", icon: siFigma, hex: "1E1E1E", fg: "F24E1E" },
  { name: "Canva", mono: "Canva", hex: "00C4CC" },
  { name: "Photoshop", mono: "Ps", hex: "001E36", fg: "31A8FF" },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub, hex: "24292F" },
  { name: "VS Code", mono: "VS", hex: "007ACC" },
];

const lum = (hex) => {
  const n = parseInt(hex, 16), ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};

// one pre-drawn sprite per ball, so each frame is just drawImage calls
function makeSprite(b, r, dpr) {
  const s = Math.ceil(r * 2 * dpr) + 2;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d");
  const R = (s - 2) / 2, cx = s / 2;
  const bg = "#" + (b.hex || b.icon.hex);
  const fg = b.fg ? "#" + b.fg : lum(b.hex || b.icon.hex) > 0.45 ? "#0b0d12" : "#ffffff";

  g.beginPath(); g.arc(cx, cx, R, 0, Math.PI * 2); g.fillStyle = bg; g.fill();
  // soft light from the top left
  const hl = g.createRadialGradient(cx - R * 0.45, cx - R * 0.55, R * 0.05, cx, cx, R * 1.05);
  hl.addColorStop(0, "rgba(255,255,255,.32)"); hl.addColorStop(0.5, "rgba(255,255,255,.04)"); hl.addColorStop(1, "rgba(0,0,0,.28)");
  g.fillStyle = hl; g.fill();
  g.lineWidth = Math.max(1, dpr); g.strokeStyle = "rgba(255,255,255,.22)"; g.stroke();

  g.fillStyle = fg;
  if (b.icon) {
    const size = R * 1.0, k = size / 24;
    g.save(); g.translate(cx - size / 2, cx - size / 2); g.scale(k, k);
    g.fill(new Path2D(b.icon.path)); g.restore();
  } else {
    const t = b.mono;
    let fs = R * (t.length <= 2 ? 0.8 : t.length <= 3 ? 0.62 : 0.44);
    g.font = `700 ${fs}px "Unbounded", "Geist", system-ui, sans-serif`;
    const w = g.measureText(t).width;
    if (w > R * 1.6) { fs *= (R * 1.6) / w; g.font = `700 ${fs}px "Unbounded", "Geist", system-ui, sans-serif`; }
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(t, cx, cx + fs * 0.06);
  }
  return c;
}

export default function StackPit() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current, canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 1, H = 1, base = 40, raf = 0, running = false, visible = false, dropped = false, calm = 0, last = 0;
    const balls = BALLS.map((b, i) => ({ ...b, i, x: 0, y: 0, vx: 0, vy: 0, a: 0, r: 40, m: 1, sprite: null }));
    const ptr = { x: -999, y: -999, vx: 0, vy: 0, inside: false, t: 0 };
    let drag = null;

    const sizeBalls = () => {
      base = clamp(Math.sqrt((W * H) / balls.length) * 0.33, 24, 58);
      balls.forEach((b, i) => {
        b.r = base * (b.big ? 1.3 : 0.86 + ((i * 37) % 10) / 34);
        b.m = b.r * b.r;
        b.sprite = makeSprite(b, b.r, dpr);
      });
    };

    const resize = () => {
      const rect = box.getBoundingClientRect();
      const oW = W, oH = H;
      W = Math.max(1, rect.width); H = Math.max(1, rect.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      sizeBalls();
      if (dropped) balls.forEach((b) => { b.x = clamp((b.x / oW) * W, b.r, W - b.r); b.y = clamp((b.y / oH) * H, b.r, H - b.r); });
      draw();
    };

    // start positions: spread across the width, stacked above the box
    const place = (above) => {
      balls.forEach((b, i) => {
        b.x = b.r + (((i * 0.6180339) % 1) * (W - 2 * b.r));
        b.y = above ? -b.r - i * (base * 0.9) - 20 : H - b.r - ((i * 0.37) % 1) * H * 0.5;
        b.vx = (((i * 0.731) % 1) - 0.5) * 240; b.vy = 0; b.a = i;
      });
    };

    const G = 2400, REST = 0.42;
    function step(dt) {
      for (const b of balls) {
        if (b === drag) {
          const nvx = (ptr.x - b.x) / Math.max(dt, 0.004) * 0.35, nvy = (ptr.y - b.y) / Math.max(dt, 0.004) * 0.35;
          b.vx = clamp(nvx, -3200, 3200); b.vy = clamp(nvy, -3200, 3200);
        } else {
          b.vy += G * dt;
          // stir: a moving mouse pushes nearby balls along with it
          if (ptr.inside && !drag) {
            const dx = b.x - ptr.x, dy = b.y - ptr.y, d2 = dx * dx + dy * dy, R = b.r + 46;
            if (d2 < R * R) {
              const d = Math.sqrt(d2) || 1, f = (1 - d / R);
              b.vx += (dx / d) * f * 900 * dt * 4 + ptr.vx * f * dt * 6;
              b.vy += (dy / d) * f * 900 * dt * 4 + ptr.vy * f * dt * 6;
            }
          }
        }
        b.vx *= 0.999;
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.a += (b.vx * dt) / b.r;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * REST; }
        else if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * REST; }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * REST; b.vx *= 0.985; if (Math.abs(b.vy) < 30) b.vy = 0; }
        if (b.y < b.r && b.vy < 0 && b.inside) { b.y = b.r; b.vy = Math.abs(b.vy) * REST; }
        if (b.y > b.r) b.inside = true;
      }
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < balls.length; i++) {
          const p = balls[i];
          for (let j = i + 1; j < balls.length; j++) {
            const q = balls[j];
            const dx = q.x - p.x, dy = q.y - p.y, rr = p.r + q.r, d2 = dx * dx + dy * dy;
            if (d2 >= rr * rr || d2 === 0) continue;
            const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = rr - d;
            const ip = p === drag ? 0 : 1 / p.m, iq = q === drag ? 0 : 1 / q.m, is = ip + iq;
            if (!is) continue;
            p.x -= nx * over * (ip / is); p.y -= ny * over * (ip / is);
            q.x += nx * over * (iq / is); q.y += ny * over * (iq / is);
            const vn = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
            if (vn < 0) {
              const j2 = (-(1 + REST) * vn) / is;
              p.vx -= j2 * nx * ip; p.vy -= j2 * ny * ip;
              q.vx += j2 * nx * iq; q.vy += j2 * ny * iq;
            }
          }
        }
      }
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const b of balls) {
        if (!b.sprite || b.y < -b.r) continue;
        const s = b.sprite.width / dpr;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
        ctx.drawImage(b.sprite, -s / 2, -s / 2, s, s);
        ctx.restore();
      }
    }

    function frame(now) {
      if (!visible || document.hidden) { running = false; return; }
      const dt = last ? Math.min(0.033, (now - last) / 1000) : 0.016;
      last = now;
      for (let k = 0; k < 3; k++) step(dt / 3);
      ptr.vx *= 0.85; ptr.vy *= 0.85;
      draw();
      let e = 0;
      for (const b of balls) e += b.vx * b.vx + b.vy * b.vy;
      calm = e / balls.length < 400 && !drag && balls.every((b) => b.inside) ? calm + 1 : 0;
      if (calm > 40) { running = false; return; }
      raf = requestAnimationFrame(frame);
    }
    function wake() {
      calm = 0;
      if (!MOTION || running || !visible) return;
      running = true; last = 0;
      raf = requestAnimationFrame(frame);
    }

    const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const hit = (x, y) => {
      for (let i = balls.length - 1; i >= 0; i--) { const b = balls[i]; if ((b.x - x) ** 2 + (b.y - y) ** 2 < b.r * b.r) return b; }
      return null;
    };
    const bounce = (x, y) => {
      balls.forEach((b) => {
        const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy) || 1, f = clamp(1 - d / (W * 0.6), 0, 1);
        b.vx += (dx / d) * 900 * f; b.vy -= 700 + 900 * f;
      });
    };
    let downAt = null;
    const onDown = (e) => {
      const [x, y] = local(e);
      ptr.x = x; ptr.y = y;
      downAt = { x, y, t: performance.now() };
      if (e.pointerType === "mouse") {
        drag = hit(x, y);
        if (drag) { canvas.setPointerCapture(e.pointerId); box.classList.add("grabbing"); }
      }
      wake();
    };
    const onMove = (e) => {
      const [x, y] = local(e);
      const now = performance.now(), dt = Math.max(8, now - (ptr.t || now)) / 1000;
      ptr.vx = (x - ptr.x) / dt; ptr.vy = (y - ptr.y) / dt; ptr.t = now;
      ptr.x = x; ptr.y = y; ptr.inside = e.pointerType === "mouse";
      if (FINE) box.classList.toggle("over", !!hit(x, y));
      wake();
    };
    const onUp = (e) => {
      const [x, y] = local(e);
      if (drag) { drag = null; box.classList.remove("grabbing"); }
      else if (downAt && Math.hypot(x - downAt.x, y - downAt.y) < 8 && performance.now() - downAt.t < 400) bounce(x, y);
      downAt = null;
      if (!MOTION) draw();
      wake();
    };
    const onLeave = () => { ptr.inside = false; box.classList.remove("over"); };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !dropped && en.intersectionRatio > 0.2) {
        dropped = true;
        if (MOTION) place(true);
        else { place(false); balls.forEach((b) => { b.inside = true; }); for (let k = 0; k < 900; k++) step(1 / 120); draw(); }
      }
      if (visible) wake();
    }, { threshold: [0, 0.25] });

    const ro = new ResizeObserver(() => { resize(); wake(); });
    const onVis = () => { if (!document.hidden) wake(); };

    const init = () => { resize(); io.observe(box); ro.observe(box); };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(init);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf); running = false; visible = false;
      io.disconnect(); ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <section className="stack" id="stack" aria-labelledby="stack-title">
      <header className="sec-head sec-head-row">
        <div>
          <p className="tag">[03.B] The stack</p>
          <h2 id="stack-title" className="sec-title reveal">Tools of the <span className="grad">trade</span></h2>
        </div>
        <p className="sec-note reveal">Every ball is a language, framework or tool I work with day to day. Go on, throw a few around.</p>
      </header>
      <div className="pit reveal" ref={boxRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
        <p className="pit-hint" aria-hidden="true">
          <span className="hint-desk">Drag to throw · click to bounce</span>
          <span className="hint-touch">Tap to bounce</span>
        </p>
        <ul className="sr">{BALLS.map((b) => <li key={b.name}>{b.name}</li>)}</ul>
      </div>
    </section>
  );
}
