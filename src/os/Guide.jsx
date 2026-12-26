import { useEffect, useRef } from "react";

/* Short instructions, shown when the monitor turns on. "?" in the menu bar opens it again. */
const TIPS = [
  ["Open an app", "Click an icon in the bar at the bottom of the screen."],
  ["Move and close windows", "Drag the title bar. Red closes, green fills the screen."],
  ["Explore my journey", "In Experience, click a bar or press Play my journey."],
  ["Play with the portrait", "In About, move the Clusters slider to run K-Means."],
  ["Find anything", "Press Ctrl + K. Dark mode and Plain view are in the top bar."]
];

export default function Guide({ close }) {
  const ok = useRef();
  useEffect(() => {
    ok.current.focus({ preventScroll: true });
    const key = e => { if (e.key === "Escape") { e.stopImmediatePropagation(); close(); } };
    addEventListener("keydown", key, true);
    return () => removeEventListener("keydown", key, true);
  }, [close]);
  return <div className="guide" onClick={e => e.target === e.currentTarget && close()}>
    <div role="dialog" aria-modal="true" aria-labelledby="guide-title">
      <h2 id="guide-title">Welcome! Here’s how to use this PC</h2>
      <ol>{TIPS.map(([t, d], i) => <li key={t} style={{ "--i": i }}><i>{i + 1}</i><b>{t}</b><span>{d}</span></li>)}</ol>
      <button ref={ok} className="btn" onClick={close}>Start exploring</button>
    </div>
  </div>;
}
