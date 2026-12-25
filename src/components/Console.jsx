import React, { useEffect, useState } from "react";
import { logLines } from "../content";
import { reduceMotion } from "../hooks";

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

export default function Console() {
  const [lines, setLines] = useState(() => logLines.slice(0, 4).map((l, i) => ({ ...l, k: i, t: now() })));
  useEffect(() => {
    if (reduceMotion()) return;
    let i = 4, k = 4;
    const t = setInterval(() => {
      const l = logLines[i % logLines.length];
      i += 1; k += 1;
      setLines((prev) => [...prev.slice(-4), { ...l, k, t: now() }]);
    }, 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="console" role="img" aria-label="Live request log listing facts: 2.5 years experience, zipping 1.90 seconds down from 5.83, stack .NET, Node.js and Kafka, based in Chennai.">
      <div className="console-top">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="console-name">gowtham.dev</span>
        <span className="live"><span className="live-dot" />live</span>
      </div>
      <div className="console-body">
        {lines.map((l) => (
          <p key={l.k} className="logline">
            <span className="log-t">{l.t}</span>
            <span className={`method m-${l.m.toLowerCase()}`}>{l.m}</span>
            <span className="log-p">{l.p}</span>
            <span className="ok">{l.s}</span>
            <span className="log-v">{l.v}</span>
          </p>
        ))}
        <p className="logline cursor-line"><span className="cursor" aria-hidden="true" /></p>
      </div>
    </div>
  );
}
