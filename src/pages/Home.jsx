import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { data, layers, layerOf } from "../data";

// Hero graphic: orbiting stack around a code window
const orbit = ["React", "Next.js", "Node.js", "NestJS", "Django", "Postgres", "Docker", "AWS", "RAG"];
const code = [
  ["const", " developer = {"],
  ["  name", ': "A.K. Jabir",'],
  ["  frontend", ': ["React", "Next.js"],'],
  ["  backend", ': ["Node", "NestJS", "Django"],'],
  ["  ai", ': ["RAG", "agents"],'],
  ["  remote", ": true,"],
  ["}", ";"],
];

function HeroArt() {
  return (
    <div className="art" aria-hidden="true">
      <div className="ring">
        {orbit.map((o, i) => (
          <span key={o} style={{ "--a": `${(i * 360) / orbit.length}deg`, "--k": layerOf(o) }}><b>{o}</b></span>
        ))}
      </div>
      <pre className="win">
        <span className="bar"><i /><i /><i /></span>
        {code.map(([k, v], i) => (
          <code key={k} style={{ animationDelay: `${0.3 + i * 0.35}s` }}><em>{k}</em>{v}</code>
        ))}
      </pre>
    </div>
  );
}

function Clocks() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  const at = timeZone => now.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
  return (
    <p className="clocks">
      <span>Dhaka <b>{at("Asia/Dhaka")}</b></span>
      <span>New York <b>{at("America/New_York")}</b></span>
      <span>San Francisco <b>{at("America/Los_Angeles")}</b></span>
    </p>
  );
}

function useTyping(words) {
  const [t, setT] = useState({ w: 0, n: 0, back: false });
  useEffect(() => {
    const full = words[t.w];
    const wait = !t.back && t.n === full.length ? 1400 : t.back ? 40 : 80;
    const id = setTimeout(() => setT(c => {
      if (!c.back) return c.n < full.length ? { ...c, n: c.n + 1 } : { ...c, back: true };
      return c.n > 0 ? { ...c, n: c.n - 1 } : { w: (c.w + 1) % words.length, n: 0, back: false };
    }), wait);
    return () => clearTimeout(id);
  }, [t, words]);
  return words[t.w].slice(0, t.n);
}

const roles = ["React and Next.js apps", "Node.js and NestJS APIs", "AI-powered products", "scalable SaaS"];

export default function Home() {
  const typed = useTyping(roles);
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <div>
            <h1 className="shine">{data.name}</h1>
            <h3>{data.role}</h3>
            <p className="type">I build {typed}<span className="caret" /></p>
            <ul className="legend">
              {Object.entries(layers).map(([name, c]) => <li key={name} style={{ "--k": c }}>{name}</li>)}
            </ul>
            <div className="row">
              <Link className="btn fill" to="/contact">Hire me</Link>
              <Link className="btn" to="/projects">View projects</Link>
              <a className="btn" href={data.resume}>Download résumé</a>
            </div>
            <p>{data.overlap}</p>
            <Clocks />
          </div>
          <HeroArt />
        </div>
      </header>

        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].flatMap(n => Object.values(data.skills).flat().map(x => <span key={n + x} style={{ color: layerOf(x) }}>{x}</span>))}
          </div>
        </div>

    </>
  );
}
