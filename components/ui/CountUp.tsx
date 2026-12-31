"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Counts up to values that start with a number ("9+", "100K+"). "1M+" counts through the thousands first. Other text is shown as it is. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    const element = ref.current;
    if (!inView || reduced || !match || !element) return;
    const million = match[2].startsWith("M");
    const controls = animate(0, Number(match[1]) * (million ? 1000 : 1), {
      duration: 1.3,
      ease: "easeOut",
      onUpdate: (n) => (element.textContent = `${Math.round(n)}${million ? "K+" : match[2]}`),
      onComplete: () => (element.textContent = value),
    });
    return () => {
      controls.stop();
      element.textContent = value;
    };
  }, [inView, reduced, value]);

  return <strong ref={ref}>{value}</strong>;
}
