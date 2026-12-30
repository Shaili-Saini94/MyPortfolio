import type { ReactNode } from "react";

/** Building blocks shared by the project pictures. */
export const c = {
  ink: "#14302a", soft: "#a9bdb5", line: "#dbe5e0", pale: "#f0f5f2", white: "#fff",
  green: "#0b7a56", leaf: "#3fae82", mint: "#a9e3c5", coral: "#f2603c", blush: "#ffc9b6",
  iris: "#6656c4", lilac: "#cfc6f7", blue: "#2f6ea8", sky: "#a8cff0", gold: "#f3c544", skin: "#e8ad8b",
};

type Box = { x: number; y: number; w: number; h: number; fill?: string; r?: number };

export const Rect = ({ x, y, w, h, fill = c.white, r = 18 }: Box) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;

/** A rounded line that stands in for text. */
export const L = ({ x, y, w, fill = c.soft, h = 10 }: { x: number; y: number; w: number; fill?: string; h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
);

export const Phone = ({ x = 212, head = c.green, children }: { x?: number; head?: string; children?: ReactNode }) => (
  <g transform={`translate(${x} 34)`}>
    <rect width="216" height="420" rx="34" fill={c.ink} />
    <rect x="9" y="9" width="198" height="402" rx="26" fill={c.white} />
    <path d="M9 35A26 26 0 0 1 35 9h146a26 26 0 0 1 26 26v55H9Z" fill={head} />
    <circle cx="108" cy="23" r="5" fill={c.ink} />
    <L x={28} y={46} w={92} fill={c.white} h={12} />
    <g opacity=".6"><L x={28} y={66} w={62} fill={c.white} h={8} /></g>
    {children}
  </g>
);

export const Tick = ({ x, y, r = 12, fill = c.green }: { x: number; y: number; r?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 12})`}>
    <circle r="12" fill={fill} />
    <path d="m-5 0 3.6 4 6.6-7.6" stroke={c.white} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Person = ({ x, y, shirt, hair = c.ink, s = 1 }: { x: number; y: number; shirt: string; hair?: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 48c0-21 12-31 30-31s30 10 30 31Z" fill={shirt} />
    <rect x="-7" y="8" width="14" height="16" rx="7" fill="#d99a78" />
    <circle cy="-4" r="17" fill={c.skin} />
    <path d="M-18-4c-1-14 7-20 18-20s19 6 18 20c-5-9-12-11-18-11s-13 2-18 11Z" fill={hair} />
  </g>
);

export const Spark = ({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) => (
  <path d={`M${x} ${y - r}q${r * 0.14} ${r * 0.86} ${r} ${r}q${-r * 0.86} ${r * 0.14} ${-r} ${r}q${-r * 0.14} ${-r * 0.86} ${-r} ${-r}q${r * 0.86} ${-r * 0.14} ${r} ${-r}Z`} fill={fill} />
);

export const Pin = ({ x, y, s = 1, fill = c.coral }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-20-24-28-36-28-50a28 28 0 0 1 56 0C28-36 20-24 0 0Z" fill={fill} />
    <circle cy="-50" r="11" fill={c.white} />
  </g>
);

export const Bolt = ({ x, y, s = 1, fill = c.gold }: { x: number; y: number; s?: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M5-24-16 5H-2l-4 20L16-6H2Z" fill={fill} stroke={fill} strokeWidth="3" strokeLinejoin="round" />
);

export const Coin = ({ x, y, r = 44, children }: { x: number; y: number; r?: number; children?: ReactNode }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={c.gold} />
    <circle cx={x} cy={y} r={r * 0.78} fill="none" stroke={c.white} strokeWidth="4" />
    {children}
  </>
);

export const Rupee = ({ x, y, s = 1, fill = c.white }: { x: number; y: number; s?: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-14-20h28M-14-8h28M-12-20C10-22 10 4-12 4L10 24" fill="none" stroke={fill} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
);

export const Dots = ({ d, color = c.ink }: { d: string; color?: string }) => (
  <path className="dash" d={d} stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="1 11" />
);
