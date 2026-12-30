"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <Heading id="experience-title" lede="Six companies since 2017, from building screens to owning architecture.">
          Experience
        </Heading>
        <ol className="timeline" ref={ref}>
          <motion.span className="timeline-line" style={{ scaleY }} aria-hidden="true" />
          {experience.map((role) => (
            <li key={role.company}>
              <motion.span
                className={role.current ? "node current" : "node"}
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -38% 0px" }}
                transition={{ type: "spring", stiffness: 260, damping: 15 }}
              />
              <div className="role-head">
                <p>{role.period}</p>
                <h3>{role.company}</h3>
                <p>{role.title}, {role.place}</p>
              </div>
              <Reveal className="role-body">
                <p className="role-lead">{role.lead}</p>
                <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <dl>
                  <div><dt>Apps</dt><dd>{role.apps.join(", ")}</dd></div>
                  <div><dt>Built with</dt><dd>{role.tech.join(", ")}</dd></div>
                </dl>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
