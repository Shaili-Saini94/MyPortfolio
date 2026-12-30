"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { layers } from "@/data/profile";
import { Plate } from "@/components/art/Plate";

const GAP = 84;
const VIEW = { width: 560, height: 580 };

/** Hero illustration: an app pulled apart into its layers. Choosing a layer explains it. */
export function StackDiagram() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const drawOrder = layers.map((layer, i) => ({ layer, i })).reverse();

  return (
    <div className="stack">
      <div className="stack-stage">
        <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} aria-hidden="true">
          <ellipse cx="200" cy="462" rx="190" ry="98" fill="#0b7a56" opacity=".1" />
          {drawOrder.map(({ layer, i }) => (
            <motion.g
              key={layer.id}
              initial={reduced ? false : { x: 226, y: 190 + i * 14 }}
              animate={{ x: active === i ? 198 : 226, y: 20 + i * GAP }}
              transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0 }}
              onClick={() => setActive(i)}
              onPointerEnter={() => setActive(i)}
              style={{ cursor: "pointer" }}
            >
              <g className="bob" style={{ animationDelay: `${i * -0.9}s` }}>
                <Plate id={layer.id} tone={layer.tone} />
              </g>
            </motion.g>
          ))}
        </svg>
        <div className="stack-labels" role="group" aria-label="Layers of an app">
          {layers.map((layer, i) => (
            <button
              key={layer.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onPointerEnter={() => setActive(i)}
              style={{ top: `${((95 + i * GAP) / VIEW.height) * 100}%` }}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </div>
      <p className="stack-detail" aria-live="polite">{layers[active].detail}</p>
    </div>
  );
}
