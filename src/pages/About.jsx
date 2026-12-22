import { data } from "../data";
import { Link } from "react-router-dom";
import Todo from "../Todo";

export default function About() {
  return (
    <main className="wrap">
        <section id="About">
          <h2>About</h2>
          {data.about.map(t => <p key={t}>{t}</p>)}
          {[["Where I started", data.story.start], ["The turning point", data.story.turningPoint], ["What I build now", data.story.now]]
            .map(([t, text]) => text
              ? <div key={t}><h3>{t}</h3><p>{text}</p></div>
              : <Todo key={t}>{t.toLowerCase()} (story.* in data.js)</Todo>)}
          <p>Want to work together? <Link to="/contact">Get in touch</Link>.</p>
          <h2 className="gap">Video resume</h2>
          {data.video
            ? <iframe className="video" src={data.video} title="Video resume" allowFullScreen />
            : <Todo>a 60–90 second video: who you are, your story, one project, how to reach you</Todo>}
        </section>
    </main>
  );
}
