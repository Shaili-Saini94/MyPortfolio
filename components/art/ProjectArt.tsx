/** Project picture from public/projects. Replace a file there with a real screenshot (1280 x 800) to swap it. */
export function ProjectArt({ name, alt, eager = false }: { name: string; alt: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="art" src={`projects/${name}.webp`} alt={alt} width={1280} height={800} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
