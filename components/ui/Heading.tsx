"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, type CSSProperties } from "react";

type Props = {
  id: string;
  children: string;
  lede?: string;
  /** A file in public/things. It lands after the title and turns as the page scrolls. */
  art?: string;
  /** Colour of the line drawn under the last word. */
  line?: string;
};

/**
 * Section title: the letters hop in one by one, a line is drawn under the last word and a 3D object lands beside it.
 * It plays again each time the title comes back into view.
 */
export function Heading({ id, children, lede, art, line = "#ffc93a" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { margin: "0px 0px -8% 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const words = children.split(" ");
  let at = 0;

  return (
    <div ref={ref} className="heading" data-shown={shown || undefined} style={{ "--line": line } as CSSProperties}>
      <h2 id={id}>
        <span className="sr-only">{children}</span>
        <span aria-hidden="true">
          {words.map((word, w) => {
            const last = w === words.length - 1;
            return (
              <span key={w} className="heading-word">
                {[...word].map((letter) => <i key={at} style={{ "--i": at++ } as CSSProperties}>{letter}</i>)}
                {last && (
                  <svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M4 13C30 3 44 3 62 10S96 18 118 9 160 4 196 11" /></svg>
                )}
                {last && art && (
                  <motion.span className="heading-art" style={{ rotate }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`things/${art}.webp`} alt="" width={420} height={420} />
                  </motion.span>
                )}
              </span>
            );
          })}
        </span>
      </h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}
