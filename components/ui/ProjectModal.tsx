"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, X } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { stories } from "@/data/stories";
import { AppIcon } from "@/components/art/AppIcon";
import { ProjectArt } from "@/components/art/ProjectArt";
import { Thing } from "@/components/art/Thing";
import { TechIcon } from "@/components/ui/TechIcon";

const linkLabels = { play: "View on Google Play", github: "View code on GitHub", demo: "Open live demo" } as const;

/**
 * The project told as a small 3D story in three steps, next to the details.
 * The objects lean with the pointer and can be dragged; they always spring back.
 */
function Story({ project }: { project: Project }) {
  return (
    <div
      className={`story tone-${project.tone}`}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--px", String((event.clientX - box.left) / box.width - 0.5));
        event.currentTarget.style.setProperty("--py", String((event.clientY - box.top) / box.height - 0.5));
      }}
    >
      {project.icon && <div className="story-screens"><ProjectArt name={project.art} alt={project.artAlt} eager /></div>}
      <ol className="story-steps" aria-label="How it works">
        <svg className="story-path" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M26 50C26 105 74 95 74 150S26 195 26 250" />
        </svg>
        <svg className="story-path wide" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 40C90 40 110 62 150 62S210 40 250 40" />
        </svg>
        {(stories[project.id] ?? []).map((step, i) => (
          <li key={step.label} style={{ "--n": i } as CSSProperties}>
            <motion.span className="story-thing" drag dragSnapToOrigin dragElastic={0.6} whileDrag={{ scale: 1.15 }} whileTap={{ scale: 0.92 }}>
              <Thing name={step.art} eager />
            </motion.span>
            <p>{step.label}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectModal({ project, next, onClose, onNext }: { project: Project; next: Project; onClose: () => void; onNext: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      dialog?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    // Side by side, the text column scrolls. On small screens the whole sheet does.
    body.current?.scrollTo({ top: 0 });
    side.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).filter((key) => project.links[key]);

  return (
    <motion.dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <button type="button" className="modal-close" aria-label="Close project" onClick={onClose}>
        <X aria-hidden="true" />
      </button>
      <div className="modal-body" ref={body}>
        <Story key={project.id} project={project} />
        <div className="modal-side" ref={side}>
          <div className="modal-copy" key={project.id}>
            <p className="modal-kind">{project.kind}</p>
            <div className="project-name"><AppIcon project={project} size={64} /><h3 id="modal-title">{project.title}</h3></div>
            <p className="modal-meta">{project.company && `${project.company}, `}{project.period}{project.status && <strong>{project.status}</strong>}</p>
            <p className="modal-overview">{project.overview}</p>
            <h4>What I worked on</h4>
            <ul className="built">
              {project.features.map((feature, i) => (
                <li key={feature} style={{ "--n": i } as CSSProperties}><span className={`tone-${project.tone}`}><Check size={16} strokeWidth={3} aria-hidden="true" /></span>{feature}</li>
              ))}
            </ul>
            <h4>Built with</h4>
            <p className="tags">{project.stack.map((item) => <span key={item}><TechIcon name={item} size={18} />{item}</span>)}</p>
          </div>
          <div className="modal-actions">
            {links.map((key) => (
              <a key={key} className="button" href={project.links[key]} target="_blank" rel="noreferrer">
                <ExternalLink size={18} aria-hidden="true" />{linkLabels[key]}
              </a>
            ))}
            {next.id !== project.id && (
              <button type="button" className="modal-next" onClick={onNext}>
                <span className={`tone-${next.tone}`}><Thing name={stories[next.id]?.[0].art ?? "rocket"} /></span>
                <span><small>Next project</small>{next.title}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.dialog>
  );
}
