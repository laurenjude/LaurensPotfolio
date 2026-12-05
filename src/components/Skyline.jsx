/*
  A line drawing of the Lagos waterfront with the Lekki-Ikoyi Link Bridge,
  and a workflow wired across the rooftops: the busywork of a city, automated.
  Pure SVG, a few kilobytes, drawn once on load.
*/
const LEFT = [
  [30, 150, 46], [80, 118, 38], [122, 92, 54], [180, 128, 40], [224, 104, 46],
  [274, 136, 36], [314, 120, 44], [362, 150, 30],
];
const RIGHT = [
  [806, 146, 34], [844, 112, 44], [892, 86, 50], [946, 124, 38], [988, 70, 46],
  [1038, 108, 40], [1082, 132, 46], [1132, 118, 40],
];
const BASE = 196;

function Tower({ x, top, w }) {
  const rows = [];
  for (let y = top + 12; y < BASE - 10; y += 14) {
    for (let cx = x + 8; cx < x + w - 6; cx += 10) rows.push([cx, y]);
  }
  return (
    <g>
      <rect x={x} y={top} width={w} height={BASE - top} className="sky-bldg" />
      {rows.map(([cx, cy], i) => (
        <rect key={i} x={cx} y={cy} width="3" height="5" className="sky-win" />
      ))}
    </g>
  );
}

const NODES = [
  { x: 145, y: 92, label: "missed call" },
  { x: 290, y: 104, label: "booking" },
  { x: 610, y: 38, label: "reminder" },
  { x: 913, y: 86, label: "invoice" },
  { x: 1011, y: 70, label: "paid" },
];

export default function Skyline() {
  const pylonX = 610;
  const deckY = (x) => 172 - 10 * Math.sin(((x - 420) / 380) * Math.PI);
  const cables = [];
  for (let i = 1; i <= 7; i++) {
    const l = pylonX - i * 24;
    const r = pylonX + i * 24;
    cables.push([l, deckY(l)], [r, deckY(r)]);
  }
  const deck = Array.from({ length: 41 }, (_, i) => {
    const x = 420 + i * 9.5;
    return `${i ? "L" : "M"}${x.toFixed(1)} ${deckY(x).toFixed(1)}`;
  }).join(" ");

  const flow = `M${NODES[0].x} ${NODES[0].y}
    C 200 60, 240 70, ${NODES[1].x} ${NODES[1].y}
    C 380 130, 520 20, ${NODES[2].x} ${NODES[2].y}
    C 700 56, 820 40, ${NODES[3].x} ${NODES[3].y}
    C 950 92, 980 60, ${NODES[4].x} ${NODES[4].y}`;

  return (
    <figure className="skyline" aria-label="Line drawing of the Lagos skyline and the Lekki-Ikoyi bridge, with a workflow connecting a missed call, a booking, a reminder, an invoice and a payment across the rooftops.">
      <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax meet" role="img" aria-hidden="true">
        {LEFT.map(([x, top, w], i) => (
          <Tower key={`l${i}`} x={x} top={top} w={w} />
        ))}
        {RIGHT.map(([x, top, w], i) => (
          <Tower key={`r${i}`} x={x} top={top} w={w} />
        ))}

        {/* Lekki-Ikoyi Link Bridge */}
        <path d={deck} className="sky-line" />
        <path d={`M${pylonX - 7} ${deckY(pylonX) + 2} L${pylonX - 2} 46 L${pylonX + 2} 46 L${pylonX + 7} ${deckY(pylonX) + 2}`} className="sky-line" />
        {cables.map(([x, y], i) => (
          <line key={i} x1={pylonX} y1={52 + (i % 2) * 2} x2={x} y2={y} className="sky-cable" />
        ))}
        <line x1={pylonX} y1={deckY(pylonX)} x2={pylonX} y2={BASE + 8} className="sky-line" />

        {/* palm */}
        <path d="M398 196 C 400 170, 396 150, 402 128" className="sky-line" fill="none" />
        <path d="M402 128 c -14 -4 -22 2 -28 10 M402 128 c 12 -6 22 -2 28 6 M402 128 c -4 -12 -14 -16 -22 -16 M402 128 c 6 -12 16 -14 22 -12" className="sky-line" fill="none" />

        {/* water */}
        <line x1="0" y1={BASE} x2="1200" y2={BASE} className="sky-line" />
        {[60, 210, 470, 690, 860, 1100].map((x) => (
          <line key={x} x1={x} y1={BASE + 10} x2={x + 34} y2={BASE + 10} className="sky-cable" />
        ))}
        {[150, 540, 760, 990].map((x) => (
          <line key={x} x1={x} y1={BASE + 18} x2={x + 22} y2={BASE + 18} className="sky-cable" />
        ))}

        {/* the workflow */}
        <path d={flow} className="sky-flow" pathLength="1" />
        {NODES.map((n, i) => (
          <g key={n.label} className="sky-node" style={{ "--i": i }}>
            <rect x={n.x - 7} y={n.y - 7} width="14" height="14" rx="3.5" />
            <text x={n.x} y={n.y - 14} textAnchor="middle">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
