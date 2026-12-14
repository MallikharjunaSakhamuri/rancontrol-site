/**
 * Background pattern for dark bands: a faint hexagonal cell grid, the conventional
 * representation of radio cell coverage. Decorative only (aria-hidden).
 * A few cells carry a slightly stronger fill to suggest coverage areas.
 */
const R = 34;
const W = Math.sqrt(3) * R;

function hex(cx: number, cy: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = ((60 * i - 90) * Math.PI) / 180;
    return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

const cells: { x: number; y: number; k: string }[] = [];
for (let row = 0; row < 12; row++) {
  for (let col = 0; col < 16; col++) {
    cells.push({ x: col * W + (row % 2 ? W / 2 : 0), y: row * R * 1.5, k: `${row}-${col}` });
  }
}
const emphasised = new Set(["3-9", "4-9", "4-10", "5-10", "6-11", "3-12", "7-8"]);

export function CellPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox={`0 0 ${15 * W} ${11 * R * 1.5}`}
      preserveAspectRatio="xMaxYMid slice"
    >
      {cells.map((c) => (
        <polygon
          key={c.k}
          points={hex(c.x, c.y)}
          fill={emphasised.has(c.k) ? "#FFFFFF" : "none"}
          fillOpacity={emphasised.has(c.k) ? 0.045 : 0}
          stroke="#FFFFFF"
          strokeOpacity={0.09}
          strokeWidth={1}
        />
      ))}
    </svg>
  );
}
