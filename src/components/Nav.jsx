import React, { useEffect, useState } from "react";
import { routes } from "../content";

export default function Nav({ active, theme, setTheme }) {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const dark = theme === "dark";
  return (
    <div className={`navwrap ${small ? "nav-small" : ""}`}>
      <nav className="nav" aria-label="Sections">
        <a href="#top" className="nav-brand" aria-label="Back to top">GD</a>
        <div className="nav-routes">
          {routes.map((r) => (
            <a key={r.id} href={`#${r.id}`} className={`route ${active === r.id ? "route-on" : ""}`} aria-current={active === r.id ? "true" : undefined}>
              {active === r.id && <span className="route-get">GET </span>}{r.path}
            </a>
          ))}
        </div>
        <button type="button" className="theme" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
          {dark ? (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
          )}
        </button>
      </nav>
    </div>
  );
}
