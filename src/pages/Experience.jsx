import { data } from "../data";
import Todo from "../Todo";

export default function Experience() {
  return (
    <main className="wrap">
        <section id="Experience">
          <h2>Experience</h2>
          {!data.experience.length && <Todo>your work history (experience in data.js)</Todo>}
          {data.experience.map(x => (
            <article key={x.title + x.time}>
              <h3>{x.title}, {x.place}</h3>
              <small>{x.time}</small>
              <p>{x.text}</p>
            </article>
          ))}
        </section>
    </main>
  );
}
