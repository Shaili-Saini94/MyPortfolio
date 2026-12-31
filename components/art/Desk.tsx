/**
 * Artwork for the opening scene. The pictures in public/desk were made for this site:
 * each object is a transparent image, with its shadow kept apart so the object can move without it.
 */
export function Picture({ name, className }: { name: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={`desk/${name}.webp`} alt="" draggable={false} decoding="async" />;
}

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <Picture name="backdrop" className="backdrop" />
      <span className="cloud cloud-a"><Picture name="cloud1" /></span>
      <span className="cloud cloud-b"><Picture name="cloud2" /></span>
      <span className="cloud cloud-c"><Picture name="cloud2" /></span>
      <span className="cloud cloud-d"><Picture name="cloud1" /></span>
      <Picture name="meadow-back" className="meadow-back" />
    </div>
  );
}

/** Flower petals carried by the wind, in front of everything on the desk. */
export function Petals() {
  return <div className="petals" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</div>;
}

export function Steam() {
  return (
    <svg className="steam-lines" viewBox="0 0 60 60" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
      <path className="steam" d="M20 56c-12-14 12-22 0-40" /><path className="steam" d="M38 56c-12-14 12-22 0-40" />
    </svg>
  );
}
