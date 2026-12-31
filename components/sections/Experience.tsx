"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { clamp, onScroll, smooth } from "@/lib/motion";
import { Heading } from "@/components/ui/Heading";
import { AppIcon } from "@/components/art/AppIcon";
import { Trail, TrailTile, drawTrail } from "@/components/ui/Trail";

const tones = ["mint", "lilac", "sky", "peach", "butter", "rose"];
const count = experience.length;
/** Keep in step with the "Career path" media query in globals.css. */
const WIDE = "(prefers-reduced-motion: no-preference) and (min-width: 1000px) and (min-height: 640px)";
/** Share of each role's scroll distance that it stays still, to be read. */
const REST = 0.55;

const projectFor = (app: string) => projects.find((project) => project.title.includes(app));
const startYear = (period: string) => period.match(/\d{4}/)?.[0];

/**
 * Wide screens: the section stays in place while scrolling travels sideways along a dashed path,
 * resting at each role. The bar at the bottom shows every company and jumps straight to it.
 * Small screens: the path runs down the page beside the roles.
 */
export function Experience() {
  const root = useRef<HTMLElement>(null);
  const trail = useRef<SVGSVGElement>(null);
  const jump = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = root.current!;
    const part = (name: string) => section.querySelector<HTMLElement>(name)!;
    const [view, track, line, rail] = [".path-view", ".path-track", ".path-line", ".path-rail"].map(part);
    const stops = [...track.querySelectorAll<HTMLElement>(".stop")];
    const media = window.matchMedia(WIDE);
    let step = 1, start = 0;
    let moveTile = (_: number) => {};

    const measure = () => {
      if (!media.matches) {
        [track, ...stops].forEach((el) => el.removeAttribute("style"));
        return;
      }
      step = stops[1].offsetLeft - stops[0].offsetLeft;
      const card = stops[0].querySelector<HTMLElement>(".stop-card")!;
      const photos = stops[0].querySelector<HTMLElement>(".stop-photos")!;
      // The tile rests in the gap between a role's photos and its card.
      start = stops[0].offsetLeft + (photos.offsetLeft + photos.offsetWidth + card.offsetLeft) / 2;
      const height = track.offsetHeight;
      moveTile = drawTrail(trail.current!, track.scrollWidth, height, (x) => height / 2 - height * 0.4 * Math.sin((2 * Math.PI * (x - start)) / step));
    };

    const update = () => {
      const box = section.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      if (!media.matches) {
        const list = track.getBoundingClientRect();
        line.style.setProperty("--at", clamp((window.innerHeight * 0.55 - list.top) / list.height).toFixed(4));
        return;
      }
      const walked = clamp(-box.top / (box.height - view.offsetHeight)) * count;
      const index = Math.min(count - 1, Math.floor(walked));
      const place = index === count - 1 ? index : index + smooth(clamp((walked - index - REST) / (1 - REST)));
      track.style.transform = `translateX(${-place * step}px)`;
      moveTile(start + place * step);
      rail.style.setProperty("--at", (place / (count - 1)).toFixed(4));
      stops.forEach((stop, i) => stop.style.setProperty("--seen", (1 - Math.min(1, Math.abs(i - place) * 1.6) * 0.75).toFixed(3)));
      setActive(Math.round(place));
    };

    jump.current = (index) => {
      const box = section.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + ((index + REST / 2) / count) * (box.height - view.offsetHeight) });
    };
    return onScroll(measure, update);
  }, []);

  return (
    <section id="experience" className="path" aria-labelledby="experience-title" ref={root}>
      <div className="path-view">
        <div className="wrap">
          <Heading id="experience-title" art="briefcase" line="#ffc93a" lede="Six companies since 2017, from building screens to owning architecture.">Experience</Heading>
        </div>
        <div className="path-window">
          <ol className="path-track">
            <Trail ref={trail} />
            {experience.map((role, i) => (
              <li key={role.company} className="stop">
                <span className="stop-year" aria-hidden="true">{startYear(role.period)}</span>
                <ul className="stop-photos" aria-label={`Apps at ${role.company}`}>
                  {role.apps.map((app) => {
                    const project = projectFor(app);
                    return (
                      <li key={app}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {project && <img className="stop-photo" src={`projects/${project.art}.webp`} alt="" width={320} height={200} loading="lazy" />}
                        <span><AppIcon project={project} size={26} />{app}</span>
                      </li>
                    );
                  })}
                </ul>
                <article className={`stop-card tone-${tones[i % tones.length]}`}>
                  <div className="stop-top">
                    <h3>{role.company}</h3>
                    <p>{role.period}, {role.place}</p>
                  </div>
                  <p className="stop-title">{role.title}</p>
                  <p className="stop-lead">{role.lead}</p>
                  <ul className="stop-points">{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <p className="tags">{role.tech.map((item) => <span key={item}>{item}</span>)}</p>
                </article>
              </li>
            ))}
          </ol>
          <div className="path-line" aria-hidden="true"><svg viewBox="-20 -16 40 34"><TrailTile /></svg></div>
        </div>
        <nav className="path-rail" aria-label="Jump to a role">
          <i aria-hidden="true" />
          {experience.map((role, i) => (
            <button key={role.company} type="button" aria-current={active === i ? "step" : undefined} data-done={i <= active || undefined} onClick={() => jump.current(i)}>
              <b>{startYear(role.period)}</b>{role.company}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
