"use client";

// After 21st.dev "Number Ticker" by danielpetho, id 20459
import { useEffect, useRef } from "react";

/** The final number is in the static HTML; the count-up only decorates it. */
export function NumberTicker({ value, locale }: { value: number; locale: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const format = (n: number) => n.toLocaleString(locale);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const began = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, now - began) / 1200);
        el.textContent = format(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(value);
    };
  }, [value, locale]);

  return <span ref={ref}>{value.toLocaleString(locale)}</span>;
}
