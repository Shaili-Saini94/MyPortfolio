export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Eases a 0 to 1 value so it starts and ends gently. */
export const smooth = (t: number) => t * t * (3 - 2 * t);

/** Runs `measure` now and on resize, and `update` at most once per frame while scrolling. Returns a cleanup. */
export function onScroll(measure: () => void, update: () => void) {
  let frame = 0;
  const scroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  const resize = () => {
    measure();
    update();
  };
  resize();
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", resize);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", resize);
  };
}
