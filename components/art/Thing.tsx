/** A small 3D object from public/things. Always decorative: the text beside it carries the meaning. */
export function Thing({ name, eager = false }: { name: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="thing" src={`things/${name}.webp`} alt="" width={420} height={420} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />;
}
