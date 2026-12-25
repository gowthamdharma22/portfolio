import React from "react";
import SectionHead from "./SectionHead";
import { skills } from "../content";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHead path="/skills" title="Skills" />
      <div className="skills">
        <div>
          <h3 className="subhead">Used in production</h3>
          <p className="chips">{skills.production.map((s) => <span key={s} className="chip">{s}</span>)}</p>
        </div>
        <div>
          <h3 className="subhead">Used in client projects</h3>
          <p className="chips">{skills.projects.map((s) => <span key={s} className="chip chip-line">{s}</span>)}</p>
        </div>
      </div>
    </section>
  );
}
