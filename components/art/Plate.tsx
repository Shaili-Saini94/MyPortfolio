/** Isometric plates for the hero illustration. Each is drawn flat, then projected. */
export const ISO = "matrix(0.866 0.5 -0.866 0.5 0 0)";

const faces: Record<string, { top: string; side: string; ink: string }> = {
  coral: { top: "#ffffff", side: "#f2603c", ink: "#f2603c" },
  lilac: { top: "#cfc6f7", side: "#8f7fe0", ink: "#6656c4" },
  mint: { top: "#a9e3c5", side: "#0b7a56", ink: "#0b7a56" },
  sky: { top: "#bcdaf5", side: "#5b9bd6", ink: "#2f6ea8" },
  butter: { top: "#fbdf83", side: "#d9a821", ink: "#8d6a06" },
};

function Details({ id, ink }: { id: string; ink: string }) {
  const line = { stroke: ink, strokeWidth: 5, strokeLinecap: "round" as const, fill: "none" };
  switch (id) {
    case "interface":
      return (
        <>
          <rect x="14" y="20" width="122" height="66" rx="12" fill={ink} />
          <circle cx="112" cy="53" r="17" fill="#ffd8c7" />
          <path d="M28 44h46M28 60h30" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <rect x="14" y="98" width="56" height="56" rx="12" fill="#ffd8c7" />
          <rect x="80" y="98" width="56" height="56" rx="12" fill="#fce9a9" />
          <path d="M18 174h112M18 190h74" {...line} stroke="#cfd9d4" />
          <rect x="14" y="208" width="122" height="26" rx="13" fill="#14302a" />
        </>
      );
    case "domain":
      return (
        <>
          <path d="M75 62v44M75 142v34M75 106H38v36M75 106h37v36" {...line} strokeWidth="4" />
          <rect x="48" y="30" width="54" height="38" rx="10" fill="#fff" />
          <rect x="14" y="124" width="46" height="38" rx="10" fill="#fff" />
          <rect x="90" y="124" width="46" height="38" rx="10" fill="#fff" />
          <rect x="48" y="182" width="54" height="38" rx="10" fill={ink} />
        </>
      );
    case "shared":
      return (
        <>
          <circle cx="75" cy="125" r="30" fill="#fff" />
          <path d="M66 110v30M84 110l-16 15 16 15" {...line} />
          <path d="M75 28v56M75 166v56" {...line} strokeWidth="4" strokeDasharray="1 11" />
          <rect x="50" y="14" width="50" height="26" rx="13" fill={ink} />
          <rect x="50" y="210" width="50" height="26" rx="13" fill={ink} />
        </>
      );
    case "backend":
      return (
        <>
          {[26, 82, 138].map((y) => (
            <g key={y}>
              <rect x="18" y={y} width="114" height="42" rx="10" fill="#fff" />
              <circle cx="38" cy={y + 21} r="6" fill={ink} />
              <path d={`M56 ${y + 21}h54`} {...line} opacity=".55" />
            </g>
          ))}
          <path d="M75 186v36" {...line} strokeWidth="4" />
          <circle cx="75" cy="224" r="9" fill={ink} />
        </>
      );
    default:
      return (
        <>
          <path d="M34 60 75 125 116 60M34 190l41-65 41 65M34 60v130M116 60v130" {...line} strokeWidth="3" opacity=".6" />
          {[[34, 60], [116, 60], [34, 190], [116, 190]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill="#fff" />
          ))}
          <path d="M75 92c4 22 11 29 33 33-22 4-29 11-33 33-4-22-11-29-33-33 22-4 29-11 33-33Z" fill={ink} />
        </>
      );
  }
}

export function Plate({ id, tone }: { id: string; tone: string }) {
  const face = faces[tone];
  return (
    <>
      {[9, 6, 3].map((depth) => (
        <g key={depth} transform={`translate(0 ${depth})`}>
          <rect width="150" height="250" rx="20" transform={ISO} fill={face.side} stroke={face.side} />
        </g>
      ))}
      <g transform={ISO}>
        <rect width="150" height="250" rx="20" fill={face.top} />
        <Details id={id} ink={face.ink} />
      </g>
    </>
  );
}
