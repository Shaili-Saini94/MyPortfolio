import type { Project } from "@/data/projects";

/** The app's own icon from Google Play. Renders nothing for projects without a store listing. */
export function AppIcon({ project, size }: { project?: Project; size: number }) {
  if (!project?.icon) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="app-icon" src={`projects/icons/${project.art}.webp`} alt="" width={size} height={size} loading="lazy" />;
}
