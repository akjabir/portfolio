import { data } from "../data";
import Todo from "../Todo";

export default function Blog() {
  return (
    <main className="wrap">
      <section>
        <h2>Two stories from my life as a developer</h2>
        {data.blog.map(b => (
          <article key={b.title} className="post">
            <h3>{b.title}</h3>
            {b.image && <img src={b.image} alt="" />}
            {b.body ? <p className="long">{b.body}</p> : <Todo>the story, 400–600 words, with one photo</Todo>}
            {b.lesson && <p><strong>Lesson:</strong> {b.lesson}</p>}
          </article>
        ))}
      </section>
    </main>
  );
}
