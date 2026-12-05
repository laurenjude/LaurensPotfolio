import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*
  Reveal on scroll. Any element with [data-reveal] fades and rises into place
  when it enters the viewport. Siblings stagger through the --i custom property.
  The hidden start state only applies once <html> carries the "motion" class,
  which the inline script in index.html adds before first paint (so nothing
  flashes) together with a 4 second "reveal-all" safety net.
*/
export function useRevealAll() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion")) return;
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Counts a number up once when it scrolls into view, then settles. */
export function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(to);

  useEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    setVal(0);
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          // ease out with a tiny overshoot, then settle on the real value
          const eased = 1 - Math.pow(1 - p, 3);
          const over = p < 1 ? eased * 1.04 : 1;
          setVal(Math.min(Math.round(to * over), p < 1 ? Math.ceil(to * 1.04) : to));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setVal(to);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      <span aria-hidden="true">
        {val}
        {suffix}
      </span>
    </span>
  );
}
