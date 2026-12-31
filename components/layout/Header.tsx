"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/data/profile";
import { DevMark } from "@/components/art/DevMark";
import { ResumeLink } from "@/components/ui/ResumeLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["home", ...navigation.map((item) => item.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="header" data-open={open}>
      <div className="wrap header-row">
        <a className="mark" href="#home" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
          <DevMark light />
          <span>{profile.name}<small>{profile.role}</small></span>
        </a>
        <nav id="site-nav" aria-label="Main">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={current === item.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <ResumeLink className="button small" label="Resume" />
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <motion.div className="progress" style={{ scaleX: progress }} />
    </header>
  );
}
