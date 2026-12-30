"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { downloads, highlights } from "@/data/highlights";
import { CountUp } from "@/components/ui/CountUp";
import { Heading } from "@/components/ui/Heading";

const largest = Math.max(...downloads.map((item) => item.count));

export function Highlights() {
  return (
    <section id="highlights" className="section highlights" aria-labelledby="highlights-title">
      <div className="wrap">
        <Heading id="highlights-title" lede="Google Play downloads of apps I've helped build, with each circle's area drawn to scale.">
          Work that reached people
        </Heading>
        <ul className="circles">
          {downloads.map((item, i) => (
            <li key={item.app}>
              <motion.span
                className={`circle tone-${item.tone}`}
                aria-hidden="true"
                style={{ "--scale": Math.sqrt(item.count / largest) } as CSSProperties}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 90, damping: 13, delay: i * 0.12 }}
              />
              <strong>{item.label}</strong>
              <span>{item.app}</span>
            </li>
          ))}
        </ul>
        <ul className="facts">
          {highlights.map((item) => (
            <li key={item.title}>
              <CountUp value={item.value} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
