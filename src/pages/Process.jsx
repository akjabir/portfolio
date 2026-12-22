import { data } from "../data";

export default function Process() {
  return (
    <main className="wrap">
        <section id="Process">
          <h2>How I work</h2>
          <ol>
            {data.process.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </section>
    </main>
  );
}
