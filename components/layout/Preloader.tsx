import type { CSSProperties } from "react";
import { DevMark } from "@/components/art/DevMark";

type Part = [text: string, kind?: "key" | "call" | "value"];

/** The code typed out in the opening animation. `at` is the start time in milliseconds. */
const code: { indent: number; at: number; parts: Part[] }[] = [
  { indent: 0, at: 150, parts: [["@Composable", "key"]] },
  { indent: 0, at: 400, parts: [["fun ", "key"], ["Portfolio", "call"], ["() {"]] },
  { indent: 1, at: 700, parts: [["Developer", "call"], ["("]] },
  { indent: 2, at: 900, parts: [["name = "], ["\"Shaili Saini\"", "value"], [","]] },
  { indent: 2, at: 1200, parts: [["role = "], ["\"Lead Android Engineer\"", "value"]] },
  { indent: 1, at: 1550, parts: [[")"]] },
  { indent: 0, at: 1650, parts: [["}"]] },
];

const steps = ["Compiling Kotlin", "Rendering Compose UI", "Ready"];

/**
 * Opening animation: the portfolio is written and built like an Android screen.
 * It runs entirely in CSS, so it always finishes, and it plays once per browser session.
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="boot">
        <div className="boot-bar"><i /><i /><i /><span>Portfolio.kt</span></div>
        <div className="boot-code">
          {code.map((line, i) => (
            <p key={i} style={{ "--at": `${line.at}ms`, "--indent": line.indent } as CSSProperties}>
              {line.parts.map(([text, kind]) => <span key={text} className={kind}>{text}</span>)}
            </p>
          ))}
        </div>
        <div className="boot-foot">
          <DevMark size={54} />
          <div>
            <div className="boot-status">
              {steps.map((step, i) => <span key={step} style={{ "--at": `${i * 850}ms` } as CSSProperties}>{step}</span>)}
            </div>
            <div className="boot-progress"><i /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
