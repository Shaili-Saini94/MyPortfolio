"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { about, journey, strengths } from "@/data/profile";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";
import { Tilt } from "@/components/ui/Tilt";

const ease = [0.2, 0.8, 0.2, 1] as const;
const words = about.lead.split(" ");

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <><motion.span style={{ opacity }}>{word}</motion.span>{" "}</>;
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.62"] });

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid">
          <Heading id="about-title">About me</Heading>
          <div>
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
        </div>

        <motion.ol
          className="journey"
          aria-label="How my work has grown"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ staggerChildren: 0.28 }}
        >
          {journey.map((step) => (
            <li key={step.title}>
              <motion.span
                className="journey-line"
                aria-hidden="true"
                variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                transition={{ duration: 0.6, ease }}
              />
              <motion.span
                className={`journey-dot tone-${step.tone}`}
                aria-hidden="true"
                variants={{ hidden: { scale: 0, rotate: -90 }, shown: { scale: 1, rotate: 0 } }}
                transition={{ type: "spring", stiffness: 220, damping: 15 }}
              >
                <TechIcon name={step.title} icon={step.icon} size={36} />
              </motion.span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </motion.ol>

        <div className="strengths">
          {strengths.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.09}>
              <Tilt className={`strength tone-${item.tone}`}>
                <span className="strength-icon"><Icon name={item.icon} size={26} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
