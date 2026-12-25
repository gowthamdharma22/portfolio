import React from "react";
import Console from "./Console";
import { links } from "../content";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="glow" aria-hidden="true" />
      <div className="hero-text">
        <p className="hello">Hi, I'm</p>
        <h1 className="name">Gowtham Dharma</h1>
        <p className="role">Full stack engineer, mostly backend.</p>
        <p className="lede">I build services that move and process documents at scale: .NET microservices, Elasticsearch and Kafka. Node.js is my favourite.</p>
        <div className="cta">
          <a className="btn btn-solid" href={`mailto:${links.email}`}>Email me</a>
          <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <Console />
    </header>
  );
}
