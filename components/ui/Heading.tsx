"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Section heading that grows from light to bold as it scrolls into view. */
export function Heading({ id, children, lede }: { id: string; children: ReactNode; lede?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <div className="heading">
      <h2 id={id} ref={ref} className={inView ? "shown" : undefined}>{children}</h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}
