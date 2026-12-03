import projects from "../data/projects.js";
import { CATEGORIES, pad2 } from "../lib.js";
import { Arrow, ProjectImage } from "./ui.jsx";

/* Featured projects. Each screenshot sits in a browser-style frame with the
   same 16:10 shape as the screenshots, so the whole image is always visible. */
export default function Work() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <header className="sec-head">
        <p className="tag">[01] Selected work</p>
        <h2 id="work-title" className="sec-title reveal">Things I've <span className="grad">shipped</span></h2>
        <p className="sec-note reveal">
          {featured.length} builds I'm proud of, from React-connected product sites to custom-theme travel portals. Every one is live.
        </p>
      </header>

      <ol className="work-list">
        {featured.map((p, i) => {
          const link = p.links && p.links[0];
          const Frame = link ? "a" : "div";
          const frameProps = link
            ? { href: link[1], target: "_blank", rel: "noopener", "aria-label": `Visit ${p.name} (${link[0]}, opens in a new tab)` }
            : {};
          return (
            <li key={p.name} className={`work-item reveal ${i % 2 ? "flip" : ""}`}>
              <Frame className="work-frame" {...frameProps}>
                <span className="frame-bar" aria-hidden="true">
                  <i /><i /><i />
                  <span className="frame-url">{link ? link[0] : "private project"}</span>
                </span>
                <span className="frame-shot">
                  <ProjectImage name={p.img} alt={`Screenshot of ${p.name}`} lazy={i > 0} />
                </span>
              </Frame>

              <div className="work-info">
                <span className="work-n" aria-hidden="true">{pad2(i + 1)}</span>
                <p className="work-cat">{CATEGORIES[p.cat] || p.cat}</p>
                <h3>{p.name}</h3>
                <p className="work-desc">{p.desc}</p>
                <p className="chips">{p.stack.split(" · ").map((s) => <i key={s}>{s}</i>)}</p>
                {p.links && p.links.length > 0 && (
                  <p className="work-links">
                    {p.links.map(([label, url]) => (
                      <a key={url} className="btn btn-glass" href={url} target="_blank" rel="noopener">
                        <span>{label}</span><Arrow /><span className="sr"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
