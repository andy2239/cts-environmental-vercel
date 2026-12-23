"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/* Counts up to `end` once scrolled into view (eased, respects reduced-motion).
   The server-rendered HTML shows the real number, so search engines, link
   previews and visitors without JavaScript never see "0". The count-up only
   starts from 0 after the page has loaded in a browser. */
export default function CountUp({
  end,
  suffix = "",
  duration = 1.6,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(end);
  const [armed, setArmed] = useState(false);

  // After hydration, reset to 0 (unless reduced motion) so the count-up can play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVal(0);
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!inView || !armed) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(end * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, armed, end, duration]);

  return (
    <span ref={ref}>
      {Math.round(val).toLocaleString()}
      {suffix}
    </span>
  );
}
