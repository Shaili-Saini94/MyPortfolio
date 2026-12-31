"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { downloads, highlights, perPhone } from "@/data/highlights";
import { FactArt } from "@/components/art/FactArt";
import { CountUp } from "@/components/ui/CountUp";
import { Heading } from "@/components/ui/Heading";

/** A fixed "random" number from -1 to 1, the same on the server and in the browser. */
const scatter = (n: number) => (((n * 7919) % 201) - 100) / 100;

/** Where a phone flies in from. */
function phoneStyle(i: number) {
  return {
    "--i": i,
    "--fx": `${Math.round(scatter(i + 3) * 260)}px`,
    "--fy": `${Math.round(-60 - Math.abs(scatter(i * 5 + 1)) * 220)}px`,
    "--fr": `${Math.round(scatter(i * 3 + 2) * 180)}deg`,
  } as CSSProperties;
}

/** Downloads as a crowd of glowing phones, drawn to scale, followed by key facts. */
export function Highlights() {
  const reach = useRef<HTMLUListElement>(null);
  const facts = useRef<HTMLUListElement>(null);
  const reached = useInView(reach, { once: true, amount: 0.25 });
  const showing = useInView(facts);
  const [lit, setLit] = useState(false);

  // When the last phone has landed, the entrance is over and the phones can rest.
  useEffect(() => {
    if (!reached) return;
    const timer = setTimeout(() => setLit(true), 2500);
    return () => clearTimeout(timer);
  }, [reached]);

  return (
    <section id="highlights" className="section highlights" aria-labelledby="highlights-title">
      <div className="wrap">
        <Heading id="highlights-title" art="medal" line="#ff8a6b" lede={`Google Play downloads of apps I've helped build. Every little phone stands for ${perPhone.toLocaleString("en-US")} downloads.`}>
          Work that reached people
        </Heading>
        <ul ref={reach} className="reach" data-live={lit ? "lit" : reached ? "flying" : undefined}>
          {downloads.map((item) => (
            <li key={item.app} style={{ "--glow": item.glow } as CSSProperties}>
              <span className="reach-app">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`projects/icons/${item.icon}.webp`} alt="" width={60} height={60} loading="lazy" />
                {item.app}
              </span>
              <CountUp value={item.label} />
              <div className="minis" aria-hidden="true">
                {Array.from({ length: item.count / perPhone }, (_, i) => <span key={i} className="mini" style={phoneStyle(i)} />)}
              </div>
            </li>
          ))}
        </ul>
        <ul
          ref={facts}
          className="facts"
          data-live={showing || undefined}
          onPointerMove={(event) => {
            // A soft light follows the pointer across the card.
            const card = (event.target as HTMLElement).closest("li");
            if (!card) return;
            const box = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${event.clientX - box.left}px`);
            card.style.setProperty("--my", `${event.clientY - box.top}px`);
          }}
        >
          {highlights.map((item) => (
            <li key={item.title}>
              <FactArt name={item.art} />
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
