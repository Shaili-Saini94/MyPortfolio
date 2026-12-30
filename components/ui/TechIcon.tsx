import { logos } from "@/data/logos";
import { Icon } from "@/components/ui/Icon";

/** The technology's official logo. Concepts without a logo fall back to a simple line icon, if one is given. */
export function TechIcon({ name, icon, size = 22 }: { name: string; icon?: string; size?: number }) {
  const files = logos[name];
  if (!files) return icon ? <Icon name={icon} size={Math.round(size * 0.85)} /> : null;
  return (
    <span className="logos">
      {files.map((file) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={file} src={`logos/${file}.svg`} alt="" width={size} height={size} />
      ))}
    </span>
  );
}
