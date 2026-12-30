import { TechIcon } from "@/components/ui/TechIcon";
import { marquee } from "@/data/profile";

/** Moving strip of core technologies. Pauses on hover; the second copy only fills the loop. */
export function Marquee() {
  return (
    <div className="marquee">
      {[false, true].map((copy) => (
        <ul key={String(copy)} aria-hidden={copy || undefined} aria-label={copy ? undefined : "Core technologies"}>
          {marquee.map((item) => (
            <li key={item.name}><TechIcon name={item.name} icon={item.icon} size={26} />{item.name}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}
