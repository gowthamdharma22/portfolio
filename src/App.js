import React, { useEffect, useState } from "react";
import "./theme.css";
import { routes } from "./content";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Bento from "./components/Bento";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

const startTheme = () => {
  try { const t = localStorage.getItem("gd-theme"); if (t) return t; } catch (e) {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function App() {
  const [theme, setTheme] = useState(startTheme);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("gd-theme", theme); } catch (e) {}
  }, [theme]);

  useEffect(() => {
    const els = routes.map((r) => document.getElementById(r.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting && window.scrollY >= 200) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <Nav active={active} theme={theme} setTheme={setTheme} />
      <Hero />
      <main>
        <Bento />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
