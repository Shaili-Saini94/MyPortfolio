"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";

/** The details dialog for a list of projects. "Next project" steps through that same list. */
export function useProjectDialog(list: Project[]) {
  const [openId, setOpenId] = useState<string | null>(null);
  const index = list.findIndex((project) => project.id === openId);
  const dialog = (
    <AnimatePresence>
      {index >= 0 && (
        <ProjectModal
          project={list[index]}
          next={list[(index + 1) % list.length]}
          onClose={() => setOpenId(null)}
          onNext={() => setOpenId(list[(index + 1) % list.length].id)}
        />
      )}
    </AnimatePresence>
  );
  return [setOpenId, dialog] as const;
}
