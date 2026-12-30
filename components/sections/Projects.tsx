"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { domains, projects } from "@/data/projects";
import { Heading } from "@/components/ui/Heading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [domain, setDomain] = useState<string>("All");
  const visible = projects.filter((project) => domain === "All" || project.domain === domain);
  const openIndex = visible.findIndex((project) => project.id === openId);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <Heading id="projects-title" lede="Android apps, a developer tool, and the backend and AI work I'm growing into. Pick a field, or open any card for details.">
          Featured projects
        </Heading>
        <div className="filters" role="group" aria-label="Filter projects by field">
          {["All", ...domains].map((name) => (
            <button key={name} type="button" aria-pressed={domain === name} onClick={() => setDomain(name)}>{name}</button>
          ))}
        </div>
        <ul className="projects">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.li
                key={project.id}
                layout="position"
                className="project-cell"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ProjectCard project={project} onOpen={() => setOpenId(project.id)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="projects-note">Device images show illustrative screens with sample data.</p>
      </div>
      <AnimatePresence>
        {openIndex >= 0 && (
          <ProjectModal
            project={visible[openIndex]}
            onClose={() => setOpenId(null)}
            onNext={() => setOpenId(visible[(openIndex + 1) % visible.length].id)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
