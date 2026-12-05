import { useEffect, useRef, useState } from "react";
import { NODE_LINES } from "../content";
import { prefersReducedMotion } from "../lib/motion";

/*
  Node: a tiny workflow node with eyes. It sits on the edge of the portrait,
  follows the cursor with its eyes and says something when tapped.
  Flat SVG on purpose: no fake 3D.
*/
export default function Mascot() {
  const wrap = useRef(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [line, setLine] = useState(-1);
  const hideTimer = useRef();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = wrap.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(d / 60, 1) * 2.6;
        setEye({ x: (dx / d) * k, y: (dy / d) * k });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const idle = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 6000);
    return () => {
      window.removeEventListener("pointermove", onMove);
      clearInterval(idle);
      cancelAnimationFrame(raf);
    };
  }, []);

  const poke = () => {
    setBlink(true);
    setTimeout(() => setBlink(false), 160);
    setLine((l) => (l + 1) % NODE_LINES.length);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setLine(-1), 4200);
  };

  return (
    <div className="node" ref={wrap}>
      <p className={`node-bubble ${line >= 0 ? "show" : ""}`} role="status" aria-live="polite">
        {line >= 0 ? NODE_LINES[line] : ""}
      </p>
      <button className="node-btn" type="button" onClick={poke} aria-label="Say hi to Node, the site mascot">
        <svg viewBox="0 0 64 70" width="64" height="70" aria-hidden="true">
          <line x1="32" y1="14" x2="32" y2="5" className="node-stroke" />
          <circle cx="32" cy="5" r="3.2" className="node-accent" />
          <circle cx="7" cy="34" r="3" className="node-accent" />
          <circle cx="57" cy="34" r="3" className="node-accent" />
          <rect x="9" y="14" width="46" height="40" rx="12" className="node-body" />
          <g
            className="node-eyes"
            style={{
              transform: `translate(${eye.x}px, ${eye.y}px) scaleY(${blink ? 0.12 : 1})`,
            }}
          >
            <ellipse cx="24" cy="32" rx="3.6" ry="4.4" className="node-ink" />
            <ellipse cx="40" cy="32" rx="3.6" ry="4.4" className="node-ink" />
          </g>
          <path d="M27 42 q5 4 10 0" className="node-stroke" fill="none" />
          <line x1="23" y1="54" x2="21" y2="66" className="node-stroke" />
          <line x1="41" y1="54" x2="43" y2="66" className="node-stroke" />
        </svg>
      </button>
    </div>
  );
}
