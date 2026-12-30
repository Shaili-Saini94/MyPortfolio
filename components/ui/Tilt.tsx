"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

/** Leans a card towards the cursor and moves a soft light across it. Mouse only; still on touch screens. */
export function Tilt({ children, className = "", strength = 7 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 20 };
  const rotateY = useSpring(useTransform(x, [0, 1], [-strength, strength]), spring);
  const rotateX = useSpring(useTransform(y, [0, 1], [strength, -strength]), spring);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width;
    const py = (event.clientY - box.top) / box.height;
    x.set(px);
    y.set(py);
    event.currentTarget.style.setProperty("--light-x", `${px * 100}%`);
    event.currentTarget.style.setProperty("--light-y", `${py * 100}%`);
  }

  return (
    <motion.div
      className={`tilt ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}
