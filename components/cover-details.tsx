// The overlays use the same aspect ratio and coordinates as each cover.
// They animate with the picture on hover or keyboard focus.
function Glints({ points }: { points: number[][] }) {
  return points.map(([x, y], i) => (
    <path
      key={i}
      className="glint"
      style={{ animationDelay: `${-i * 0.37}s` }}
      fill="currentColor"
      d={`M${x - 2} ${y - 10}h4v6h2v2h6v4h-6v2h-2v6h-4v-6h-2v-2h-6v-4h6v-2h2z`}
    />
  ));
}

export function CoverDetails({ slug }: { slug: string }) {
  switch (slug) {
    case "manga-generator-and-viewer":
      return (
        <svg viewBox="0 0 464 290" color="#ffdb77">
          <path
            className="ink-trail"
            d="M293 269q-62 -4 -23 -25t91 -7q24 9 -20 11t-20 -24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            pathLength="100"
          />
          <Glints
            points={[
              [293, 267],
              [359, 239],
              [224, 187],
              [88, 48],
              [324, 21],
              [59, 216],
            ]}
          />
        </svg>
      );
    case "harmonic-piano":
      return (
        <svg viewBox="0 0 464 290" color="#83fff9">
          <path
            className="signal"
            d="M169 92q14 -49 34 -9t27 -4t28 -5t27 -4q4 -34 23 -9"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            pathLength="100"
          />
          <g className="key-lights">
            <path d="M120 222l21 -4 28 53 -24 5Z" />
            <path d="M207 206l18 -5 34 49 -24 6Z" />
            <path d="M280 191l19 -5 35 48 -25 6Z" />
            <path d="M354 175l19 -4 40 45 -26 6Z" />
          </g>
        </svg>
      );
    case "nasa-suits":
      return (
        <svg viewBox="0 0 464 290" color="#a4faff">
          <g className="visor" stroke="currentColor" strokeWidth="2" fill="none">
            <path d="M222 105V94h13m34 0h13v11m0 32v11h-13m-34 0h-13v-11" />
            <circle cx="252" cy="121" r="15" strokeDasharray="16 8" />
            <path d="M246 121h12m-6 -6v12" />
          </g>
          <Glints
            points={[
              [216, 135],
              [37, 78],
              [134, 123],
              [105, 29],
              [424, 72],
            ]}
          />
        </svg>
      );
    case "timesurgelabs":
      return (
        <svg viewBox="0 0 544 340" color="#83fff9">
          <path
            className="sand"
            d="M280 153v73"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray="4 12"
          />
          <Glints
            points={[
              [242, 76],
              [201, 213],
              [320, 259],
              [385, 302],
              [174, 71],
              [308, 106],
            ]}
          />
        </svg>
      );
    case "heroes-of-the-swarm":
      return (
        <svg viewBox="0 0 544 340" color="#c2faff">
          <Glints
            points={[
              [110, 102],
              [253, 189],
              [380, 145],
              [184, 74],
              [387, 58],
              [473, 103],
              [305, 51],
              [441, 224],
            ]}
          />
          <path className="beacon" fill="#fffaaf" d="M441 222L290 204v38Z" />
        </svg>
      );
    case "codexgames":
      return (
        <svg viewBox="0 0 544 340" color="#fff49d">
          <g className="coin">
            <path
              d="M210 104h14v4h4v18h-4v4h-14v-4h-4v-18h4z"
              fill="#ffb100"
              stroke="#81380d"
              strokeWidth="3"
            />
            <path d="M212 109h5v14h-5z" fill="currentColor" />
          </g>
          <Glints
            points={[
              [203, 102],
              [239, 117],
              [369, 136],
            ]}
          />
        </svg>
      );
    default:
      return null;
  }
}
