"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { layers } from "@/data/profile";
import { Thing } from "@/components/art/Thing";

/** The coder girl at her desk. Pick one of the objects in front of her and she explains that layer of an app. */
export function Coder() {
  const [active, setActive] = useState(0);
  const layer = layers[active];

  return (
    <div className="coder">
      <div className="coder-says" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={layer.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            <strong>{layer.label}</strong>{layer.detail}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="coder-girl" aria-hidden="true">
        {["coder-arm", "coder", "coder-blink"].map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={name} className={name} src={`me/${name}.webp`} alt="" width={810} height={810} loading="lazy" />
        ))}
      </div>
      <div className="coder-desk" role="group" aria-label="Layers of an app">
        {layers.map((item, i) => (
          <button key={item.id} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
            <Thing name={item.art} />{item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
