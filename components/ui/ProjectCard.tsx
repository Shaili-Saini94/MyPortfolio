"use client";

import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { ProjectArt } from "@/components/art/ProjectArt";
import { TechIcon } from "@/components/ui/TechIcon";
import { Tilt } from "@/components/ui/Tilt";

/**
 * With a mouse, the card fills with its colour from the cursor and its neighbours fade back.
 * On touch screens, the card in the middle of the screen is highlighted while scrolling.
 */
export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });

  return (
    <Tilt className="project-tilt" strength={4}>
      <article ref={ref} className="project" data-centred={centred || undefined}>
        <span className={`project-fill tone-${project.tone}`} aria-hidden="true" />
        <div className={`project-art tone-${project.tone}`}><ProjectArt name={project.art} alt={project.artAlt} /></div>
        <div className="project-copy">
          <h3>{project.title}</h3>
          <p className="project-kind">{project.company ?? project.kind}</p>
          <p>{project.summary}</p>
          <p className="tags">{project.stack.slice(0, 3).map((item) => <span key={item}><TechIcon name={item} size={16} />{item}</span>)}</p>
          <div className="project-foot">
            <button type="button" className="project-more" aria-haspopup="dialog" aria-label={`View details of ${project.title}`} onClick={onOpen}>
              <span>View details</span><ArrowRight size={16} aria-hidden="true" />
            </button>
            {project.status && <span className="project-status">{project.status.split(",")[0]}</span>}
          </div>
        </div>
      </article>
    </Tilt>
  );
}
