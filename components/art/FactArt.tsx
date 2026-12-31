import type { CSSProperties } from "react";
import type { highlights } from "@/data/highlights";

type Name = (typeof highlights)[number]["art"];
const at = (n: number, hue?: string) => ({ "--n": n, "--hue": hue }) as CSSProperties;
const hues = ["#ff8a6b", "#6fe3b0", "#ffd65c", "#bba9ff", "#7cc4ff"];
const lines = ["M150 46C110 46 100 16 44 16", "M150 46C110 46 100 76 44 76", "M150 46C190 46 200 16 256 16", "M150 46C190 46 200 76 256 76"];

/** The small moving picture at the top of each fact card. The text says the same thing, so it is hidden from screen readers. */
export function FactArt({ name }: { name: Name }) {
  return <div className={`fact-art art-${name}`} aria-hidden="true">{pictures[name]}</div>;
}

const pictures = {
  years: Array.from({ length: 9 }, (_, i) => <i key={i} style={at(i + 1)} />),
  apps: Array.from({ length: 15 }, (_, i) => <i key={i} style={at(i, hues[(i * 3) % 5])} />),
  speed: (
    <>
      <span>By hand<b><i /></b></span>
      <span>Plugin<b><i /></b></span>
    </>
  ),
  pay: ["Stripe", "Razorpay", "Google Pay", "Paytm", "Bharat Bill Pay"].map((label, i) => <span key={label} style={at(i, hues[[3, 4, 2, 1, 0][i]])}>{label}</span>),
  team: (
    <svg viewBox="0 0 300 92">
      {lines.map((d) => <path key={d} d={d} />)}
      {lines.map((d, i) => <path key={d} className="pulse" d={d} style={at(i)} />)}
      {[[44, 16], [44, 76], [256, 16], [256, 76]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="13" fill={hues[i]} />)}
      <circle cx="150" cy="46" r="24" fill="#fff" />
      <path d="m142 39-7 7 7 7M158 39l7 7-7 7" style={{ stroke: "#0d211c", strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" }} />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 300 92" preserveAspectRatio="xMinYMid meet">
      <path d="M40 4 76 16v28c0 22-15 36-36 44C19 80 4 66 4 44V16Z" fill="#1d5a47" stroke="#6fe3b0" strokeWidth="3" strokeLinejoin="round" />
      <path className="tick" d="m25 45 11 11 20-22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path className="scan" d="M0 14h80" stroke="#ffd65c" strokeWidth="3" strokeLinecap="round" />
      {[20, 46, 72].map((y, i) => <g key={y}><rect x="104" y={y - 6} width={[120, 160, 92][i]} height="12" rx="6" fill="#fff" opacity="0.16" /><circle cx={[242, 282, 214][i]} cy={y} r="6" fill="#6fe3b0" /></g>)}
    </svg>
  ),
};
