"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { ProjectArt } from "@/components/art/ProjectArt";
import { TechIcon } from "@/components/ui/TechIcon";

const linkLabels = { play: "View on Google Play", github: "View code on GitHub", demo: "Open live demo" } as const;

export function ProjectModal({ project, onClose, onNext }: { project: Project; onClose: () => void; onNext: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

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
    body.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).filter((key) => project.links[key]);

  return (
    <motion.dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="modal-body" ref={body}>
        <button type="button" className="modal-close" aria-label="Close project" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
        <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <div className={`modal-art tone-${project.tone}`}><ProjectArt name={project.art} alt={project.artAlt} /></div>
          <div className="modal-copy">
            <h3 id="modal-title">{project.title}</h3>
            <p className="modal-meta">{project.kind}{project.company && `, ${project.company}`}, {project.period}{project.status && <strong>{project.status}</strong>}</p>
            <p>{project.overview}</p>
            <h4>Highlights</h4>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <h4>Technology</h4>
            <p className="tags">{project.stack.map((item) => <span key={item}><TechIcon name={item} size={16} />{item}</span>)}</p>
          </div>
        </motion.div>
        <div className="modal-actions">
          {links.map((key) => (
            <a key={key} className="button" href={project.links[key]} target="_blank" rel="noreferrer">
              <ExternalLink size={18} aria-hidden="true" />{linkLabels[key]}
            </a>
          ))}
          <button type="button" className="button quiet" onClick={onNext}>
            Next project<ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.dialog>
  );
}
