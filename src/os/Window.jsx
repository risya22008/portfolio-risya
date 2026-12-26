import { useEffect, useRef, useState } from "react";

/* A draggable window. It grows out of whatever was clicked and shrinks back when closed. */
export default function Window({ win, app, top, area, update, close, children }) {
  const el = useRef(), drag = useRef(), body = useRef(), [more, setMore] = useState(false);
  // Show "Scroll for more" while part of the content is still below the window.
  const check = () => { const b = body.current; setMore(b.scrollHeight - b.clientHeight - b.scrollTop > 24); };
  useEffect(() => {
    const b = body.current, size = new ResizeObserver(check), watch = () => { size.disconnect(); [b, ...b.children].forEach(x => size.observe(x)); check(); };
    const dom = new MutationObserver(watch); dom.observe(b, { childList: true }); watch();
    return () => { size.disconnect(); dom.disconnect(); };
  }, []);
  const down = e => {
    if (e.target.closest("button") || win.max || innerWidth <= 820) return;
    drag.current = { x: e.clientX - win.x, y: e.clientY - win.y, k: area.current.getBoundingClientRect().width / area.current.offsetWidth };
    e.currentTarget.setPointerCapture(e.pointerId); el.current.classList.add("dragging");
  };
  const move = e => {
    const d = drag.current; if (!d) return;
    const a = area.current;
    update({ x: Math.max(120 - win.w, Math.min(a.offsetWidth - 120, e.clientX - d.x)), y: Math.max(0, Math.min(a.offsetHeight - 48, e.clientY - d.y)) });
  };
  const up = () => { drag.current = null; el.current.classList.remove("dragging"); };
  return <section ref={el} className={"win" + (win.max ? " max" : "") + (win.closing ? " closing" : "") + (top ? " top" : "")} role="dialog" aria-label={app.name}
    style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z, transformOrigin: win.from }} onPointerDownCapture={() => !top && update({}, true)}>
    <header onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={() => update({ max: !win.max })}>
      <span className="lights"><button className="x" onClick={close} aria-label={"Close " + app.name}>×</button><button className="m" onClick={() => update({ max: !win.max })} aria-label={(win.max ? "Restore " : "Maximize ") + app.name}>{win.max ? "−" : "+"}</button></span>
      <h1>{app.name}</h1>
    </header>
    <div className="body" ref={body} onScroll={check}>{children}</div>
    {more && <button className="more" onClick={() => body.current.scrollBy({ top: body.current.clientHeight * .7, behavior: "smooth" })}>Scroll for more <i>↓</i></button>}
  </section>;
}
