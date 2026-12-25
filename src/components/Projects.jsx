import React from "react";
import SectionHead from "./SectionHead";
import { highlights, personal } from "../content";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHead path="/projects" title="Things I've built" note={`${highlights.length} items`} />
      <p className="note">From an enterprise eDiscovery platform. Client details are confidential, so these describe the engineering.</p>
      <div className="plist">
        {highlights.map((h) => (
          <article key={h.title} className="prow">
            <p className="pfig">{h.figure}</p>
            <div>
              <h3 className="ptitle">{h.title}</h3>
              <p className="pbody">{h.body}</p>
            </div>
          </article>
        ))}
      </div>
      <h3 className="subhead side-head">On the side</h3>
      <ul className="side">
        {personal.map((p) => (
          <li key={p.name}><a href={p.url} target="_blank" rel="noreferrer" className="side-link">{p.name}</a><span className="side-what">{p.what}</span></li>
        ))}
      </ul>
    </section>
  );
}
