import { logos } from "@/data/logos";
import { Icon } from "@/components/ui/Icon";

/** One icon per technology: its official logo, or a simple line icon for concepts and grouped tools. */
export function TechIcon({ name, icon, size = 22 }: { name: string; icon?: string; size?: number }) {
  const file = logos[name];
  if (!file) return icon ? <Icon name={icon} size={Math.round(size * 0.85)} /> : null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="logo" src={`logos/${file}.svg`} alt="" width={size} height={size} />;
}
