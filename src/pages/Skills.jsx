import { useState } from "react";
import { data, layers } from "../data";

export default function Skills() {
  const [layer, setLayer] = useState("Frontend");
  return (
    <main className="wrap">
        <section id="Skills">
          <h2>My stack, layer by layer</h2>
          <div className="stack">
            {Object.entries(data.skills).map(([k, list]) => (
              <div key={k} style={{ "--k": layers[k] }}>
                <button aria-expanded={layer === k} onClick={() => setLayer(k)}>{k}</button>
                {layer === k && <ul className="tags">{list.map(s => <li key={s}>{s}</li>)}</ul>}
              </div>
            ))}
          </div>
        </section>
    </main>
  );
}
