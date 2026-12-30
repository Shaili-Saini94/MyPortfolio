"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { Heading } from "@/components/ui/Heading";
import { TechIcon } from "@/components/ui/TechIcon";

const tones = ["mint", "lilac", "sky", "peach", "butter", "rose"];
const count = experience.length;
const WIDE = "(min-width: 861px) and (min-height: 620px)";

const photoFor = (app: string) => projects.find((project) => project.title.includes(app))?.art;

/**
 * Wide screens: the section stays in place while scrolling steps through the companies.
 * Each company has its own progress line, and a click jumps straight to it.
 * Small screens: the same markup becomes an accordion.
 */
export function Experience() {
  const track = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const media = window.matchMedia(WIDE);
    const update = () => setPinned(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!pinned) return;
    setActive(Math.min(count - 1, Math.floor(progress * count)));
    [...(list.current?.children ?? [])].forEach((item, i) => {
      const filled = Math.min(1, Math.max(0, progress * count - i));
      (item as HTMLElement).style.setProperty("--filled", filled.toFixed(3));
    });
  });

  function choose(index: number) {
    if (!pinned || !track.current) {
      setActive(index === active ? -1 : index);
      return;
    }
    const box = track.current.getBoundingClientRect();
    const distance = box.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + box.top + distance * ((index + 0.5) / count) });
  }

  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="career" ref={track} style={{ "--steps": count } as CSSProperties}>
        <div className="career-pin">
          <div className="wrap">
            <Heading id="experience-title" lede="Six companies since 2017, from building screens to owning architecture.">
              Experience
            </Heading>
            <ol className="career-list" ref={list}>
              {experience.map((role, i) => (
                <li key={role.company} data-active={active === i || undefined}>
                  <h3>
                    <button type="button" aria-expanded={active === i} aria-controls={`role-${i}`} onClick={() => choose(i)}>
                      <span>{role.company}</span>
                      <small>{role.title}</small>
                      <time>{role.period}</time>
                    </button>
                  </h3>
                  <div className={`career-panel tone-${tones[i % tones.length]}`} id={`role-${i}`}>
                    <div className="career-inner">
                      <p className="career-meta">{role.period}, {role.place}</p>
                      <p className="career-lead">{role.lead}</p>
                      <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                      <div className="career-apps">
                        {role.apps.map((app) => {
                          const photo = photoFor(app);
                          return (
                            <span key={app}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              {photo && <img src={`projects/${photo}.webp`} alt="" width={44} height={44} loading="lazy" />}
                              {app}
                            </span>
                          );
                        })}
                      </div>
                      <p className="tags">{role.tech.map((item) => <span key={item}><TechIcon name={item} size={16} />{item}</span>)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
