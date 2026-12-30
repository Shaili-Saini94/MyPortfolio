"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { Heading } from "@/components/ui/Heading";
import { TechIcon } from "@/components/ui/TechIcon";

export function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="wrap">
        <Heading id="skills-title" lede="Everything here comes from real work or active study. A dashed outline marks what I'm still learning.">
          Skills and technologies
        </Heading>
      </div>
      <div className="bands">
        {skillGroups.map((group) => (
          <div key={group.title} className={`band tone-${group.tone}`}>
            <div className="wrap band-row">
              <div>
                <h3>{group.title}</h3>
                <p>{group.note}</p>
              </div>
              <motion.ul
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ staggerChildren: 0.04 }}
              >
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill.name}
                    className={skill.learning ? "badge learning" : "badge"}
                    variants={{ hidden: { opacity: 0, scale: 0.8 }, shown: { opacity: 1, scale: 1 } }}
                  >
                    <TechIcon name={skill.name} icon={skill.icon} />
                    {skill.name}
                    {skill.learning && <span className="sr-only"> (learning)</span>}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
