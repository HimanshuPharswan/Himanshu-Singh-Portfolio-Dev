import { useEffect, useRef, useState } from "react";
import { MOTION, FINE, EMAIL, lerp } from "../lib.js";
import { Magnetic } from "./ui.jsx";

const NAV = [
  ["work", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["offclock", "Off the clock"],
  ["contact", "Contact"],
];

/* ---------------- Boot loader ---------------- */
export function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(!MOTION);
  useEffect(() => {
    if (!MOTION) { onDone(); return; }
    let seen = false;
    try { seen = sessionStorage.getItem("hs-seen") === "1"; sessionStorage.setItem("hs-seen", "1"); } catch { /* private mode */ }
    const min = seen ? 400 : 1400, t0 = performance.now();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setPct(100);
      setTimeout(() => { setGone(true); onDone(); }, 150);
    };
    const safety = setTimeout(finish, 3000);
    const tick = setInterval(() => {
      const t = Math.min(1, (performance.now() - t0) / min);
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t >= 1) { clearInterval(tick); finish(); }
    }, 30);
    return () => { clearInterval(tick); clearTimeout(safety); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!MOTION) return null;
  return (
    <div className={`boot ${gone ? "done" : ""}`} aria-hidden="true">
      <div className="boot-log">
        <p><span>&gt;</span> hs.portfolio v4.0 (react)</p>
        <p><span>&gt;</span> mounting components<b className="ok">ok</b></p>
        <p><span>&gt;</span> loading 25 projects<b className="ok">ok</b></p>
        <p><span>&gt;</span> drawing the wave field<b className="ok">ok</b></p>
      </div>
      <div className="boot-num"><span className="boot-pct">{String(pct).padStart(3, "0")}</span></div>
      <div className="boot-bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></div>
    </div>
  );
}

/* ---------------- Cursor: a small ring that trails the pointer ---------------- */
export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!FINE || !MOTION) return;
    const el = ref.current;
    const m = { x: -100, y: -100 }, c = { x: -100, y: -100 };
    let raf = 0;
    // the loop only runs while the ring is catching up, so an idle page costs nothing
    const loop = () => {
      c.x = lerp(c.x, m.x, 0.25); c.y = lerp(c.y, m.y, 0.25);
      el.style.transform = `translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,0)`;
      raf = Math.abs(c.x - m.x) + Math.abs(c.y - m.y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      m.x = e.clientX; m.y = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const over = (e) => {
      const t = e.target;
      const card = t.closest && t.closest(".work-frame");
      el.classList.toggle("big", !!card);
      el.classList.toggle("link", !card && !!(t.closest && t.closest("a, button, summary")));
    };
    const leave = () => el.classList.add("hide");
    const enter = () => el.classList.remove("hide");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);
    document.documentElement.classList.add("cursor-on");
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, []);
  if (!FINE || !MOTION) return null;
  return <div ref={ref} className="cur" aria-hidden="true"><span>Visit</span></div>;
}

/* ---------------- Header with live clock, nav and phone menu ---------------- */
function Clock() {
  const [now, setNow] = useState("--:--:--");
  useEffect(() => {
    let fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }); } catch { return; }
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <time>{now}</time>;
}

export function Header({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ref = useRef(null), btn = useRef(null), menu = useRef(null);

  useEffect(() => {
    let lastY = window.scrollY, ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        setScrolled(y > 30);
        const focusInside = ref.current && ref.current.contains(document.activeElement);
        if (y > lastY + 4 && y > 600 && !focusInside) setHidden(true);
        else if (y < lastY - 4 || y < 600) setHidden(false);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const main = document.getElementById("main"), foot = document.querySelector(".foot");
    [main, foot].forEach((n) => { if (n) n.inert = open; });
    document.body.style.overflow = open ? "hidden" : "";
    document.documentElement.classList.toggle("menu-open", open);
    if (open) { const a = menu.current && menu.current.querySelector("a"); if (a) a.focus(); }
    const key = (e) => { if (e.key === "Escape" && open) { setOpen(false); btn.current.focus(); } };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  return (
    <>
      <header ref={ref} className={`hud ${scrolled ? "scrolled" : ""} ${hidden && !open ? "hide" : ""}`} onFocus={() => setHidden(false)}>
        <a className="logo" href="#top" aria-label="Himanshu Singh, back to top">
          <span className="logo-mark"><i /></span>
          <span className="logo-txt">Himanshu<b>Singh</b></span>
        </a>
        <p className="hud-clock" aria-hidden="true"><span>Dehradun</span> <Clock /> <span>IST</span></p>
        <nav className="hud-nav" aria-label="Sections">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : ""} aria-current={active === id ? "true" : undefined}>
              <small>0{i + 1}</small>{label}
            </a>
          ))}
        </nav>
        <Magnetic className="btn btn-ice hud-cta" href="#contact"><span>Let's talk</span></Magnetic>
        <button ref={btn} className="menu-btn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr">Menu</span><i /><i />
        </button>
      </header>
      <div ref={menu} className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <nav aria-label="Menu">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><small>0{i + 1}</small>{label}</a>
          ))}
        </nav>
        <p className="menu-foot"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </div>
    </>
  );
}

/* ---------------- Toast ---------------- */
export function Toast({ msg }) {
  return <div className={`toast ${msg ? "show" : ""}`} role="status" aria-live="polite">{msg}</div>;
}
