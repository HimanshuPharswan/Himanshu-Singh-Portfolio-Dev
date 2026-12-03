import { useCallback, useEffect, useRef, useState } from "react";
import { Loader, Cursor, Header, Toast } from "./components/Chrome.jsx";
import { Hero, Stats, Archive, Profile, Contact, Footer } from "./components/Sections.jsx";
import Work from "./components/Work.jsx";
import Hobbies from "./components/Hobbies.jsx";
import WaveField from "./components/WaveField.jsx";
import StackPit from "./components/StackPit.jsx";

// Header highlights these sections; some share a nav item.
const SPY = ["top", "work", "archive", "about", "services", "experience", "toolbox", "stack", "offclock", "contact"];
const NAV_OF = { archive: "work", services: "about", toolbox: "experience", stack: "experience" };

export default function App() {
  const [ready, setReady] = useState(false);
  const [section, setSection] = useState("top");
  const [toast, setToast] = useState("");
  const toastTimer = useRef(0);

  const onReady = useCallback(() => {
    setReady(true);
    document.documentElement.classList.add("ready");
  }, []);

  // reveal-on-scroll for anything with .reveal / .reveal-lines
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    document.querySelectorAll(".reveal, .reveal-lines").forEach((n) => {
      const sibs = n.parentElement ? Array.from(n.parentElement.children).filter((c) => c.classList.contains("reveal")) : [];
      const i = sibs.indexOf(n);
      if (i > 0) n.style.setProperty("--d", `${Math.min(i, 6) * 0.07}s`);
      io.observe(n);
    });
    return () => io.disconnect();
  }, []);

  // which section is in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setSection(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    SPY.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Loader onDone={onReady} />
      <WaveField />
      <Cursor />
      <Header active={NAV_OF[section] || section} />
      <main id="main">
        <Hero ready={ready} />
        <Stats />
        <Work />
        <Archive />
        <Profile active={section} />
        <StackPit />
        <Hobbies />
        <Contact onCopy={say} />
      </main>
      <Footer />
      <Toast msg={toast} />
    </>
  );
}
