import React from "react";
import SectionHead from "./SectionHead";
import Race from "./Race";
import { useTilt } from "../hooks";

function Tile({ className = "", children }) {
  const ref = useTilt(4);
  return <div ref={ref} className={`tile ${className}`}>{children}</div>;
}

export default function Bento() {
  return (
    <section className="section" id="about">
      <SectionHead path="/about" title="At a glance" />
      <div className="bento">
        <Tile className="t-race">
          <p className="big">~3x</p>
          <p className="t-label">faster zipping on real documents</p>
          <p className="t-small">Store already-compressed files, deflate only text. Benchmarked with BenchmarkDotNet.</p>
          <Race />
        </Tile>
        <Tile className="t-plain">
          <p className="mid">2.5 yrs</p>
          <p className="t-label">building one enterprise platform, .NET in production</p>
        </Tile>
        <Tile className="t-teal">
          <p className="t-head">Data and messaging</p>
          <p className="t-label">Elasticsearch, Kafka, MongoDB, Redis</p>
        </Tile>
        <Tile className="t-plain">
          <p className="t-head">Learning now</p>
          <p className="t-label">Java and Spring Boot, on side projects</p>
        </Tile>
        <Tile className="t-violet">
          <p className="t-head">Node.js</p>
          <p className="t-label">My favourite. Next.js and TypeScript on the front.</p>
        </Tile>
        <Tile className="t-wide">
          <p className="t-head">Contractor, then hired directly</p>
          <p className="t-label">Started on the platform through Codingmart in 2024. TransPerfect hired me directly in 2026.</p>
        </Tile>
        <Tile className="t-plain">
          <p className="t-head">Chennai, India</p>
          <p className="t-label">Based here, flexible hours</p>
        </Tile>
        <Tile className="t-plain">
          <p className="t-head">Shipped with care</p>
          <p className="t-label">k6 load tests, security fixes, OpenTelemetry metrics</p>
        </Tile>
      </div>
    </section>
  );
}
