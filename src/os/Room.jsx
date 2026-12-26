import { useEffect, useState } from "react";

/* The workspace around the laptop: wall, wooden desk and a few things on them. */
function Clock() {
  const [t, set] = useState(new Date());
  useEffect(() => { const i = setInterval(() => set(new Date()), 1000); return () => clearInterval(i); }, []);
  const hand = (deg, len, w, c = "#2B3044") => <line x1="50" y1="50" x2="50" y2={50 - len} stroke={c} strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />;
  return <svg className="clock" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#FBFAF7" stroke="#2B3044" strokeWidth="5" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="9" x2="50" y2="14" stroke="#8A8F9E" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />)}
    {hand(t.getHours() * 30 + t.getMinutes() / 2, 23, 5)}{hand(t.getMinutes() * 6, 34, 3.5)}{hand(t.getSeconds() * 6, 37, 1.5, "#C2415A")}<circle cx="50" cy="50" r="4" fill="#2B3044" /></svg>;
}
const Frame = ({ children }) => <svg className="frame" viewBox="0 0 100 124"><rect x="2" y="2" width="96" height="120" rx="3" fill="#FBFAF7" stroke="#6B4A35" strokeWidth="4" />{children}</svg>;
const Leaf = ({ x, y, r, s = 1, c, d }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path className="leaf" style={{ animationDelay: d + "s" }} d="M0 0C-22-18-22-54 0-74C22-54 22-18 0 0Z" fill={c} /></g>;

export default function Room() {
  return <div className="scene" aria-hidden="true">
    <div className="sunbeam" />
    <div className="table" />
    <div className="side left">
      <Frame><g fill="#3350E0"><rect x="20" y="66" width="11" height="34" /><rect x="37" y="48" width="11" height="52" opacity=".8" /><rect x="54" y="58" width="11" height="42" opacity=".6" /><rect x="71" y="30" width="11" height="70" /></g><path d="M18 54L42 34L60 44L82 18" fill="none" stroke="#C2415A" strokeWidth="3" /></Frame>
      <svg className="plant" viewBox="0 0 160 240">
        <Leaf x={80} y={170} r={-52} s={1.25} c="#3E7C5A" d={0} /><Leaf x={80} y={170} r={46} s={1.15} c="#4D9470" d={-1.4} /><Leaf x={78} y={160} r={-20} s={1.6} c="#2F6B4C" d={-2.6} /><Leaf x={82} y={160} r={18} s={1.7} c="#47896A" d={-.8} /><Leaf x={80} y={172} r={0} s={1.2} c="#5BA77F" d={-2} />
        <path d="M45 168h70l-9 70H54z" fill="#C9745A" /><rect x="40" y="160" width="80" height="14" rx="4" fill="#B5634B" /></svg>
    </div>
    <div className="side right">
      <Clock />
      <Frame><circle cx="50" cy="52" r="26" fill="none" stroke="#D9DEEE" strokeWidth="11" /><circle cx="50" cy="52" r="26" fill="none" stroke="#1F8F8A" strokeWidth="11" pathLength="100" strokeDasharray="74 100" transform="rotate(-90 50 52)" /><rect x="24" y="94" width="52" height="6" rx="3" fill="#2B3044" /><rect x="32" y="106" width="36" height="5" rx="2.5" fill="#B7BCCB" /></Frame>
      <div className="things">
        <svg className="mug" viewBox="0 0 80 110"><g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">{[22, 36, 50].map((x, i) => <path key={x} className="steam" style={{ animationDelay: -i * .9 + "s" }} d={`M${x} 46c-8-10 8-16 0-28`} />)}</g><path d="M12 54h50v40a12 12 0 0 1-12 12H24a12 12 0 0 1-12-12z" fill="#2F4FA8" /><path d="M62 64h4a11 11 0 0 1 0 24h-4" fill="none" stroke="#2F4FA8" strokeWidth="7" /></svg>
      </div>
    </div>
  </div>;
}
