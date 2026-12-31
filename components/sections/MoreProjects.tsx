"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { domains, others } from "@/data/projects";
import { Heading } from "@/components/ui/Heading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useProjectDialog } from "@/components/ui/useProjectDialog";

const fields = ["All", ...domains.filter((domain) => others.some((project) => project.domain === domain))];

/** Every project that is not on the opening shelf, with filters. */
export function MoreProjects() {
  const [domain, setDomain] = useState("All");
  const visible = others.filter((project) => domain === "All" || project.domain === domain);
  const [open, dialog] = useProjectDialog(visible);

  return (
    <section id="more-projects" className="section more-projects" aria-labelledby="more-projects-title">
      <div className="wrap">
        <Heading id="more-projects-title" art="rocket" line="#b9a5ff" lede="Pick a field, or open any card for details.">More projects</Heading>
        <div className="filters" role="group" aria-label="Filter projects by field">
          {fields.map((name) => (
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
                initial={{ opacity: 0, y: 72 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ProjectCard project={project} onOpen={() => open(project.id)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="projects-note">App screens and icons are from each app's Google Play listing. The other pictures are illustrations made for this site, not real app screens.</p>
      </div>
      {dialog}
    </section>
  );
}
