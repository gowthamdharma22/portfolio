import React, { useState } from "react";
import { useSeen } from "../hooks";

// Real BenchmarkDotNet result on real documents.
const runs = [{ label: "Before", ms: 5830 }, { label: "After", ms: 1898 }];
const RACE = 3500;

export default function Race() {
  const [ref, seen] = useSeen(0.5);
  const [run, setRun] = useState(0);
  return (
    <div className="race" ref={ref}>
      {runs.map((r) => (
        <div key={r.label + run} className="race-row">
          <span className="race-label">{r.label}</span>
          <span className="race-lane">
            <span className={`race-bar ${r.label === "After" ? "race-fast" : ""} ${seen ? "race-go" : ""}`}
              style={{ "--w": `${(r.ms / runs[0].ms) * 100}%`, "--d": `${(r.ms / runs[0].ms) * RACE}ms` }} />
          </span>
          <span className="race-ms">{(r.ms / 1000).toFixed(2)} s</span>
        </div>
      ))}
      <button type="button" className="linkbtn" onClick={() => setRun((n) => n + 1)}>Run again</button>
    </div>
  );
}
