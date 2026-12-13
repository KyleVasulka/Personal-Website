import type { SVGProps } from "react";

const shapes = {
  wave: [
    "       ooo          ",
    "   oo oyyo  oo   o  ",
    "  oyyooyyoooyyo   o ",
    "  oyyyooyyoyyyo o  o",
    " ooyyyooyyoyyo   o o",
    "oyyooyyoyyoyyo   o  ",
    "oyyyooyyyyyyyo      ",
    " oyyyooyyyyyyo   oo ",
    "  oyyyyyyyyyyo  oyyo",
    " ooyyyyyyyyyyyoooyyo",
    "oyyoyyyyyyyyyyyooyyo",
    "oyyyoyyyyyyyyyyyyyo ",
    " oyyyyyyyyyyyyyyyyo ",
    "  oyyyyyyyyyyyyyyo  ",
    "   oyyyyyyyyyyyyyo  ",
    " o  oyyyyyyyyyyyo   ",
    "  o  ooyyyyyyyoo    ",
    "   oo  ooooooo      ",
  ],
  heart: [
    " oo   oo ",
    "ooooooooo",
    "ooooooooo",
    "ooooooooo",
    " ooooooo ",
    "  ooooo  ",
    "   ooo   ",
    "    o    ",
  ],
  star: [
    "     o     ",
    "     o     ",
    "    ooo    ",
    "    ooo    ",
    "  ooooooo  ",
    "ooooooooooo",
    "  ooooooo  ",
    "    ooo    ",
    "    ooo    ",
    "     o     ",
    "     o     ",
  ],
  down: [
    "oo      oo",
    " oo    oo ",
    "  oo  oo  ",
    "   oooo   ",
    "    oo    ",
    "          ",
    "oo      oo",
    " oo    oo ",
    "  oo  oo  ",
    "   oooo   ",
    "    oo    ",
  ],
};

export function Pixels({
  shape,
  ...props
}: SVGProps<SVGSVGElement> & { shape: keyof typeof shapes }) {
  const rows = shapes[shape];
  return (
    <svg
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {["o", "y"].map((pixel) => (
        <path
          key={pixel}
          fill={pixel === "y" ? "#ffd68a" : "currentColor"}
          d={rows
            .map((row, y) =>
              [...row].map((c, x) => (c === pixel ? `M${x} ${y}h1v1h-1z` : "")).join(""),
            )
            .join("")}
        />
      ))}
    </svg>
  );
}
