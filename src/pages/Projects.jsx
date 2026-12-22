import Todo from "../Todo";
import { data, layers, projectLayer } from "../data";

// Card spotlight follows the pointer
const glow = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

function CaseStudy({ c }) {
  if (!c) return null;
  const rows = [["My contribution", c.role], ["Error I faced", c.error], ["How I solved it", c.fix]];
  return (
    <>
      {rows.map(([t, v]) => v ? <p key={t}><strong>{t}:</strong> {v}</p> : <Todo key={t}>{t.toLowerCase()}</Todo>)}
      {c.live ? <p><a href={c.live} target="_blank" rel="noreferrer">Open live demo</a></p> : <Todo>live demo link and screenshot</Todo>}
    </>
  );
}

export default function Projects() {
  return (
    <main className="wrap">
        <section id="Projects">
          <h2>Projects</h2>
          <div className="grid">
            {data.projects.map(p => (
              <article key={p.repo} onPointerMove={glow} style={{ "--k": layers[projectLayer[p.repo]] }}>
                <h3>{p.name}</h3>
                {data.cases[p.repo]?.image && <img src={data.cases[p.repo].image} alt={p.name + " screenshot"} />}
                <p>{p.text}</p>
                <CaseStudy c={data.cases[p.repo]} />
                <small>{p.tags}</small>
                <a href={`${data.github}/${p.repo}`} target="_blank" rel="noreferrer">View code</a>
              </article>
            ))}
          </div>
        </section>
    </main>
  );
}
