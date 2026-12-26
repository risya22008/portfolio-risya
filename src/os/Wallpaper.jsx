import { useEffect, useRef } from "react";

/* A slowly drifting data network. Signals travel along the links, and the cursor connects to nearby nodes. */
export default function Wallpaper() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current, g = canvas.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LINK = 140, mouse = { x: -999, y: -999 };
    let w = 0, h = 0, nodes = [], signals = [], raf, last = performance.now();
    const size = () => {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      const r = Math.min(2, devicePixelRatio || 1);
      canvas.width = w * r; canvas.height = h * r; g.setTransform(r, 0, 0, r, 0, 0);
      nodes = Array.from({ length: Math.min(90, Math.round(w * h / 9500)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * 16, vy: (Math.random() - .5) * 16, r: Math.random() < .12 ? 3 : 1.6 }));
      signals = [];
      draw(0);
    };
    const line = (a, b, alpha) => { g.strokeStyle = `rgba(143,170,255,${alpha})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); };
    const draw = dt => {
      g.clearRect(0, 0, w, h); g.lineWidth = 1;
      for (const n of nodes) {
        n.x += n.vx * dt; n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) { n.vx *= -1; n.x = Math.max(0, Math.min(w, n.x)); }
        if (n.y < 0 || n.y > h) { n.vy *= -1; n.y = Math.max(0, Math.min(h, n.y)); }
      }
      const links = [];
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (d < LINK) { line(nodes[i], nodes[j], (1 - d / LINK) * .32); links.push([nodes[i], nodes[j]]); }
      }
      for (const n of nodes) { const d = Math.hypot(n.x - mouse.x, n.y - mouse.y); if (d < 180) line(n, mouse, (1 - d / 180) * .7); }
      g.fillStyle = "rgba(196,212,255,.8)";
      for (const n of nodes) { g.beginPath(); g.arc(n.x, n.y, n.r, 0, 7); g.fill(); }
      if (dt && links.length && signals.length < 9 && Math.random() < dt * 5) { const [a, b] = links[Math.random() * links.length | 0]; signals.push({ a, b, t: 0 }); }
      signals = signals.filter(s => (s.t += dt * .9) < 1);
      g.save(); g.shadowColor = "#6FE3FF"; g.shadowBlur = 10; g.fillStyle = "#BFF3FF";
      for (const s of signals) { g.beginPath(); g.arc(s.a.x + (s.b.x - s.a.x) * s.t, s.a.y + (s.b.y - s.a.y) * s.t, 2.4, 0, 7); g.fill(); }
      g.restore();
    };
    const tick = t => { draw(Math.min(.05, (t - last) / 1000)); last = t; raf = requestAnimationFrame(tick); };
    const move = e => { const b = canvas.getBoundingClientRect(), k = b.width / w || 1; mouse.x = (e.clientX - b.left) / k; mouse.y = (e.clientY - b.top) / k; };
    const watch = new ResizeObserver(size); watch.observe(canvas);
    addEventListener("pointermove", move);
    if (!still) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); watch.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return <div className="wallpaper" aria-hidden="true"><i /><i /><canvas ref={ref} /></div>;
}
