import { TechIcon } from "@/components/ui/TechIcon";
import { marquee } from "@/data/profile";

/** Core technologies, listed under the About text. */
export function TechStrip() {
  return (
    <ul className="strip" aria-label="Core technologies">
      {marquee.map((item) => (
        <li key={item.name}><TechIcon name={item.name} icon={item.icon} size={20} />{item.name}</li>
      ))}
    </ul>
  );
}
