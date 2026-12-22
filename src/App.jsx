import { useEffect } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { data } from "./data";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Process from "./pages/Process";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BugDiary from "./pages/BugDiary";

const pages = { About, Skills, Projects, Contact, Experience, Process, Blog, "Bug diary": BugDiary };
const path = name => "/" + name.toLowerCase().replace(" ", "-");

// Unfinished pages stay out of the live navigation
const ready = {
  Experience: data.experience.length > 0,
  Blog: data.blog.some(b => b.body),
  "Bug diary": data.bugs.length > 0,
};

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="pf">
      <div className="blobs" aria-hidden="true"><i /><i /></div>
      <nav><div className="wrap">
        <NavLink to="/" end>Home</NavLink>
        {Object.keys(pages).filter(n => import.meta.env.DEV || ready[n] !== false)
          .map(n => <NavLink key={n} to={path(n)}>{n}</NavLink>)}
        <a href={data.resume}>Résumé</a>
      </div></nav>
      <Routes>
        <Route path="/" element={<Home />} />
        {Object.entries(pages).map(([n, Page]) => <Route key={n} path={path(n)} element={<Page />} />)}
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="wrap">© {new Date().getFullYear()} {data.name}</footer>
    </div>
  );
}
