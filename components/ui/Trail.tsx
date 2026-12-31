import { useId, type Ref } from "react";

/** The small two-layer tile that travels along a trail. It echoes the layers illustration. */
export function TrailTile() {
  return (
    <>
      <path d="M0-3 17 6 0 15-17 6Z" fill="#14302a" />
      <path d="M0-13 17-4 0 5-17-4Z" fill="#f2603c" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </>
  );
}

/** A dashed line that fills in as a tile moves along it. Size and movement come from drawTrail. */
export function Trail({ ref }: { ref: Ref<SVGSVGElement> }) {
  const id = useId();
  return (
    <svg ref={ref} className="trail" aria-hidden="true">
      <clipPath id={id}><rect data-part="clip" height="3000" /></clipPath>
      <path data-part="line" className="trail-ahead" />
      <path data-part="line" className="trail-done" clipPath={`url(#${id})`} />
      <g data-part="tile"><TrailTile /></g>
    </svg>
  );
}

/** Draws the line for a curve and returns a function that moves the tile to a given x. */
export function drawTrail(svg: SVGSVGElement, width: number, height: number, y: (x: number) => number) {
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  let line = `M0 ${y(0).toFixed(1)}`;
  for (let x = 12; x <= width; x += 12) line += `L${x} ${y(x).toFixed(1)}`;
  svg.querySelectorAll('[data-part="line"]').forEach((path) => path.setAttribute("d", line));
  const clip = svg.querySelector('[data-part="clip"]')!;
  const tile = svg.querySelector('[data-part="tile"]')!;
  return (x: number) => {
    const slope = (Math.atan2(y(x + 2) - y(x - 2), 4) * 180) / Math.PI;
    clip.setAttribute("width", String(Math.max(0, x)));
    tile.setAttribute("transform", `translate(${x.toFixed(1)} ${y(x).toFixed(1)}) rotate(${(slope * 0.35).toFixed(1)})`);
  };
}
