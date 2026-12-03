import { HOBBIES } from "../data/content.js";
import { Glass } from "./ui.jsx";

/* Simple line icons (24×24, stroked). Add a new one here to use it in content.js. */
const ICONS = {
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3" /><path d="M12 13v4M8.5 20h7M10 17h4v3h-4z" /></>,
  bike: <><circle cx="5.5" cy="16.5" r="3.5" /><circle cx="18.5" cy="16.5" r="3.5" /><path d="M5.5 16.5 9 10h5l4.5 6.5M14 10l-2-4h-2M9 10l3 6.5h6.5" /></>,
  mountain: <><path d="m3 20 6.5-11 4 6.5 2.5-4L21 20H3Z" /><path d="m8 11.5 1.5 1.5 1.5-1.5" /></>,
  cube: <><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" /><path d="M4 7.5 12 12l8-4.5M12 12v9" /><path d="M8 5.2l8 4.6M16 5.2 8 9.8" opacity=".5" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5M9 7h7M9 10.5h5" /></>,
  dumbbell: <><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" /></>,
  film: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" /></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /><circle cx="12" cy="12" r="2.5" /></>,
  news: <><rect x="3" y="4" width="15" height="16" rx="2" /><path d="M18 8h3v10a2 2 0 0 1-2 2h-1M7 8h7M7 12h7M7 16h4" /></>,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name] || ICONS.spark}</svg>
  );
}

export default function Hobbies() {
  return (
    <section className="offclock" id="offclock" aria-labelledby="offclock-title">
      <header className="sec-head sec-head-row">
        <div>
          <p className="tag">[04] Off the clock</p>
          <h2 id="offclock-title" className="sec-title reveal">Beyond the <span className="grad">browser</span></h2>
        </div>
        <p className="sec-note reveal">What I'm up to when the laptop is shut: open roads, long trails, a good puzzle and a football pitch.</p>
      </header>
      <ul className="bento">
        {HOBBIES.map((h) => (
          <Glass as="li" key={h.title} className={`hob reveal ${h.big ? "hob-big" : ""}`}>
            <span className="hob-icon"><Icon name={h.icon} /></span>
            <div>
              {h.big && <p className="hob-badge">Achievement</p>}
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          </Glass>
        ))}
      </ul>
    </section>
  );
}
