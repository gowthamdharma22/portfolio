import React from "react";
import SectionHead from "./SectionHead";
import { work } from "../content";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHead path="/experience" title="Experience" note={`${work.length} items`} />
      <ol className="timeline">
        {work.map((w) => (
          <li key={w.role + w.from} className="tl">
            <p className="tl-dates">{w.from} to {w.to}</p>
            <div>
              <h3 className="tl-role">{w.role}</h3>
              <p className="tl-org">{w.org}, {w.place}</p>
              <ul className="tl-points">{w.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
