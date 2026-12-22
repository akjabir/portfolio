import { data } from "../data";
import Todo from "../Todo";

export default function BugDiary() {
  return (
    <main className="wrap">
      <section>
        <h2>Bug diary</h2>
        <p>The hardest bugs I have met and how I beat them.</p>
        {!data.bugs.length && <Todo>five real bugs (bugs in data.js)</Todo>}
        {data.bugs.map(b => (
          <article key={b.title} className="post">
            <h3>{b.title}</h3>
            <p><strong>Error:</strong> {b.error}</p>
            <p><strong>Fix:</strong> {b.fix}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
