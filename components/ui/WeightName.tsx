"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const FAR = 500;
const NEAR = 700;

/** The name, set in a variable-weight typeface. Letters turn bolder as the cursor gets close. */
export function WeightName({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced || !window.matchMedia("(hover: hover) and (min-width: 761px)").matches) return;
    const letters = [...root.querySelectorAll<HTMLElement>("[data-letter]")];
    let frame = 0;

    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const reach = root.offsetWidth * 0.45;
        const boxes = letters.map((letter) => letter.getBoundingClientRect());
        letters.forEach((letter, i) => {
          const distance = Math.abs(event.clientX - (boxes[i].left + boxes[i].width / 2));
          const pull = Math.max(0, 1 - distance / reach);
          letter.style.fontWeight = String(Math.round(FAR + (NEAR - FAR) * pull));
        });
      });
    };
    const rest = () => {
      cancelAnimationFrame(frame);
      letters.forEach((letter) => (letter.style.fontWeight = ""));
    };

    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", rest);
    };
  }, [reduced]);

  return (
    <h1 ref={ref} className="name" aria-label={name}>
      {name.split(" ").map((word, w) => (
        <span className="name-word" aria-hidden="true" key={word}>
          {[...word].map((letter, i) => (
            <span data-letter key={i} style={{ animationDelay: `calc(var(--intro) + ${(w * 6 + i) * 35}ms)` }}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
