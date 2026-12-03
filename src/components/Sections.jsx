import { useEffect, useMemo, useRef, useState } from "react";
import projects from "../data/projects.js";
import { STATS, SERVICES, JOBS, INTERNSHIPS, EDUCATION, CERTIFICATES, TOOLBOX } from "../data/content.js";
import { MOTION, FINE, CATEGORIES, RESUME, EMAIL, LINKEDIN, pad2, clamp, lerp } from "../lib.js";
import { Arrow, ArrowDown, Download, Magnetic, Glass, CountUp, Scramble, ProjectImage } from "./ui.jsx";

/* ================= HERO ================= */
export function Hero({ ready }) {
  return (
    <section className="hero" id="top">
      <div className="hero-corner tl" aria-hidden="true"><span>HS / Portfolio</span><span>Index 2026</span></div>
      <div className="hero-corner tr" aria-hidden="true"><span>30.3165° N</span><span>78.0322° E</span></div>
      <div className="hero-body">
        <p className="hero-kicker"><span className="dot" />Available for freelance work</p>
        <h1 className="hero-title" aria-label="Himanshu Singh">
          <span className="ln" aria-hidden="true"><Scramble text="HIMANSHU" start={ready} delay={100} /></span>
          <span className="ln ln-2" aria-hidden="true">
            <Scramble className="grad-word" text="SINGH" start={ready} delay={260} />
            <em className="hero-role">Web<br />developer</em>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="hero-intro">
            I build <b>WordPress and custom PHP websites</b> that load fast, rank well and keep working,
            connect them to React apps and payment gateways, and keep <b>50+ live sites</b> updated, fast and secure.
          </p>
          <div className="hero-cta">
            <Magnetic className="btn btn-ice" href="#work"><span>View the work</span><ArrowDown /></Magnetic>
            <Magnetic className="btn btn-glass" href={RESUME} target="_blank" rel="noopener"><span>Download CV</span><Download /></Magnetic>
          </div>
        </div>
      </div>
      <div className="hero-corner bl" aria-hidden="true">
        <span className="hint-desk">Move your cursor · click to send a wave</span>
        <span className="hint-touch">Touch to send a wave</span>
      </div>
      <a className="scroll-cue" href="#stats" aria-label="Scroll down"><span>Scroll</span><i /></a>
    </section>
  );
}

/* ================= STATS ================= */
export function Stats() {
  return (
    <section className="stats" id="stats" aria-label="In numbers">
      <ul>
        {STATS.map((s) => (
          <Glass as="li" key={s.label} className="reveal">
            <b><CountUp to={s.n} /><sup aria-hidden="true">{s.suffix}</sup></b>
            <span><i className="sr">{s.sr} </i>{s.label}</span>
          </Glass>
        ))}
      </ul>
    </section>
  );
}

/* ================= ARCHIVE ================= */
const FILTERS = [["all", "All"], ["wordpress", "WordPress"], ["custom-themes", "Custom themes"], ["integration", "Integrations"], ["automation", "Automation"]];

function Peek({ img }) {
  // floating screenshot that follows the mouse over the table
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const m = { x: 0, y: 0 }, p = { x: 0, y: 0 };
    let raf = 0;
    const loop = () => {
      const px = p.x;
      p.x = lerp(p.x, m.x, 0.16); p.y = lerp(p.y, m.y, 0.16);
      const flip = p.x > window.innerWidth - 440;
      el.style.transform = `translate3d(${(p.x + (flip ? -400 : 36)).toFixed(1)}px,${(p.y - 120).toFixed(1)}px,0) rotate(${clamp((p.x - px) * 0.4, -6, 6).toFixed(2)}deg)`;
      raf = Math.abs(p.x - m.x) + Math.abs(p.y - m.y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => { m.x = e.clientX; m.y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className={`peek ${img ? "show" : ""}`} aria-hidden="true">
      <div className="peek-in">{img && <ProjectImage name={img} lazy={false} />}</div>
    </div>
  );
}

export function Archive() {
  const [filter, setFilter] = useState("all");
  const [hover, setHover] = useState(null);
  const counts = useMemo(() => {
    const c = { all: projects.length };
    projects.forEach((p) => { c[p.cat] = (c[p.cat] || 0) + 1; });
    return c;
  }, []);
  const shown = projects.map((p, i) => ({ ...p, i })).filter((p) => filter === "all" || p.cat === filter);

  return (
    <section className="archive" id="archive" aria-labelledby="archive-title">
      <header className="sec-head sec-head-row">
        <div>
          <p className="tag">[01.b] Archive</p>
          <h2 id="archive-title" className="sec-title reveal">Every <span className="grad">project</span></h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.filter(([k]) => counts[k]).map(([k, label]) => (
            <button key={k} type="button" className={filter === k ? "on" : ""} aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {label}<sup>{counts[k]}</sup>
            </button>
          ))}
        </div>
      </header>
      <p className="sr" role="status" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      <div className="table" role="table" aria-label="All projects">
        <div className="t-head" role="row">
          <span role="columnheader">#</span><span role="columnheader">Project</span>
          <span role="columnheader">Type</span><span role="columnheader">Built with</span><span role="columnheader">Link</span>
        </div>
        <div className="t-body" role="rowgroup" onMouseLeave={() => setHover(null)}>
          {shown.map((p) => (
            <div key={p.name + filter} className="t-row" role="row" onMouseEnter={FINE ? () => setHover(p.img) : undefined}>
              <span className="t-n" role="cell">{pad2(p.i + 1)}</span>
              <span className="t-name" role="cell">{p.name}{p.desc && <small>{p.desc}</small>}</span>
              <span className="t-cat" role="cell">{CATEGORIES[p.cat] || p.cat}</span>
              <span className="t-stack" role="cell">{p.stack}</span>
              <span className="t-link" role="cell">
                {p.links && p.links.length
                  ? p.links.map(([label, url]) => (
                      <a key={url} href={url} target="_blank" rel="noopener">{label}<Arrow /><span className="sr"> (opens in a new tab)</span></a>
                    ))
                  : <span className="none">Private / internal</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
      {FINE && MOTION && <Peek img={hover} />}
    </section>
  );
}

/* ================= ABOUT / SERVICES / EXPERIENCE / TOOLBOX ================= */
const LEDE = "I care about the part of web work most people never see: sites that stay fast, updates that don't break anything, and the SEO groundwork that helps a page get found.";

function Lede() {
  // words light up one by one as the paragraph scrolls through the screen
  const ref = useRef(null);
  const [lit, setLit] = useState(MOTION ? 0 : 999);
  const words = LEDE.split(" ");
  useEffect(() => {
    if (!MOTION) return;
    const el = ref.current;
    let on = false, raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      setLit(Math.round(clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1) * words.length));
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) onScroll(); });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [words.length]);
  return (
    <p ref={ref} className="lede" aria-label={LEDE}>
      {words.map((w, i) => <span key={i} aria-hidden="true" className={`w ${i < lit ? "on" : ""}`}>{w} </span>)}
    </p>
  );
}

function Ledger({ rows }) {
  return (
    <ul className="ledger">
      {rows.map(([a, b, c]) => <li key={a}><span>{a}</span><span>{b}</span><time>{c}</time></li>)}
    </ul>
  );
}

const SIDE_NAV = [["about", "About"], ["services", "Services"], ["experience", "Experience"], ["toolbox", "Toolbox"]];

export function Profile({ active }) {
  return (
    <div className="split">
      <aside className="split-side">
        <div className="side-in">
          <div className="orb" aria-hidden="true"><span>HS</span><i /><i /><i /></div>
          <p className="side-name">Himanshu Singh</p>
          <p className="side-role">Web developer · Dehradun, India</p>
          <p className="side-line">I make websites that are quick to load, easy to find and calm to maintain.</p>
          <nav className="side-nav" aria-label="On this part of the page">
            {SIDE_NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""}><i />{label}</a>
            ))}
          </nav>
          <ul className="side-social">
            <li><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href={`mailto:${EMAIL}`}>Email</a></li>
            <li><a href={RESUME} target="_blank" rel="noopener">Resume</a></li>
          </ul>
        </div>
      </aside>

      <div className="split-main">
        <section className="block" id="about" aria-labelledby="about-title">
          <p className="tag">[02] About</p>
          <h2 id="about-title" className="sr">About</h2>
          <Lede />
          <div className="prose reveal">
            <p>For three years I've built websites from scratch, redesigned company sites and kept more than fifty of them updated, fast and secure. Most of that work lives in <b>WordPress</b>, <b>Elementor</b> and <b>custom PHP</b>.</p>
            <p>Lately it reaches further: <b>React apps</b> connected to WordPress, <b>Stripe and Razorpay</b> payments, REST APIs and login flows, plus automation in <b>n8n</b> and <b>GoHighLevel</b> that takes manual jobs off a team's plate. I test on real devices and browsers, write clear bug reports, and fix what I find.</p>
          </div>
        </section>

        <section className="block" id="services" aria-labelledby="services-title">
          <p className="tag">[02.b] Services</p>
          <h2 id="services-title" className="block-title reveal">What I can <span className="grad">do for you</span></h2>
          <ul className="svc">
            {SERVICES.map((s, i) => (
              <Glass as="li" key={s.title} className="svc-card reveal">
                <span className="svc-n">{pad2(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="svc-tags">{s.tags}</span>
              </Glass>
            ))}
          </ul>
        </section>

        <section className="block" id="experience" aria-labelledby="exp-title">
          <p className="tag">[03] Experience</p>
          <h2 id="exp-title" className="block-title reveal">Where I've <span className="grad">done the work</span></h2>
          <ol className="jobs">
            {JOBS.map((j) => (
              <li key={j.role + j.when} className="job reveal">
                <p className="job-when">{j.when}</p>
                <div className="job-main">
                  <h3>
                    {j.role}{" "}
                    <span className="job-at">· {j.link ? <a href={j.link} target="_blank" rel="noopener">{j.company}</a> : j.company}</span>
                  </h3>
                  <p className="job-desc">{j.summary}</p>
                  {j.points.length > 0 && (
                    <details>
                      <summary>All responsibilities</summary>
                      <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    </details>
                  )}
                  <p className="chips">{j.chips.map((c) => <i key={c}>{c}</i>)}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="ledgers">
            <div className="reveal">
              <h3 className="mini">Internships &amp; contract work</h3>
              <Ledger rows={INTERNSHIPS} />
            </div>
            <div className="reveal">
              <h3 className="mini">Education</h3>
              <Ledger rows={EDUCATION} />
              <h3 className="mini">Certifications</h3>
              <Ledger rows={CERTIFICATES} />
            </div>
          </div>
        </section>

        <section className="block" id="toolbox" aria-labelledby="tools-title">
          <p className="tag">[03.b] Toolbox</p>
          <h2 id="tools-title" className="block-title reveal">The kit I <span className="grad">reach for</span></h2>
          <div className="kit">
            {TOOLBOX.map(([group, items]) => (
              <div key={group} className="kit-row reveal">
                <h3>{group}</h3>
                <p className="chips">{items.map((t) => <i key={t}>{t}</i>)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ================= CONTACT + FOOTER ================= */
export function Contact({ onCopy }) {
  const copy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(() => onCopy("Email copied"), () => onCopy(EMAIL));
    } else onCopy(EMAIL);
  };
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <p className="tag">[05] Contact</p>
      <h2 id="contact-title" className="contact-title reveal-lines">
        <span className="ln"><span>Got a site that</span></span>
        <span className="ln"><span>needs to <span className="grad">work?</span></span></span>
      </h2>
      <Magnetic className="mail" href={`mailto:${EMAIL}`}><span>{EMAIL}</span><Arrow /></Magnetic>
      <div className="contact-row">
        <button type="button" className="btn btn-glass" onClick={copy}><span>Copy email</span></button>
        <a className="btn btn-glass" href={LINKEDIN} target="_blank" rel="noopener"><span>LinkedIn</span></a>
        <a className="btn btn-glass" href={RESUME} target="_blank" rel="noopener"><span>Resume (PDF)</span></a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <span>© 2026 Himanshu Singh</span>
      <span>Built with React &amp; WebGL in Dehradun</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
