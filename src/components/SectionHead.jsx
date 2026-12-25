import React from "react";

// Section title with a small response line, like an API reply.
export default function SectionHead({ path, title, note }) {
  return (
    <div className="shead">
      <p className="shead-res"><span className="method">GET</span> {path} <span className="ok">200 OK</span>{note ? <span className="shead-note">{note}</span> : null}</p>
      <h2 className="shead-title">{title}</h2>
    </div>
  );
}
