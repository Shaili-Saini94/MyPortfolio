/** Lengths of the code lines that scroll behind her: [indent, width] in percent. */
const lines = [[8, 44], [18, 58], [18, 34], [30, 48], [18, 26], [8, 62], [18, 40], [30, 54], [8, 20], [18, 50]];

/**
 * Logo: a 3D coder girl with her laptop, code scrolling behind her and a light running round the edge.
 * She blinks; on hover she hops and code symbols fly out (globals.css, "Avatar").
 * `light` is the calmer header version: white laptop, pale background, thin ring and no moving code.
 * app/icon.png is the same picture on a square, for the browser tab.
 */
export function DevMark({ light = false }: { light?: boolean }) {
  const picture = light ? "light" : "avatar";
  return (
    <span className={light ? "dev-mark light" : "dev-mark"} aria-hidden="true">
      <span className="dev-screen">
        <span className="dev-code">
          {[...lines, ...lines].map(([indent, width], i) => <i key={i} style={{ marginLeft: `${indent}%`, width: `${width}%` }} />)}
        </span>
      </span>
      <span className="dev-girl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`me/${picture}.webp`} alt="" width={360} height={360} /><img className="blink" src={`me/${picture}-blink.webp`} alt="" width={360} height={360} />
      </span>
      <b>{"{ }"}</b><b>{"</>"}</b><b>( )</b>
    </span>
  );
}
