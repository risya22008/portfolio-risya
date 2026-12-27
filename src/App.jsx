import { useCallback, useEffect, useRef, useState } from "react";
import { APPS, Plain } from "./os/apps.jsx";
import Window from "./os/Window.jsx";
import Wallpaper from "./os/Wallpaper.jsx";
import Room from "./os/Room.jsx";
import Guide from "./os/Guide.jsx";
import { PROJECTS } from "./data.js";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ROWS = ["esc 1 2 3 4 5 6 7 8 9 0 - = delete", "tab q w e r t y u i o p [ ]", "caps a s d f g h j k l ; ' return", "shift z x c v b n m , . / shift", "fn ctrl alt cmd space cmd ← ↓ ↑ →"];
const NAMES = { escape: "esc", backspace: "delete", enter: "return", " ": "space", capslock: "caps", control: "ctrl", meta: "cmd", arrowleft: "←", arrowdown: "↓", arrowup: "↑", arrowright: "→" };

function Deck() {
  const ref = useRef();
  useEffect(() => {
    const flash = (e, on) => ref.current?.querySelectorAll(`[data-k="${CSS.escape(NAMES[e.key.toLowerCase()] || e.key.toLowerCase())}"]`).forEach(k => k.classList.toggle("on", on));
    const d = e => flash(e, true), u = e => flash(e, false);
    addEventListener("keydown", d); addEventListener("keyup", u);
    return () => { removeEventListener("keydown", d); removeEventListener("keyup", u); };
  }, []);
  return <div className="deck" aria-hidden="true" ref={ref}><div className="board">{ROWS.map(r => <div key={r}>{r.split(" ").map((k, i) => <i key={i} data-k={k} className={k.length > 1 ? "wide k-" + k : ""}>{k === "space" ? "" : k}</i>)}</div>)}</div><div className="pad" /></div>;
}

function Search({ openApp, close }) {
  const [q, setQ] = useState(""), [n, setN] = useState(0);
  const all = [...Object.entries(APPS).map(([id, a]) => ({ t: a.name, k: "App", go: () => openApp(id) })), ...PROJECTS.map(p => ({ t: p.title, k: "Project", extra: p.stack.join(" "), go: () => openApp("projects", null, { id: p.id }) }))];
  const hits = all.filter(x => (x.t + " " + (x.extra || "")).toLowerCase().includes(q.toLowerCase())).slice(0, 7);
  const pick = x => { if (x) { x.go(); close(); } };
  return <div className="search" onPointerDown={e => e.target === e.currentTarget && close()}><div role="dialog" aria-label="Search">
    <input autoFocus placeholder="Search projects, skills or apps" value={q} aria-label="Search" onChange={e => { setQ(e.target.value); setN(0); }}
      onKeyDown={e => { if (e.key === "ArrowDown") { e.preventDefault(); setN(Math.min(n + 1, hits.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setN(Math.max(n - 1, 0)); } if (e.key === "Enter") pick(hits[n]); }} />
    <ul>{hits.map((x, i) => <li key={x.t}><button className={i === n ? "sel" : ""} onPointerEnter={() => setN(i)} onClick={() => pick(x)}>{x.t}<small>{x.k}</small></button></li>)}{!hits.length && <li className="none">Nothing matches “{q}”.</li>}</ul>
  </div></div>;
}

function Clock() {
  const [t, set] = useState(new Date());
  useEffect(() => { const i = setInterval(() => set(new Date()), 15000); return () => clearInterval(i); }, []);
  return <time>{t.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time>;
}

export default function App() {
  const [phase, setPhase] = useState(calm() ? "ready" : "closed"), [wins, setWins] = useState([]), [full, setFull] = useState(false), [dark, setDark] = useState(false), [search, setSearch] = useState(false), [plain, setPlain] = useState(location.hash === "#read");
  const [guide, setGuide] = useState(true), closeGuide = useCallback(() => setGuide(false), []);
  const area = useRef(), z = useRef(1), opened = useRef(false);

  const openApp = useCallback((id, e, arg) => {
    const a = APPS[id], el = area.current, W = el.offsetWidth, H = el.offsetHeight;
    const big = W > 700, w = Math.min(big ? a.w * 1.35 : a.w, W - (big ? 230 : 24)), h = Math.min(big ? a.h * 1.35 : a.h, H - (big ? 88 : 100)), // large windows, desktop icons stay visible
       src = e?.currentTarget?.getBoundingClientRect(), box = el.getBoundingClientRect(), k = box.width / W || 1;
    setWins(list => {
      const old = list.find(x => x.id === id), top = ++z.current;
      if (old) return list.map(x => x.id === id ? { ...x, z: top, arg: arg || x.arg, closing: false } : x);
      const n = list.length, roomy = W >= w + 400; // keep the desktop widgets visible beside the first window
      const x = Math.max(12, Math.min(W - w - 12, (roomy ? 282 : (W - w) / 2) + (n % 4) * 30)), y = Math.max(8, Math.min(H - h - 88, (H - h - 80) / 2 + (n % 4) * 26));
      const from = src ? `${(src.left + src.width / 2 - box.left) / k - x}px ${(src.top + src.height / 2 - box.top) / k - y}px` : "50% 100%";
      return [...list, { id, x, y, w, h, z: top, from, arg }];
    });
  }, []);
  const update = (id, patch, focus) => setWins(l => l.map(w => w.id === id ? { ...w, ...patch, ...(focus ? { z: ++z.current } : {}) } : w));
  const close = useCallback(id => { setWins(l => l.map(w => w.id === id ? { ...w, closing: true } : w)); setTimeout(() => setWins(l => l.filter(w => !(w.id === id && w.closing))), 260); }, []);
  const top = wins.filter(w => !w.closing).sort((a, b) => b.z - a.z)[0]?.id;

  // Lid opens, the screen boots, then the camera moves in.
  useEffect(() => {
    if (plain || phase === "ready") return;
    const t = [setTimeout(() => setPhase("boot"), 250), setTimeout(() => setPhase("ready"), 2300)];
    return () => t.forEach(clearTimeout);
  }, [plain]);
  useEffect(() => { if (phase === "ready" && !plain && !opened.current) { opened.current = true; setTimeout(() => openApp("about"), 450); } }, [phase, plain]);
  useEffect(() => { if (plain) { opened.current = false; setWins([]); } }, [plain]);

  useEffect(() => {
    const key = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(s => !s); }
      else if (e.key === "Escape") { if (search) setSearch(false); else if (top) close(top); else setFull(false); }
    };
    const ripple = e => { if (calm()) return; const r = document.createElement("i"); r.className = "ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px"; document.body.append(r); setTimeout(() => r.remove(), 600); };
    addEventListener("keydown", key); addEventListener("pointerdown", ripple);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", ripple); };
  }, [search, top]);

  // The monitor leans toward the cursor while it is off the screen, so text stays sharp while reading.
  const lean = e => {
    const room = e.currentTarget, x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5, reading = e.target.closest(".screen");
    room.style.setProperty("--mx", x.toFixed(3)); room.style.setProperty("--my", y.toFixed(3));
    room.classList.toggle("lean", !reading && !calm() && e.pointerType === "mouse");
  };

  if (plain) return <Plain back={() => { history.replaceState(null, "", location.pathname); setPlain(false); }} />;
  return <div className={`room ${phase}${full ? " full" : ""}${dark ? " dark" : ""}`} onPointerMove={lean}>
    <Room />
    <div className="laptop">
      <div className="lid">
        <span className="cam" aria-hidden="true" />
        <div className="screen">
          <div className="bar">
            <b>Risya’s portfolio</b>
            <span className="grow" />
            <button onClick={() => setSearch(true)}>Search <kbd>Ctrl K</kbd></button>
            <button onClick={() => setDark(d => !d)}>{dark ? "Light" : "Dark"}</button>
            <button className="zoom" onClick={() => setFull(f => !f)}>{full ? "Zoom out" : "Zoom in"}</button>
            <button onClick={() => setPlain(true)}>Plain view</button>
            <button onClick={() => setGuide(true)} aria-label="How to use">?</button>
            <Clock />
          </div>
          <div className="desk" ref={area}>
            <Wallpaper />
            <div className="widgets">
              <button className="widget hello" onClick={e => openApp("experience", e)}><small>Currently</small><b>Data Analyst Intern</b><span><img src="./logos/privy.jpg" alt="" />PT Privy Identitas Digital, since Nov 2026</span></button>
              <button className="widget score" onClick={e => openApp("projects", e, { id: "dr" })}><small>Featured project</small><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32" /><circle cx="40" cy="40" r="32" pathLength="100" className="arc" /></svg><b>98.1%</b><span>Retina screening accuracy</span></button>
              <p className="motto">Data, models<br />and backends.</p>
            </div>
            <ul className="icons">{["projects", "experience", "certs"].map(id => <li key={id}><button onClick={e => openApp(id, e)}><span style={{ "--c": APPS[id].c }}>{APPS[id].icon}</span>{APPS[id].name}</button></li>)}</ul>
            {wins.map(w => { const a = APPS[w.id]; return <Window key={w.id} win={w} app={a} top={w.id === top} area={area} update={(p, f) => update(w.id, p, f)} close={() => close(w.id)}><a.C openApp={openApp} arg={w.arg} /></Window>; })}
            <nav className="dock" aria-label="Apps">{Object.entries(APPS).map(([id, a]) => <button key={id} onClick={e => openApp(id, e)} className={wins.some(w => w.id === id) ? "open" : ""}><span style={{ "--c": a.c }}>{a.icon}</span><em>{a.name}</em></button>)}</nav>
            {search && <Search openApp={openApp} close={() => setSearch(false)} />}
          </div>
          {guide && phase === "ready" && <Guide close={closeGuide} />}
          <div className="boot" aria-hidden="true"><b>RA</b><i /></div>
        </div>
      </div>
      <div className="stand" aria-hidden="true" />
      <Deck />
      <div className="shadow" />
    </div>
  </div>;
}
