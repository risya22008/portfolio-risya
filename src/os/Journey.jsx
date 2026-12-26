import { useEffect, useRef, useState } from "react";
import { ROLES } from "../data.js";

/* Experience as a Gantt chart. Months are counted from January 2022. */
const m = (month, year) => (year - 2022) * 12 + month - 1;
const now = new Date(), TODAY = m(now.getMonth() + 1, now.getFullYear()) + 1;
// [first month, month after the last one, kind]
const SPAN = {
  unpad: [m(8, 2022), m(9, 2026), "study"], himatif: [m(1, 2023), m(13, 2023), "org"], if23: [m(8, 2023), m(11, 2023), "org"],
  fun: [m(10, 2023), m(12, 2023), "org"], if24: [m(7, 2024), m(11, 2024), "org"], bangkit: [m(9, 2024), m(13, 2024), "study"],
  telkom: [m(8, 2025), m(12, 2025), "work"], ojk: [m(3, 2026), m(4, 2026), "work"], privy: [m(11, 2026), TODAY, "work"]
};
const KINDS = { work: "Internship", study: "Education", org: "Organisation" };
const FROM = m(7, 2022), TO = Math.max(m(1, 2027), TODAY), at = v => (v - FROM) / (TO - FROM) * 100 + "%";
const YEARS = [2023, 2024, 2025, 2026, 2027].filter(y => m(1, y) <= TO);
const LIST = [...ROLES].sort((a, b) => SPAN[a.id][0] - SPAN[b.id][0]);

export default function Journey() {
  const [i, set] = useState(LIST.length - 1), [play, setPlay] = useState(false), r = LIST[i], [start, , kind] = SPAN[r.id];
  const card = useRef();
  useEffect(() => {
    if (!play) return;
    if (i === LIST.length - 1) return setPlay(false);
    const t = setTimeout(() => set(i + 1), 2600);
    return () => clearTimeout(t);
  }, [play, i]);
  const pick = n => { setPlay(false); set(n); };
  const toggle = () => { if (!play && i === LIST.length - 1) set(0); setPlay(!play); };

  return <div className="journey">
    <p className="row between"><button className="btn" onClick={toggle}>{play ? "❚❚ Pause" : "▶ Play my journey"}</button>
      <span className="legend">{Object.entries(KINDS).map(([k, l]) => <span key={k} className={k}>{l}</span>)}</span></p>
    <p className="hint">Click a bar for details.</p>
    <div className="gantt">
      <div className="axis" aria-hidden="true">{YEARS.map(y => <span key={y} style={{ left: at(m(1, y)) }}>{y}</span>)}</div>
      <div className="rows">
        {YEARS.map(y => <u key={y} style={{ left: at(m(1, y)) }} />)}
        <s style={{ left: at(start) }} aria-hidden="true" />
        {LIST.map((x, n) => { const [a, b, k] = SPAN[x.id], late = a > (FROM + TO) / 2, long = b - a > 24;
          return <button key={x.id} className={k} aria-pressed={n === i} aria-label={`${x.title}, ${x.org}, ${x.period}`} onClick={() => pick(n)} style={{ "--i": n }}>
            <i style={{ left: at(a), width: `calc(${at(b)} - ${at(a)})` }} />
            <span style={long ? { left: `calc(${at(a)} + 10px)`, opacity: 1 } : late ? { right: `calc(100% - ${at(a)} + 6px)` } : { left: `calc(${at(b)} + 6px)` }}>{x.title}</span></button>; })}
      </div>
    </div>
    <article className={"slide " + kind} key={r.id} ref={card} aria-live="polite">
      <header>{r.logo && <img src={`./logos/${r.logo}`} alt="" />}<div><h2>{r.title}</h2><p className="role">{r.org}</p><p>{r.period}</p></div><small>{i + 1} / {LIST.length}</small></header>
      <ul className="ticks">{r.points.map(t => <li key={t}>{t}</li>)}</ul>
      {r.cert && <p><a className="btn line" target="_blank" rel="noopener" href={`https://drive.google.com/file/d/${r.cert}/view`}>View certificate</a></p>}
    </article>
  </div>;
}
