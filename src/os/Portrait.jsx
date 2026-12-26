import { useEffect, useRef, useState } from "react";
import photo from "../risya.png";

/* The photo, redrawn from its own pixels sorted by K-Means.
   The slider changes K; the button moves the same pixels onto a brightness / warmth plot. */
const W = 327, H = 349, STEP = 2;
const lum = c => .3 * c[0] + .59 * c[1] + .11 * c[2];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Portrait({ label }) {
  const canvas = useRef(), pts = useRef(), view = useRef({ lab: null, color: [], mix: 0 });
  const [ready, setReady] = useState(false), [k, setK] = useState(10), [plot, setPlot] = useState(false), [run, setRun] = useState(0), [note, setNote] = useState("");

  const draw = () => {
    const { lab, color, mix } = view.current, ctx = canvas.current?.getContext("2d");
    if (!ctx || !lab) return;
    ctx.clearRect(0, 0, W, H);
    pts.current.forEach((p, i) => {
      let t = Math.max(0, Math.min(1, mix * 1.35 - p.wait)); t = t * t * (3 - 2 * t);
      ctx.fillStyle = color[lab[i]];
      ctx.fillRect(p.x + (p.sx - p.x) * t, p.y + (p.sy - p.y) * t, STEP, STEP);
    });
  };

  useEffect(() => {
    const img = new Image(); let dead = false;
    img.onload = () => {
      if (dead) return;
      const o = document.createElement("canvas"); o.width = W; o.height = H;
      const c = o.getContext("2d", { willReadFrequently: true }); c.drawImage(img, 0, 0, W, H);
      const d = c.getImageData(0, 0, W, H).data, list = [];
      for (let y = 0; y < H; y += STEP) for (let x = 0; x < W; x += STEP) {
        const i = (y * W + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
        if (d[i + 3] <= 140) continue;
        const warm = Math.max(0, Math.min(1, (r - b + 25) / 130));
        list.push({ x, y, r, g, b, wait: Math.random() * .35, sx: 16 + warm * (W - 36) + (Math.random() - .5) * 5, sy: H - 20 - lum([r, g, b]) / 255 * (H - 40) + (Math.random() - .5) * 5 });
      }
      pts.current = list; setReady(true);
    };
    img.src = photo;
    return () => { dead = true; };
  }, []);

  // K-Means, one visible step at a time.
  useEffect(() => {
    if (!ready) return;
    const P = pts.current, lab = new Uint8Array(P.length).fill(255);
    const C = Array.from({ length: k }, (_, j) => { const p = P[Math.floor((j + .5) * P.length / k + run * 97) % P.length]; return [p.r, p.g, p.b]; });
    let step = 0, timer;
    const iterate = () => {
      let moved = 0; const S = C.map(() => [0, 0, 0, 0]);
      P.forEach((p, i) => {
        let b = 0, best = Infinity;
        C.forEach((q, j) => { const e = (p.r - q[0]) ** 2 + (p.g - q[1]) ** 2 + (p.b - q[2]) ** 2; if (e < best) { best = e; b = j; } });
        if (lab[i] !== b) { lab[i] = b; moved++; }
        const s = S[b]; s[0] += p.r; s[1] += p.g; s[2] += p.b; s[3]++;
      });
      S.forEach((s, j) => { if (s[3]) C[j] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; });
      step++;
      return moved;
    };
    const tick = () => {
      let moved = iterate();
      if (calm()) while (moved && step < 60) moved = iterate();
      const color = C.map(c => `rgb(${c.map(Math.round)})`); // each cluster keeps its own average colour from the photo
      Object.assign(view.current, { lab, color }); draw();
      const done = !moved || step >= 60;
      setNote(done ? `Settled after ${step} steps` : `Step ${step}`);
      if (!done) timer = setTimeout(tick, step < 6 ? 180 : 60);
    };
    tick();
    return () => clearTimeout(timer);
  }, [ready, k, run]);

  useEffect(() => {
    const from = view.current.mix, to = plot ? 1 : 0, dur = calm() ? 1 : 1200;
    let raf, t0;
    const go = t => { t0 ??= t; const p = Math.min(1, (t - t0) / dur); view.current.mix = from + (to - from) * p; draw(); if (p < 1) raf = requestAnimationFrame(go); };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [plot]);

  return <div className="km">
    <canvas ref={canvas} width={W} height={H} role="img" aria-label={label} title="Click to run K-Means again" onClick={() => setRun(r => r + 1)} />
    {plot && <p className="axes">Across: warmth. Up: brightness.</p>}
    <label>Clusters <b>K = {k}</b><input type="range" min="2" max="10" value={k} onChange={e => setK(+e.target.value)} /></label>
    <button type="button" aria-pressed={plot} onClick={() => setPlot(v => !v)}>{plot ? "Back to portrait" : "Show the clusters"}</button>
    <small aria-live="polite">{note}</small>
  </div>;
}
