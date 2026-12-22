import { useState } from "react";
import { data } from "../data";

export default function Contact() {
  const [msg, setMsg] = useState({ name: "", body: "" });
  const mailto = `mailto:${data.email}?subject=${encodeURIComponent("Portfolio message from " + msg.name)}&body=${encodeURIComponent(msg.body)}`;

  return (
    <main className="wrap">
        <section id="Contact">
          <h2>Contact</h2>
          <p>Email <a href={`mailto:${data.email}`}>{data.email}</a>, or find me on{" "}
            <a href={data.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> and{" "}
            <a href={data.github} target="_blank" rel="noreferrer">GitHub</a>.</p>
          <form onSubmit={e => { e.preventDefault(); window.location.href = mailto; }}>
            <input required aria-label="Your name" placeholder="Your name" value={msg.name}
              onChange={e => setMsg({ ...msg, name: e.target.value })} />
            <textarea required rows="5" aria-label="Message" placeholder="Message" value={msg.body}
              onChange={e => setMsg({ ...msg, body: e.target.value })} />
            <div><button className="btn fill" type="submit">Open email draft</button></div>
          </form>
        </section>
    </main>
  );
}
