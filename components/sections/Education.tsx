"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { Thing } from "@/components/art/Thing";
import { Heading } from "@/components/ui/Heading";

/** "Hello" in each language, for the speech bubbles. */
const hello: Record<string, { text: string; lang: string }> = {
  English: { text: "Hello!", lang: "en" },
  Hindi: { text: "नमस्ते!", lang: "hi" },
};

/** Certificates pegged to a line in the garden, with the coder girl on graduation day. */
export function Education() {
  return (
    <section id="education" className="section garden" aria-labelledby="education-title">
      <div className="garden-sky" aria-hidden="true">
        {["cloud1", "cloud2", "meadow-front"].map((name) => <i key={name} style={{ backgroundImage: `url(desk/${name}.webp)` }} />)}
      </div>
      <div className="wrap">
        <Heading id="education-title" art="pencil" line="#ff8a6b">Education</Heading>
        <div className="garden-row">
          <ul className="certificates">
            <svg className="washing-line" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4Q50 44 100 4" /></svg>
            {education.map((item, i) => (
              <motion.li
                key={item.title}
                style={{ "--n": i } as CSSProperties}
                initial={{ opacity: 0, rotate: i % 2 ? 14 : -14, y: -30 }}
                whileInView={{ opacity: 1, rotate: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 60, damping: 7, delay: i * 0.15, opacity: { duration: 0.3, delay: i * 0.15 } }}
              >
                <div className="certificate">
                  <i className="peg" aria-hidden="true" />
                  <div className={`tone-${item.tone}`}>
                    <Thing name={item.art} />
                    <p className="certificate-year">{item.year}</p>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <p className="certificate-school">{item.school}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
          <div className="graduate">
            <p className="sr-only">I speak {profile.languages.join(" and ")}.</p>
            <div className="graduate-says" aria-hidden="true">
              {profile.languages.map((name) => (
                <span key={name}><b lang={hello[name]?.lang}>{hello[name]?.text ?? name}</b>{name}</span>
              ))}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="me/graduate.webp" alt="" width={870} height={1005} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
