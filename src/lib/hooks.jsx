import { useEffect, useRef, useState } from "react";

/* All hooks here are SSR-safe: nothing touches window/document during render. */

let io;
function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
  }
  return io;
}

const inViewNow = (el) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * 0.95 && r.bottom > 0;
};

/**
 * Adds `is-visible` to the element the first time it scrolls into view.
 * Mutates the DOM directly (no state) so server and client markup always match.
 * CSS only hides `.reveal` elements when scripting is enabled, so no-JS users
 * and crawlers see everything.
 */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return undefined;
    }
    if (inViewNow(el)) {
      const raf = requestAnimationFrame(() => el.classList.add("is-visible"));
      return () => cancelAnimationFrame(raf);
    }
    observer().observe(el);
    return () => io && io.unobserve(el);
  }, []);
  return ref;
}

/** True once the element has been seen (for charts that need JS-driven state). */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { threshold: options.threshold ?? 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [seen, options.threshold]);
  return [ref, seen];
}

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Number that counts up once. The server (and first client render) shows the
 * final value, so there is no flash for above-the-fold numbers; numbers that
 * start off-screen reset to 0 and animate when they scroll into view.
 */
export function CountUp({ value, decimals = 0, prefix = "", suffix = "", duration = 1100 }) {
  const fmt = (n) =>
    `${prefix}${Number(n).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;
  const [shown, setShown] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) return undefined;
    if (inViewNow(el)) return undefined; // already visible: keep the final value
    setShown(0);
    let raf;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          setShown(value * (1 - Math.pow(1 - t, 3)));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="mono-num">
      {fmt(shown)}
    </span>
  );
}

/** Tracks which of `count` stacked sections is nearest the viewport centre. */
export function useActiveSection(count) {
  const refs = useRef([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number(e.target.dataset.idx));
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    refs.current.slice(0, count).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [count]);
  return [refs, active];
}
