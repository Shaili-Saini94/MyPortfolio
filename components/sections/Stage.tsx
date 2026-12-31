"use client";

import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { featured, others } from "@/data/projects";
import { profile } from "@/data/profile";
import { clamp, onScroll, smooth } from "@/lib/motion";
import { Petals, Picture, Sky, Steam } from "@/components/art/Desk";
import { DeskItem, type DeskNote } from "@/components/ui/DeskItem";
import { Heading } from "@/components/ui/Heading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Trail, drawTrail } from "@/components/ui/Trail";
import { useProjectDialog } from "@/components/ui/useProjectDialog";
import { WeightName } from "@/components/ui/WeightName";

/** Keep in step with the "Opening scene" media query in globals.css. */
const LIVE = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";
/**
 * Scroll distances as shares of the screen height: the zoom, a rest at the projects before the cards move, a short pause after,
 * then the handover, while "More projects" slides up over the shelf. The .stage height in globals.css adds these up.
 */
const ZOOM = 1.2;
const REST = 0.3;
const PAUSE = 0.12;
const HANDOVER = 1;

/**
 * Opening scene. Scrolling moves the camera into the laptop (a phone on small screens).
 * Its screen holds the real projects section, shrunk to fit, so it arrives at exactly full size.
 * From there, scrolling moves the project cards sideways, then "More projects" slides up over them.
 * With reduced motion or a very short window, the introduction and projects are plain sections.
 */
export function Stage() {
  const root = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGSVGElement>(null);
  const jump = useRef<(card: number) => void>(() => {});
  const [note, setNote] = useState<DeskNote | null>(null);
  const [open, dialog] = useProjectDialog(featured);

  useEffect(() => {
    const stage = root.current!;
    const part = (name: string) => stage.querySelector<HTMLElement>(name)!;
    const [view, copy, scene, screen, page, track] =
      [".stage-view", ".stage-copy", ".scene", ".screen", ".screen-page", ".shelf-track"].map(part);
    const cards = [...track.children].filter((child) => child.matches("li")) as HTMLElement[];
    const media = window.matchMedia(LIVE);

    let height = 0, zoom = 0, rest = 0, pause = 0, slide = 0, travel = 0;
    let full = 1, rise = 0, first = 0, step = 1;
    let moveTile = (_: number) => {};

    const measure = () => {
      if (!media.matches) {
        [copy, scene, screen, page, track, ...cards].forEach((el) => el.removeAttribute("style"));
        return;
      }
      height = view.offsetHeight;
      zoom = height * ZOOM;
      rest = height * REST;
      pause = height * PAUSE;
      slide = Math.max(1, stage.offsetHeight - height * (1 + HANDOVER) - zoom - rest - pause);
      full = (view.clientWidth / screen.offsetWidth) * 1.003;
      const middle = screen.offsetTop + screen.offsetHeight / 2;
      rise = height / 2 - middle;
      scene.style.transformOrigin = `50% ${middle}px`;
      travel = Math.max(0, track.scrollWidth - page.clientWidth);
      first = cards[0].offsetLeft + cards[0].offsetWidth / 2;
      step = cards[1].offsetLeft - cards[0].offsetLeft;
      const centre = cards[0].offsetTop + cards[0].offsetHeight / 2;
      const reach = cards[0].offsetHeight / 2 + 24;
      moveTile = drawTrail(trail.current!, track.scrollWidth, track.offsetHeight + 60, (x) => centre - reach * Math.cos((Math.PI * (x - first)) / step));
    };

    const update = () => {
      if (!media.matches) return;
      const scrolled = -stage.getBoundingClientRect().top;
      if (scrolled > stage.offsetHeight) return;
      const near = clamp(scrolled / zoom);
      const scale = full ** smooth(near);
      scene.style.transform = `translateY(${rise * ((scale - 1) / (full - 1))}px) scale(${scale})`;
      screen.style.borderRadius = near > 0.95 ? "0" : "";
      view.toggleAttribute("data-zooming", near > 0.12);
      copy.style.opacity = String(clamp(1 - near / 0.35));
      copy.style.transform = `translateY(${-90 * near}px)`;
      if (near > 0.04) setNote(null);
      view.toggleAttribute("data-inside", near > 0.9);
      view.toggleAttribute("data-arrived", near === 1);

      const moved = clamp((scrolled - zoom - rest) / slide);
      track.style.transform = `translateX(${-moved * travel}px)`;
      const tile = first + moved * step * (cards.length - 1);
      moveTile(tile);
      // Cards further along are still rising into place while the camera moves in.
      const settle = 1 - smooth(clamp((near - 0.35) / 0.65));
      cards.forEach((card, i) => {
        const away = clamp((first + i * step - tile) / step, -1.5, 1.5);
        const drop = Math.min(1, Math.abs(away)) * 10 - 4 + settle * Math.min(i, 3) * 46;
        card.style.transform = `translateY(${drop}px) rotate(${away * (0.9 + settle * 3)}deg)`;
      });

      // Handover: the shelf steps back as the next section covers it.
      const leaving = clamp((scrolled - zoom - rest - pause - slide) / (height * HANDOVER));
      page.style.setProperty("--leave", leaving.toFixed(3));
    };

    jump.current = (card) => {
      if (!media.matches) return;
      const top = window.scrollY + stage.getBoundingClientRect().top;
      window.scrollTo({ top: top + zoom + rest + (slide * card) / (cards.length - 1) });
    };
    return onScroll(measure, update);
  }, []);

  return (
    <div className="stage" ref={root}>
      <span id="home" className="stage-mark" />
      <span id="projects" className="stage-mark" />
      <span className="stage-mark stage-stop" data-scroll-stop />
      <div
        className="stage-view"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          // Distant layers shift slightly with the pointer, for depth.
          event.currentTarget.style.setProperty("--px", (event.clientX / window.innerWidth - 0.5).toFixed(3));
          event.currentTarget.style.setProperty("--py", (event.clientY / window.innerHeight - 0.5).toFixed(3));
        }}
      >
        <Sky />
        {profile.availability && (
          <div className="wrap availability-row">
            <a className="availability" href="#contact"><i aria-hidden="true" />{profile.availability}</a>
          </div>
        )}
        <section className="stage-copy" aria-label="Introduction">
          <WeightName name={profile.name} />
          <p className="hero-role">{profile.role}<span>{profile.focus}</span></p>
          <p className="hero-intro">{profile.intro}</p>
        </section>
        <div className="scene">
          <div className="desk" aria-hidden="true"><Picture name="desk" /></div>
          <div className="device">
            <Picture name="deck-shadow" className="deck" />
            <Picture name="deck" className="deck" />
            <div className="desk-left">
              <DeskItem name="books" label="Books" text="AuroScholar, the most-downloaded app I've worked on, passed 1M downloads." onNote={setNote} />
              <DeskItem name="mug" label="Coffee mug" text="9+ years of building Android apps." onNote={setNote}><Steam /></DeskItem>
            </div>
            <div className="desk-right">
              <DeskItem name="phone" label="Phone" text="Jetpack Compose on Android. The same Kotlin, shared across platforms." onNote={setNote} />
              <DeskItem name="leaves" still="pot" label="Plant" text="Growing right now: Ktor backends and AI tools." onNote={setNote} />
              <DeskItem name="tiles" label="Floating tiles" text="Clean Architecture: separate layers a team can test and own." onNote={setNote} />
            </div>
          </div>
          <Picture name="meadow-front" className="meadow-front" />
          <div className="screen">
            <section
              className="screen-page"
              aria-labelledby="projects-title"
              onFocus={(event) => {
                const card = event.target.closest<HTMLElement>("[data-card]");
                if (card && event.target.matches(":focus-visible")) jump.current(Number(card.dataset.card));
              }}
            >
              <div className="wrap">
                <Heading id="projects-title" art="browser" line="#ffc93a" lede="Education apps, a school dashboard, and the AI work I'm growing into.">
                  Featured projects
                </Heading>
              </div>
              <ul className="shelf-track">
                <Trail ref={trail} />
                {featured.map((project, i) => (
                  <li key={project.id} data-card={i}>
                    <ProjectCard project={project} onOpen={() => open(project.id)} />
                  </li>
                ))}
                <li data-card={featured.length}>
                  <a className="shelf-more" href="#more-projects">
                    <strong>{others.length} more projects</strong>
                    <span>Developer tools, travel, health, payments, mobility and enterprise apps.</span>
                    <em>See the rest<ArrowRight size={18} aria-hidden="true" /></em>
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
        <Petals />
        <p className="desk-note" role="status" data-shown={note ? true : undefined} style={note ? { left: note.x, top: note.y } : undefined}>{note?.text}</p>
        <div className="dock">
          <a className="button" href="#projects"><ArrowDown size={18} aria-hidden="true" />View my work</a>
          <a className="button quiet" href="#contact"><Mail size={18} aria-hidden="true" />Contact me</a>
        </div>
      </div>
      {dialog}
    </div>
  );
}
