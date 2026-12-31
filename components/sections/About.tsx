"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type CSSProperties } from "react";
import { about, journey, strengths } from "@/data/profile";
import { Thing } from "@/components/art/Thing";
import { Coder } from "@/components/ui/Coder";
import { Heading } from "@/components/ui/Heading";
import { TechStrip } from "@/components/ui/TechStrip";

const ease = [0.2, 0.8, 0.2, 1] as const;
const words = about.lead.split(" ");

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <><motion.span style={{ opacity }}>{word}</motion.span>{" "}</>;
}

/** The road my work has taken. It is drawn as the page scrolls. */
function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.9"] });
  const width = useTransform(scrollYProgress, [0, 1], [0, 1020]);
  return (
    <ol ref={ref} className="journey" aria-label="How my work has grown">
      <svg className="journey-road" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150C50 150 60 60 100 60S250 150 300 150 450 60 500 60 650 150 700 150 850 60 900 60 960 100 1000 100" />
        <clipPath id="journey-done"><motion.rect y="-20" height="240" width={width} /></clipPath>
        <path clipPath="url(#journey-done)" d="M0 150C50 150 60 60 100 60S250 150 300 150 450 60 500 60 650 150 700 150 850 60 900 60 960 100 1000 100" />
      </svg>
      {journey.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: i * 0.12, ease }}
        >
          <span className={`journey-stop tone-${step.tone}`}><Thing name={step.art} /></span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.62"] });

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-room">
          <div className="about-copy">
            <Heading id="about-title" art="heart" line="#ff8a6b">About me</Heading>
            <p ref={ref} className="about-lead">
              {words.map((word, i) => (
                <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 4) / words.length)]} />
              ))}
            </p>
            <motion.p
              className="about-text"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ staggerChildren: 0.22 }}
            >
              {about.body.map((part, i) =>
                part.key ? (
                  <motion.mark
                    key={i}
                    variants={{ hidden: { backgroundSize: "0% 100%" }, shown: { backgroundSize: "100% 100%" } }}
                    transition={{ duration: 0.7, ease }}
                  >
                    {part.text}
                  </motion.mark>
                ) : (
                  <span key={i}>{part.text}</span>
                ),
              )}
            </motion.p>
          </div>
          <Coder />
        </div>
        <TechStrip />

        <Journey />

        <ul className="notes">
          {strengths.map((item, i) => (
            <motion.li
              key={item.title}
              style={{ "--n": i } as CSSProperties}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.09, ease }}
            >
              <div className={`note tone-${item.tone}`}>
                <Thing name={item.art} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
