import { useEffect, useRef, useState } from "react";
import { PROJECTS, ROLES, SKILLS, CERTS, EMAIL, LINKS } from "../data.js";
import photo from "../risya.png";

export const Ext = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noopener" {...p}>{children}</a>;
const drive = id => `https://drive.google.com/file/d/${id}/view`;
const delay = i => ({ style: { "--i": i } });
const ALL_SKILLS = Object.values(SKILLS).flat();

/* Counts up once when the number appears */
function Count({ to, dec = 0 }) {
  const [n, set] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return set(to);
    let raf, t0;
    const step = t => { t0 ??= t; const p = Math.min(1, (t - t0) / 1400); set(to * (1 - (1 - p) ** 3)); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function About({ openApp }) {
  return <div className="about stagger">
    <div className="me" {...delay(0)}><div><img src={photo} alt="Risya Annisa' Chairyah" /></div></div>
    <div {...delay(1)}>
      <h2>Risya Annisa’ Chairyah</h2>
      <p className="status"><i />Data Analyst Intern at Privy</p>
      <p>Informatics Engineering graduate from Universitas Padjadjaran. I like working on the whole path: collecting and cleaning data, modelling it, and building the backend that puts the result in front of people.</p>
      <p className="row"><button className="btn" onClick={e => openApp("projects", e)}>View projects</button><button className="btn line" onClick={e => openApp("experience", e)}>Experience</button><a className="btn line" href={LINKS.cv} download>Download CV</a></p>
    </div>
    <dl className="nums" {...delay(2)}><div><dd><Count to={3.74} dec={2} /></dd><dt>GPA, Unpad, Aug 2022 to Aug 2026</dt></div><div><dd>1 of <Count to={4636} /></dd><dt>Selected for Bangkit 2024 from over 45,000 applicants</dt></div><div><dd>Gold medal</dd><dt>Mathematics, Pekan Raya Kompetisi Sains Nasional 2023</dt></div></dl>
    <div className="marquee" aria-hidden="true" {...delay(3)}><div>{[0, 1].map(k => <span key={k}>{ALL_SKILLS.map(s => <b key={s}>{s}</b>)}</span>)}</div></div>
  </div>;
}

const spot = e => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--px", e.clientX - b.left + "px"); e.currentTarget.style.setProperty("--py", e.clientY - b.top + "px"); };
const TYPES = ["All", ...new Set(PROJECTS.map(p => p.type))];
function Projects({ arg }) {
  const [type, setType] = useState("All"), [id, setId] = useState(arg?.id || null), [back, setBack] = useState(false);
  useEffect(() => { if (arg?.id) { setId(arg.id); setBack(false); } }, [arg]);
  const list = PROJECTS.filter(p => type === "All" || p.type === type), p = PROJECTS.find(x => x.id === id);
  const show = x => { setBack(false); setId(x); }, step = d => show(PROJECTS[(PROJECTS.indexOf(p) + d + PROJECTS.length) % PROJECTS.length].id);
  if (p) return <div className="detail slide" key={p.id}>
    <p className="row between"><button className="btn line" onClick={() => { setBack(true); setId(null); }}>← All projects</button><span className="row"><button className="btn line" onClick={() => step(-1)} aria-label="Previous project">‹</button><button className="btn line" onClick={() => step(1)} aria-label="Next project">›</button></span></p>
    <h2>{p.title}</h2><p className="role">{p.type}</p>
    <Cover p={p} />
    <p>{p.text}</p>
    {p.id === "dr" && <Dots />}
    {p.points.length > 0 && <ul className="ticks">{p.points.map(t => <li key={t}>{t}</li>)}</ul>}
    <p className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</p>
    <p className="row"><Ext className="btn" href={p.repo}>View code</Ext>{p.demo && <Ext className="btn line" href={p.demo}>Live demo</Ext>}</p>
  </div>;
  return <div className={back ? "slide rev" : ""}>
    <div className="seg">{TYPES.map(t => <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>)}</div>
    <ul className="grid stagger" key={type}>{list.map((x, i) => <li key={x.id} {...delay(i)}><button className="card" onClick={() => show(x.id)} onPointerMove={spot}><em>{x.type}</em><Cover p={x} /><b>{x.title}</b><span>{x.figure}</span></button></li>)}</ul>
  </div>;
}
const Cover = ({ p }) => <div className="cover">{p.img ? <img src={`./projects/${p.img}`} alt="" loading="lazy" /> : <><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{[18, 36, 58, 84, 112, 144].map((r, i) => <circle key={r} cx="160" cy="90" r={r} style={{ "--i": i }} />)}</svg><span><b>98.1%</b>retina screening accuracy</span></>}</div>;
function Dots() {
  const group = (n, bad, cls) => <svg viewBox="0 0 440 210" aria-hidden="true">{Array.from({ length: n }, (_, i) => <circle key={i} style={{ animationDelay: (i % 22 + Math.floor(i / 22)) * 22 + "ms" }} cx={(i % 22) * 20 + 10} cy={Math.floor(i / 22) * 16 + 8} r={i < bad ? 7 : 5.5} className={i < bad ? cls : ""} />)}</svg>;
  return <figure className="dots"><figcaption><b>568 test images, 11 mistakes.</b> One dot is one image.</figcaption>
    <div><div><h4>Healthy: 5 false alarms in 286</h4>{group(286, 5, "fp")}</div><div><h4>Retinopathy: 6 missed in 282</h4>{group(282, 6, "fn")}</div></div></figure>;
}

function Experience() {
  const [i, set] = useState(0), r = ROLES[i];
  return <div className="split">
    <ol className="timeline stagger">{ROLES.map((x, n) => <li key={x.id} {...delay(n)}><button aria-pressed={n === i} onClick={() => set(n)}><i>{x.logo ? <img src={`./logos/${x.logo}`} alt="" /> : "U"}</i><small>{x.big} {x.year}</small><b>{x.title}</b><span>{x.org}</span></button></li>)}</ol>
    <article className="slide" key={r.id} aria-live="polite">
      {r.logo && <img className="logo" src={`./logos/${r.logo}`} alt="" />}
      <h2>{r.title}</h2><p className="role">{r.org}</p><p>{r.period}</p>
      <ul className="ticks">{r.points.map(t => <li key={t}>{t}</li>)}</ul>
      {r.cert && <p><Ext className="btn line" href={drive(r.cert)}>View certificate</Ext></p>}
    </article>
  </div>;
}

function Terminal({ openApp }) {
  const [log, setLog] = useState([{ t: "Type a command, or click a skill below. Try: help" }]), [v, setV] = useState("");
  const end = useRef(), input = useRef();
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [log]);
  const run = raw => {
    const cmd = raw.trim(); if (!cmd) return; setV("");
    const [c, ...rest] = cmd.toLowerCase().split(" "), a = rest.join(" ");
    if (c === "clear") return setLog([]);
    let out = [];
    const skill = ALL_SKILLS.find(s => s.toLowerCase() === (c === "skill" ? a : cmd.toLowerCase()));
    if (c === "help") out = ["skills            list everything", "<skill name>      projects that use it, e.g. python", "open <name>       open a project, e.g. open tanya", "whoami, experience, contact, clear"].map(t => ({ t }));
    else if (c === "skills") out = Object.entries(SKILLS).map(([g, l]) => ({ t: g.padEnd(22) + l.join(", ") }));
    else if (c === "whoami") out = [{ t: "Risya Annisa' Chairyah, Data Analyst Intern at Privy." }];
    else if (skill) { const used = PROJECTS.filter(p => p.stack.includes(skill)); out = used.length ? [{ t: `${skill} is used in:` }, ...used.map(p => ({ t: "→ " + p.title, p: p.id }))] : [{ t: `${skill}: worked or trained with it, no project listed here.` }]; }
    else if (c === "open") { const p = PROJECTS.find(x => a && (x.title.toLowerCase().includes(a) || x.id === a)); if (p) openApp("projects", null, { id: p.id }); out = [{ t: p ? "Opening " + p.title : "No project by that name." }]; }
    else if (c === "experience" || c === "contact") { openApp(c === "contact" ? "mail" : c); out = [{ t: "Opening " + c }]; }
    else out = [{ t: `Unknown command: ${cmd}. Type help.` }];
    setLog(l => [...l, { t: "$ " + cmd, me: true }, ...out]);
  };
  return <div className="term" onClick={() => !getSelection().toString() && input.current.focus({ preventScroll: true })}>
    <div className="out" aria-live="polite">{log.map((l, i) => l.p ? <button key={i} onClick={() => openApp("projects", null, { id: l.p })}>{l.t}</button> : <pre key={i} className={l.me ? "cmd" : ""}>{l.t}</pre>)}<i ref={end} /></div>
    <form onSubmit={e => { e.preventDefault(); run(v); }}><label htmlFor="cmd">$</label><input id="cmd" ref={input} value={v} onChange={e => setV(e.target.value)} autoComplete="off" spellCheck="false" placeholder="help" /></form>
    <div className="keys">{ALL_SKILLS.map(s => <button key={s} onClick={() => run(s)}>{s}</button>)}</div>
  </div>;
}

function Certificates() {
  const topics = Object.keys(CERTS), [t, set] = useState(topics[0]);
  return <div className="split narrow">
    <ul className="folders">{topics.map(x => <li key={x}><button aria-pressed={x === t} onClick={() => set(x)}>{x}<small>{CERTS[x].length}</small></button></li>)}</ul>
    <ul className="files stagger" key={t}>{CERTS[t].map(([n, u], i) => <li key={n} {...delay(i)}><Ext href={u}>{n}<span>Open ↗</span></Ext></li>)}</ul>
  </div>;
}

function Mail() {
  const [s, setS] = useState("Opportunity for Risya"), [b, setB] = useState("Hi Risya,\n\n"), [sent, setSent] = useState(false);
  const send = e => { e.preventDefault(); setSent(true); setTimeout(() => { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`; setSent(false); }, 700); };
  return <form className={"mail" + (sent ? " fly" : "")} onSubmit={send}>
    <p className="field"><span>To</span><b>{EMAIL}</b></p>
    <label className="field"><span>Subject</span><input value={s} onChange={e => setS(e.target.value)} /></label>
    <textarea aria-label="Message" value={b} onChange={e => setB(e.target.value)} rows="7" />
    <p className="row between"><button className="btn">Send with your email app</button><span className="row"><Ext className="btn line" href={LINKS.linkedin}>LinkedIn</Ext><Ext className="btn line" href={LINKS.github}>GitHub</Ext><Ext className="btn line" href={LINKS.whatsapp}>WhatsApp</Ext></span></p>
  </form>;
}

const I = d => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
export const APPS = {
  about: { name: "About", C: About, w: 760, h: 520, c: "#3350E0", icon: I("M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm-8 9c0-4.4 3.6-7 8-7s8 2.6 8 7z") },
  projects: { name: "Projects", C: Projects, w: 880, h: 580, c: "#1E8E62", icon: I("M3 5h6l2 2h10v12H3z") },
  experience: { name: "Experience", C: Experience, w: 840, h: 540, c: "#D42E4E", icon: I("M9 3h6v3h6v14H3V6h6zm2 2v1h2V5z") },
  skills: { name: "Terminal", C: Terminal, w: 720, h: 520, c: "#14204A", icon: I("M3 5l6 5-6 5v-3l2.500-2L3 8zM11 17h9v2h-9z") },
  certs: { name: "Certificates", C: Certificates, w: 800, h: 500, c: "#B4600F", icon: I("M12 2a7 7 0 0 1 4 12.7V22l-4-2.500L8 22v-7.3A7 7 0 0 1 12 2zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z") },
  mail: { name: "Contact", C: Mail, w: 640, h: 480, c: "#7445BF", icon: I("M3 5h18v2l-9 6-9-6zm0 5l9 6 9-6v9H3z") }
};

/* The same content on one page, for quick reading */
export const Plain = ({ back }) => <main className="plain">
  <header><h1>Risya Annisa’ Chairyah</h1><p>Data Analyst Intern at Privy. Data, machine learning and backend.</p><p className="row"><a className="btn line" href={`mailto:${EMAIL}`}>{EMAIL}</a><Ext className="btn line" href={LINKS.linkedin}>LinkedIn</Ext><Ext className="btn line" href={LINKS.github}>GitHub</Ext><a className="btn line" href={LINKS.cv} download>Download CV</a><button className="btn" onClick={back}>Back to the laptop</button></p></header>
  <section><h2>Experience</h2>{ROLES.map(r => <article key={r.id}><div><h3>{r.title}</h3><p>{r.org}</p><p>{r.period}</p></div><ul className="ticks">{r.points.map(t => <li key={t}>{t}</li>)}</ul></article>)}</section>
  <section><h2>Projects</h2>{PROJECTS.map(p => <article key={p.id}><div><h3>{p.title}</h3><p>{p.stack.join(", ")}</p><p className="row"><Ext href={p.repo}>Code</Ext>{p.demo && <Ext href={p.demo}>Demo</Ext>}</p></div><div><p>{p.text}</p>{p.points.length > 0 && <ul className="ticks">{p.points.map(t => <li key={t}>{t}</li>)}</ul>}</div></article>)}</section>
  <section><h2>Skills</h2>{Object.entries(SKILLS).map(([g, l]) => <article key={g}><h3>{g}</h3><p>{l.join(", ")}</p></article>)}</section>
  <section><h2>Certificates</h2>{Object.entries(CERTS).map(([g, l]) => <article key={g}><h3>{g}</h3><ul>{l.map(([n, u]) => <li key={n}><Ext href={u}>{n}</Ext></li>)}</ul></article>)}</section>
</main>;
