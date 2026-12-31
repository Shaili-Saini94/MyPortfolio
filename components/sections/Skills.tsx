"use client";

import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/data/skills";
import { clamp } from "@/lib/motion";
import { Heading } from "@/components/ui/Heading";
import { TechIcon } from "@/components/ui/TechIcon";

/** Tile sizes to try, in pixels. The largest one that leaves room for the heap is used. */
const SIZES = [62, 56, 50, 44, 39, 34, 30];
/** On small screens a group is read in steps of at most this many tiles, trying the larger first. */
const PARTS = [8, 6];
const GRAVITY = 2600;
const STEP = 1 / 120;

type Tile = {
  el: HTMLElement; group: number; page: number; x: number; y: number; px: number; py: number; vx: number; vy: number;
  turn: number; spin: number; slot: { x: number; y: number }; touching: boolean;
};

/**
 * Every skill is a tile. The group being read flies up into neat rows with names,
 * and the rest lie in a heap below, where they can be grabbed and thrown.
 * Scrolling moves through the groups, and the buttons jump to one. A page is what is read at one time:
 * a whole group, or part of one on small screens.
 * With reduced motion, or when the largest group does not fit on the screen, it is a plain list in bands.
 */
export function Skills() {
  const root = useRef<HTMLElement>(null);
  const jump = useRef<(group: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = root.current!;
    const stage = section.querySelector<HTMLElement>(".bands")!;
    const tabs = section.querySelector<HTMLElement>(".skills-tabs")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tiles: Tile[] = [...section.querySelectorAll<HTMLElement>(".band")].flatMap((band, group) =>
      [...band.querySelectorAll<HTMLElement>(".badge")].map((el) => ({
        el, group, page: group, x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, turn: 0, spin: 0, slot: { x: 0, y: 0 }, touching: false,
      })));

    let live = false, started = false, visible = false;
    let width = 0, height = 0, cap = 0, current = 0;
    let pages = skillGroups.map((_, group) => group); // the group each page belongs to
    let frame = 0, last = 0, spare = 0, quiet = 0;
    let held: Tile | null = null;
    const pointer = { x: 0, y: 0 };

    const paginate = (part: number) => {
      pages = [];
      for (let group = 0; group < skillGroups.length; group++) {
        const own = tiles.filter((tile) => tile.group === group);
        const steps = Math.ceil(own.length / part);
        const size = Math.ceil(own.length / steps);
        own.forEach((tile, i) => (tile.page = pages.length + Math.floor(i / size)));
        for (let i = 0; i < steps; i++) pages.push(group);
      }
      section.style.setProperty("--pages", String(pages.length));
    };
    const mark = () => tiles.forEach((tile) => tile.el.toggleAttribute("data-on", live && tile.page === current));

    /** Works out the resting place of every tile when its group is being read. Returns the lowest edge. */
    const arrange = () => {
      const edge = Math.max(20, (width - 1240) / 2);
      const gap = cap > 40 ? 12 : 7;
      let lowest = 0;
      for (let page = 0; page < pages.length; page++) {
        const title = stage.querySelectorAll<HTMLElement>(".band-title")[pages[page]];
        let x = edge, y = title.offsetHeight + gap + 2;
        for (const tile of tiles.filter((item) => item.page === page)) {
          const w = tile.el.offsetWidth, h = tile.el.offsetHeight;
          if (x > edge && x + w > width - edge) {
            x = edge;
            y += h + gap;
          }
          tile.slot = { x: x + 4 + cap / 2, y: y + h / 2 };
          x += w + gap;
          lowest = Math.max(lowest, y + h);
        }
      }
      return lowest;
    };

    const draw = (tile: Tile) => {
      tile.el.style.transform = `translate(${(tile.x - cap / 2 - 4).toFixed(1)}px, ${(tile.y - cap / 2 - 4).toFixed(1)}px)`;
      tile.el.style.setProperty("--turn", `${tile.turn.toFixed(1)}deg`);
    };

    const step = () => {
      const r = cap * 0.52;
      const loose = tiles.filter((tile) => tile.page !== current || tile === held);
      for (const tile of tiles) {
        tile.px = tile.x;
        tile.py = tile.y;
        tile.touching = false;
        if (tile === held) {
          tile.x += (pointer.x - tile.x) * 0.3;
          tile.y += (pointer.y - tile.y) * 0.3;
        } else if (tile.page === current) {
          tile.vx += ((tile.slot.x - tile.x) * 130 - tile.vx * 21) * STEP;
          tile.vy += ((tile.slot.y - tile.y) * 130 - tile.vy * 21) * STEP;
          tile.x += tile.vx * STEP;
          tile.y += tile.vy * STEP;
          tile.turn += (Math.round(tile.turn / 360) * 360 - tile.turn) * 0.06;
        } else {
          tile.vy += GRAVITY * STEP;
          tile.x += tile.vx * STEP;
          tile.y += tile.vy * STEP;
        }
      }
      for (let pass = 0; pass < 5; pass++) {
        for (let i = 0; i < loose.length; i++) {
          const a = loose[i];
          for (let j = i + 1; j < loose.length; j++) {
            const b = loose[j];
            const dx = b.x - a.x, dy = b.y - a.y;
            const near = dx * dx + dy * dy;
            if (near >= 4 * r * r || near === 0) continue;
            const distance = Math.sqrt(near), push = (2 * r - distance) / distance;
            const share = a === held ? 0 : b === held ? 1 : 0.5;
            a.x -= dx * push * share;
            a.y -= dy * push * share;
            b.x += dx * push * (1 - share);
            b.y += dy * push * (1 - share);
            a.touching = b.touching = true;
          }
          if (a === held) continue;
          if (a.y > height - r) {
            a.y = height - r;
            a.touching = true;
          }
          const inside = clamp(a.x, r + 4, width - r - 4);
          // Tiles leaning on a side wall slide off it, so they never stack into a tower there.
          if (inside !== a.x || Math.abs(a.x - width / 2) > width / 2 - r - 6) a.x = inside + (a.y < height - r * 2.5 ? Math.sign(width / 2 - a.x) * 0.7 : 0);
        }
      }
      let fastest = 0;
      for (const tile of tiles) {
        if (tile.page !== current || tile === held) {
          tile.vx = clamp((tile.x - tile.px) / STEP, -2400, 2400);
          tile.vy = clamp((tile.y - tile.py) / STEP, -2400, 2400);
          if (tile.touching) {
            tile.vx *= 0.97;
            tile.vy *= 0.97;
            tile.spin += ((tile.vx / r) * 57 - tile.spin) * 0.12;
          }
          tile.spin *= 0.995;
          tile.turn += tile.spin * STEP;
        }
        fastest = Math.max(fastest, Math.abs(tile.x - tile.px) + Math.abs(tile.y - tile.py));
      }
      return fastest / STEP;
    };

    const tick = (now: number) => {
      spare = Math.min(spare + (now - last) / 1000, 0.08);
      last = now;
      let speed = 0;
      while (spare >= STEP) {
        speed = Math.max(speed, step());
        spare -= STEP;
      }
      tiles.forEach(draw);
      quiet = held || speed > 14 ? 0 : quiet + 1;
      // Once everything has come to rest there is nothing to draw.
      frame = visible && quiet < 30 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      quiet = 0;
      if (frame || !live || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const read = (page: number) => {
      if (page === current) return;
      for (const tile of tiles) {
        if (tile.page !== current) continue;
        tile.vx = (Math.random() - 0.5) * 700;
        tile.vy = -Math.random() * 500;
        tile.spin = (Math.random() - 0.5) * 500;
      }
      current = page;
      mark();
      setActive(pages[page]);
      const tab = tabs.children[pages[page]] as HTMLElement;
      tabs.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
      wake();
    };

    const span = () => section.offsetHeight - window.innerHeight;
    const scroll = () => {
      if (!live) return;
      const passed = clamp(-section.getBoundingClientRect().top / span());
      read(Math.min(pages.length - 1, Math.floor(passed * pages.length)));
    };

    const measure = () => {
      live = !calm.matches;
      section.toggleAttribute("data-live", live);
      if (live) {
        width = stage.clientWidth;
        height = stage.clientHeight;
        live = [tiles.length, ...PARTS].some((part) => {
          paginate(part);
          return SIZES.some((size) => {
            cap = size;
            section.style.setProperty("--cap", `${size}px`);
            const heap = (tiles.length * size * size * 1.1) / width + size * 0.6;
            return arrange() + heap <= height;
          });
        });
        section.toggleAttribute("data-live", live);
      }
      mark();
      if (!live) {
        tiles.forEach((tile) => tile.el.removeAttribute("style"));
        return;
      }
      if (!started) {
        // Everything starts above the screen and falls in when the section is first seen.
        started = true;
        tiles.forEach((tile) => {
          tile.x = cap + Math.random() * (width - cap * 2);
          tile.y = -cap * 3 - Math.random() * 900;
          tile.turn = Math.random() * 90 - 45;
        });
      }
      tiles.forEach(draw);
      scroll();
      wake();
    };

    const place = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      pointer.x = clamp(event.clientX - box.left, cap / 2, width - cap / 2);
      pointer.y = Math.min(event.clientY - box.top, height - cap / 2);
    };
    const grab = (event: PointerEvent) => {
      // Touch keeps scrolling the page, so dragging tiles is for mouse and pen. A tap gives a hop.
      const el = (event.target as Element).closest(".badge");
      const tile = tiles.find((item) => item.el === el);
      if (!live || !tile) return;
      if (event.pointerType === "touch") {
        if (tile.page !== current) tile.vy = -900;
        wake();
        return;
      }
      event.preventDefault();
      held = tile;
      place(event);
      wake();
    };
    const move = (event: PointerEvent) => {
      if (held) place(event);
    };
    const release = () => {
      held = null;
    };

    jump.current = (group) => {
      window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + ((pages.indexOf(group) + 0.4) / pages.length) * span() });
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watch.observe(section);
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    calm.addEventListener("change", measure);
    stage.addEventListener("pointerdown", grab);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);
      calm.removeEventListener("change", measure);
      stage.removeEventListener("pointerdown", grab);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title" ref={root}>
      <div className={`skills-pin tone-${skillGroups[active].tone}`}>
        <div className="wrap skills-head">
          <Heading id="skills-title" art="gear" line="#ff8a6b" lede="All from real work or active study. A dashed outline marks what I'm still learning.">
            Skills and technologies
          </Heading>
          <nav className="skills-tabs" aria-label="Skill groups">
            {skillGroups.map((group, i) => (
              <button key={group.title} type="button" aria-current={active === i || undefined} onClick={() => jump.current(i)}>{group.title}</button>
            ))}
          </nav>
        </div>
        <div className="bands">
          {skillGroups.map((group, i) => (
            <div key={group.title} className={`band tone-${group.tone}`} data-on={active === i || undefined}>
              <div className="wrap band-row">
                <div className="band-title">
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                </div>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill.name} className={skill.learning ? "badge learning" : "badge"}>
                      <span className="badge-cap"><TechIcon name={skill.name} icon={skill.icon} /></span>
                      <span className="badge-name">{skill.name}{skill.learning && <span className="sr-only"> (learning)</span>}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
