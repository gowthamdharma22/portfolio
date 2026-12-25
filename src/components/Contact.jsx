import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { links } from "../content";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle");
  const send = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs.sendForm("service_88gs2tw", "template_oyl706p", form.current, "tEjukKSoKzRFAbne1")
      .then(() => { setStatus("sent"); form.current.reset(); })
      .catch(() => setStatus("error"));
  };
  return (
    <section className="section contact" id="contact">
      <div className="shead">
        <p className="shead-res"><span className="method m-post">POST</span> /contact</p>
        <h2 className="shead-title">Get in touch</h2>
      </div>
      <p className="lede2">Email me at <a href={`mailto:${links.email}`}>{links.email}</a>, or send a message here.</p>
      <form ref={form} onSubmit={send} className="form">
        <label>Name<input type="text" name="name" required autoComplete="name" /></label>
        <label>Email<input type="email" name="email" required autoComplete="email" /></label>
        <label className="wide">Message<textarea name="message" rows="5" required /></label>
        <div className="wide form-row">
          <button className="btn btn-solid" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending message" : "Send message"}</button>
          <p className="form-status" role="status">
            {status === "sent" && <><span className="ok">201 Created</span> Message sent. I'll reply by email.</>}
            {status === "error" && <><span className="err">503</span> Message not sent. Please email me directly.</>}
          </p>
        </div>
      </form>
      <footer className="footer"><span>Gowtham Dharma, {new Date().getFullYear()}</span><span>Built with React</span></footer>
    </section>
  );
}
