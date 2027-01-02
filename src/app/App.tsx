import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { Bot,
  ArrowUpRight, BrainCircuit, Cloud, Database, Download, FlaskConical, Github, GraduationCap, Linkedin, Mail, Menu,
  MonitorSmartphone, Pause, Phone, Play, Plug, Server, X,
} from "lucide-react";
import resumeUrl from "../CV/Bhargav_D_Kacha_Senior_Full_Stack_Developer_Resume.pdf?url";
import photo from "../assets/bhargav.webp";
import { Highlights } from "./Highlights";
import { Thumb } from "./Thumbs";
import {
  clientProjects, education, featuredProjects, jobs, moreProjects, person, skills, summary,
  type Point, type Project,
} from "./resume";

const RESUME_NAME = "Bhargav_D_Kacha_Senior_Full_Stack_Developer_Resume.pdf";
const FILTERS = ["PHP", "Laravel", "MySQL", "Vue.js", "Next.js", "React.js", "PostgreSQL", "Python", "NestJS", "Node.js", "Redis", "AWS"];
const LINKS = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Experience", "#experience"], ["Contact", "#contact"]];
const SKILL_ICONS = [Server, MonitorSmartphone, BrainCircuit, Bot, Database, Cloud, Plug, FlaskConical];

const uses = (project: Project, tech: string) => project.tech.some((t) => t.startsWith(tech));

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|==.+?==)/).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("==")) return <mark key={i}>{part.slice(2, -2)}</mark>;
        return part;
      })}
    </>
  );
}

// Tracks the section in view for the menu, and holds each highlight sweep
// until it scrolls into view. Without JavaScript everything shows as finished.
function useScrollEffects() {
  const [current, setCurrent] = useState("");
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute("data-wait");
        reveal.unobserve(target);
      }
    }, { rootMargin: "0px 0px -18% 0px" });
    document.querySelectorAll("mark, .job, .highlights li, .project, .skill, .section h2, .closing > section").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.82) return;
      el.setAttribute("data-wait", "");
      reveal.observe(el);
    });
    const spy = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) setCurrent(`#${target.id}`);
        else setCurrent((c) => (c === `#${target.id}` ? "" : c));
      }
    }, { rootMargin: "-30% 0px -65% 0px" });
    document.querySelectorAll("main section[id]").forEach((el) => spy.observe(el));
    // The footer is too short to reach the band above, so it counts once mostly visible.
    const end = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { threshold: 0.6 });
    end.observe(document.getElementById("contact")!);
    return () => { reveal.disconnect(); spy.disconnect(); end.disconnect(); };
  }, []);
  return atEnd ? "#contact" : current;
}

function Points({ items }: { items: Point[] }) {
  return (
    <ul className="points">
      {items.map((p) => <li key={p.label}><strong className="label">{p.label}:</strong> <Rich text={p.text} /></li>)}
    </ul>
  );
}

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Leans a card toward the mouse and moves its light. CSS does the drawing.
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const card = e.currentTarget;
  card.dataset.mouse = "";
  const box = card.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  card.style.setProperty("--x", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--y", `${(y * 100).toFixed(1)}%`);
  card.style.setProperty("--lean-x", `${((0.5 - y) * 5).toFixed(2)}deg`);
  card.style.setProperty("--lean-y", `${((x - 0.5) * 6).toFixed(2)}deg`);
}

const ORBIT = ["PHP", "Laravel", "MySQL", "Vue.js", "Next.js", "React.js", "PostgreSQL", "Python", "NestJS", "AWS"];

// Labels come from CSS (data-label), so the technologies are not repeated in the page text.
function Portrait() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={paused ? "portrait paused" : "portrait"}>
      <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" pathLength="1" /></svg>
      <div><img src={photo} width="760" height="906" alt="Portrait of Bhargav D Kacha" fetchPriority="high" /></div>
      <span className="orbit" aria-hidden="true">
        {ORBIT.map((label, i) => (
          <span key={label} style={{ "--a": `${(i * 360) / ORBIT.length}deg` } as CSSProperties}><i data-label={label} /></span>
        ))}
      </span>
      <button type="button" className="motion" onClick={() => setPaused(!paused)} aria-label={paused ? "Play orbit animation" : "Pause orbit animation"}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}

function ProjectCard({ project, filter }: { project: Project; filter: string | null }) {
  const [run, setRun] = useState(0); // a new key replays the drawing
  const dimmed = filter !== null && !uses(project, filter);
  return (
    <article className={dimmed ? "project dimmed" : "project"} style={{ viewTransitionName: `card-${project.name.replace(/\W/g, "")}` } as CSSProperties}
      onPointerEnter={() => setRun((n) => n + 1)} onPointerMove={tilt}>
      <div className="shelf"><Thumb key={run} name={project.name} /></div>
      <div className="project-body">
        <h3>{project.name}: {project.kind}</h3>
        <p className="tech">
          {project.tech.map((t, i) => (
            <span key={t}><span className={filter && t.startsWith(filter) ? "hit" : undefined}>{t}</span>{i < project.tech.length - 1 && ", "}</span>
          ))}
        </p>
        <Points items={project.points} />
        {(project.url || project.repo) && <p className="project-links">
          {project.url && <a className="button primary" href={project.url} target="_blank" rel="noreferrer">{project.linkText}<ArrowUpRight size={17} aria-hidden="true" /></a>}
          {project.repo && <> <a className="button" href={project.repo} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" />Source code on GitHub</a></>}
          {project.note && <span> ({project.note})</span>}
        </p>}
      </div>
    </article>
  );
}

// Counts up when first seen. The finished number is what is prerendered.
function Years() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [value, setValue] = useState(7);
  useEffect(() => {
    if (reducedMotion()) return;
    let timer = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      let n = 0;
      setValue(0);
      timer = window.setInterval(() => {
        n += 1;
        setValue(n);
        if (n === 7) clearInterval(timer);
      }, 150);
    }, { threshold: 0.6 });
    seen.observe(ref.current!);
    return () => { seen.disconnect(); clearInterval(timer); };
  }, []);
  return <p className="years" ref={ref} aria-hidden="true">{value}+</p>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);
  const current = useScrollEffects();
  const all = [...clientProjects, ...featuredProjects, ...moreProjects];
  // Projects that use the chosen technology move to the front.
  const ordered = (list: Project[]) => (filter ? [...list].sort((a, b) => Number(uses(b, filter)) - Number(uses(a, filter))) : list);
  const choose = (next: string | null) => {
    if (!document.startViewTransition || reducedMotion()) setFilter(next);
    // A quick second click skips the running transition, which rejects `ready`; the filter still applies.
    else document.startViewTransition(() => flushSync(() => setFilter(next))).ready.catch(() => {});
  };
  const matches = filter ? all.filter((p) => uses(p, filter)).length : all.length;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <div className="bar">
        <div className="wrap bar-inner">
          <a className="brand" href="#main">{person.name}</a>
          <nav id="site-nav" className={menuOpen ? "open" : undefined} aria-label="Main">
            {LINKS.map(([label, href]) => <a key={href} href={href} aria-current={current === href ? "true" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <button type="button" className="menu" aria-controls="site-nav" aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <main id="main">
        <section className="hero band" aria-labelledby="name">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="role">{person.title}</p>
              <h1 id="name">{person.name}</h1>
              <p className="stack">{person.stack}</p>
              <address>
                <span>{person.location}</span>
                <a href={person.phoneHref}>{person.phone}</a>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </address>
              <p className="available">{person.availability}</p>
              <div className="actions">
                <a className="button primary" href={resumeUrl} download={RESUME_NAME}><Download size={18} aria-hidden="true" />Download resume (PDF)</a>
                <a className="button" href="#projects">View projects</a>
              </div>
            </div>
            <Portrait />
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap">
            <h2>Professional Summary</h2>
            <div className="about"><Years /><p><Rich text={summary} /></p></div>
          </div>
        </section>

        <section className="section band" aria-label="Highlights">
          <div className="wrap"><Highlights /></div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <h2>Key Client Projects</h2>
            <div className="filters" role="group" aria-label="Highlight projects by technology">
              <button type="button" aria-pressed={filter === null} onClick={() => choose(null)}>All</button>
              {FILTERS.map((t) => (
                <button type="button" key={t} aria-pressed={filter === t} onClick={() => choose(filter === t ? null : t)}>{t}</button>
              ))}
            </div>
            <p className="sr-only" role="status">{filter ? `${matches} of ${all.length} projects use ${filter}` : ""}</p>
            <div className="projects">{ordered(clientProjects).map((p) => <ProjectCard key={p.name} project={p} filter={filter} />)}</div>
            <h2 className="more">AI-Integrated Projects</h2>
            <div className="projects">{ordered(featuredProjects).map((p) => <ProjectCard key={p.name} project={p} filter={filter} />)}</div>
            <h2 className="more">More Projects</h2>
            <div className="projects">{ordered(moreProjects).map((p) => <ProjectCard key={p.name} project={p} filter={filter} />)}</div>
          </div>
        </section>

        <section id="skills" className="section band">
          <div className="wrap">
            <h2>Technical Skills</h2>
            <dl className="skills">
              {skills.map(([group, items, strong], i) => {
                const Icon = SKILL_ICONS[i];
                return (
                  <div className="skill" key={group}>
                    <dt><Icon size={26} strokeWidth={1.6} aria-hidden="true" />{group}</dt>{" "}
                    <dd><strong>{items.slice(0, strong).join(", ")}</strong>{items.length > strong && `, ${items.slice(strong).join(", ")}`}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="wrap">
            <h2>Professional Experience</h2>
            {jobs.map((j) => (
              <article className="job" key={j.start}>
                <header>
                  <h3>{j.title}</h3>
                  <p>{j.company}, {j.place}</p>
                  <p className="dates">{j.dates}</p>
                </header>
                <Points items={j.points} />
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="section band">
        <div className="wrap closing">
          <section aria-labelledby="education">
            <h2 id="education">Education</h2>
            <div className="school">
              <GraduationCap size={32} strokeWidth={1.6} aria-hidden="true" />
              <div><h3>{education.degree}</h3><p>{education.school}</p><p>{education.score}</p></div>
            </div>
          </section>
          <section aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <ul className="contact">
              <li><a href={`mailto:${person.email}`}><Mail size={20} aria-hidden="true" />{person.email}</a></li>
              <li><a href={person.phoneHref}><Phone size={20} aria-hidden="true" />{person.phone}</a></li>
              <li><a href={person.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} aria-hidden="true" />linkedin.com/in/bhargav-d-kacha</a></li>
              <li><a href={person.github} target="_blank" rel="noreferrer"><Github size={20} aria-hidden="true" />github.com/bhargav-d-kacha</a></li>
            </ul>
          </section>
        </div>
      </footer>
    </>
  );
}
