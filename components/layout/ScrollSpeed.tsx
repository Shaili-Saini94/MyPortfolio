"use client";

import { useEffect } from "react";

/** Mouse-wheel and trackpad speed: 1 is the browser's normal speed, 0.8 is 80%. */
const SPEED = 0.8;
/** How quickly the page catches up with the wheel, in milliseconds. */
const EASE = 130;
/**
 * Scrolling down never runs past an element marked data-scroll-stop: the page comes to rest there,
 * and the leftover of that same scroll is ignored. The next scroll carries on. In milliseconds:
 */
const NEW_SCROLL = 160;
const LONGEST_HOLD = 1100;

/** True when the wheel is over something that can still scroll by itself, such as a text box or panel. */
function scrollsInside(target: EventTarget | null, delta: number) {
  for (let el = target as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (delta > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
  }
  return false;
}

export function ScrollSpeed() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let position = 0;
    let goal = 0;
    let time = 0;
    let lastWheel = 0;
    let holdUntil = 0;
    const stops = [...document.querySelectorAll("[data-scroll-stop]")];

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (now: number) => {
      // Something else moved the page (a menu link, the scrollbar): let it.
      if (Math.abs(window.scrollY - position) > 3) return stop();
      const elapsed = Math.min(50, Math.max(0, now - time));
      position += (goal - position) * (1 - Math.exp(-elapsed / EASE));
      time = now;
      const done = Math.abs(goal - position) < 0.5;
      if (done) position = goal;
      window.scrollTo({ top: position, behavior: "instant" });
      if (done) return stop();
      frame = requestAnimationFrame(step);
    };

    const wheel = (event: WheelEvent) => {
      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (event.ctrlKey || event.shiftKey || event.defaultPrevented || sideways) return;
      if (document.querySelector("dialog[open]") || scrollsInside(event.target, event.deltaY)) return;
      event.preventDefault();

      const now = performance.now();
      const sameScroll = now - lastWheel < NEW_SCROLL;
      lastWheel = now;
      if (event.deltaY > 0 && now < holdUntil && (sameScroll || frame)) return;
      holdUntil = 0;

      const unit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? window.innerHeight : 1;
      if (!frame) position = goal = window.scrollY;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      let next = Math.max(0, Math.min(end, goal + event.deltaY * unit * SPEED));
      for (const stop of stops) {
        const top = Math.round(window.scrollY + stop.getBoundingClientRect().top);
        if (goal < top - 1 && next > top) {
          next = top;
          holdUntil = now + LONGEST_HOLD;
        }
      }
      goal = next;
      if (!frame) {
        time = now;
        frame = requestAnimationFrame(step);
      }
    };

    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
