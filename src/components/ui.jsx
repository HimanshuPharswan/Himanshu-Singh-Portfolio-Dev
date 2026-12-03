import { useEffect, useRef, useState } from "react";
import { imageSources, MOTION, FINE } from "../lib.js";

export const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowDown = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
);
export const Download = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);

/* Project image: tries each source in turn (Drive, link, local JPG backup). */
export function ProjectImage({ name, alt = "", lazy = true, className }) {
  const sources = useRef(imageSources(name));
  const [i, setI] = useState(0);
  useEffect(() => { sources.current = imageSources(name); setI(0); }, [name]);
  return (
    <img
      className={className}
      src={sources.current[i]}
      alt={alt}
      width="1200"
      height="750"
      decoding="async"
      loading={lazy ? "lazy" : "eager"}
      onError={() => setI((n) => (n < sources.current.length - 1 ? n + 1 : n))}
    />
  );
}

/* Button that drifts towards the pointer. */
export function Magnetic({ as: Tag = "a", className = "", children, ...rest }) {
  const ref = useRef(null);
  const on = FINE && MOTION;
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.3;
    const y = (e.clientY - r.top - r.height / 2) * 0.4;
    ref.current.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };
  const leave = () => { ref.current.style.transform = ""; };
  return (
    <Tag ref={ref} className={className} onPointerMove={on ? move : undefined} onPointerLeave={on ? leave : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/* Glass card whose border lights up under the pointer (only the hovered card does any work). */
export function Glass({ as: Tag = "div", className = "", children, ...rest }) {
  const move = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
    el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
  };
  return (
    <Tag className={`glass ${className}`} onPointerMove={FINE ? move : undefined} {...rest}>
      {children}
    </Tag>
  );
}

/* Number that counts up when it scrolls into view. */
export function CountUp({ to }) {
  const ref = useRef(null);
  const [v, setV] = useState(MOTION ? 0 : to);
  useEffect(() => {
    if (!MOTION) return;
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const s = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - s) / 1500);
        setV(Math.round(to * (1 - Math.pow(1 - t, 4))));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref} aria-hidden="true">{v}</span>;
}

/* Letters shuffle, then settle into the real word. */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/";
export function Scramble({ text, start, delay = 0, className }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!MOTION || !start) return;
    let raf, done = false;
    const t0 = performance.now() + delay, dur = 900;
    const finish = () => { done = true; setOut(text); };
    const timer = setTimeout(finish, delay + dur + 60);
    const step = (now) => {
      if (done) return;
      const t = (now - t0) / dur;
      if (t >= 0) {
        let s = "";
        for (let i = 0; i < text.length; i++) {
          s += t >= 0.25 + (i / text.length) * 0.7 ? text[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setOut(s);
      }
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => { done = true; clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [start, text, delay]);
  return <span className={className}>{out}</span>;
}
