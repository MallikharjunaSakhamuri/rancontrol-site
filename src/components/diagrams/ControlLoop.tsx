import { Activity, GitBranch, SlidersHorizontal, TrendingUp, TriangleAlert } from "lucide-react";
import { asset } from "@/config/site";
import { learnNote, loopStages } from "@/content/loop";

/**
 * The RANControl five-stage loop as a native SVG (redrawn from the project's loop diagram):
 * Monitor -> Assess -> Decide -> Act -> Learn -> Monitor, clockwise, with the logo at the centre.
 * Stage descriptions are given as text beside the diagram (LoopStages), so the SVG stays legible at 450 to 550 px.
 */
const icons = [Activity, TriangleAlert, GitBranch, SlidersHorizontal, TrendingUp];
const CX = 280;
const CY = 262;
const R = 172;
const NODE = 37;
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (deg: number, r = R) => [CX + r * Math.cos(rad(deg)), CY + r * Math.sin(rad(deg))] as const;

export function LoopDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 530" className={`h-auto w-full ${className}`} role="img" aria-labelledby="loop-title loop-desc">
      <title id="loop-title">The RANControl intelligence loop</title>
      <desc id="loop-desc">
        Five stages in a continuous clockwise loop around RANControl: Monitor, Assess, Decide, Act and Learn, then back to Monitor.
      </desc>
      <defs>
        <marker id="loop-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#1565FF" />
        </marker>
      </defs>

      {/* inner reference ring */}
      <circle cx={CX} cy={CY} r={R - 58} fill="none" stroke="#00B8D4" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="2 6" />

      {/* clockwise connectors between stages */}
      {loopStages.map((_, i) => {
        const a = -90 + i * 72;
        const gap = 17;
        const [sx, sy] = pt(a + gap);
        const [ex, ey] = pt(a + 72 - gap);
        return (
          <path key={i} d={`M${sx.toFixed(1)} ${sy.toFixed(1)}A${R} ${R} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`} fill="none" stroke="#1565FF" strokeWidth="1.7" markerEnd="url(#loop-arrow)" />
        );
      })}

      {/* centre */}
      <circle cx={CX} cy={CY} r="98" fill="#FFFFFF" stroke="#DCE4EF" strokeWidth="1.2" />
      <image href={asset("/brand/rancontrol-logo-480.png")} x={CX - 78} y={CY - 44} width="156" height="52" />
      <text x={CX} y={CY + 30} textAnchor="middle" fill="#51607A" fontFamily="Inter Variable, Inter, sans-serif" fontSize="14">Intelligent control loop</text>

      {/* stages */}
      {loopStages.map((s, i) => {
        const a = -90 + i * 72;
        const [x, y] = pt(a);
        const Icon = icons[i];
        const act = s.name === "Act";
        const c = Math.cos(rad(a));
        const sn = Math.sin(rad(a));
        let lx = x, ly = y, anchor: "start" | "middle" | "end" = "middle";
        if (sn < -0.9) { ly = y - NODE - 14; }                     // top
        else if (sn > 0.5) { ly = y + NODE + 28; }                 // bottom
        else if (c > 0) { lx = x + NODE + 14; ly = y + 6; anchor = "start"; }
        else { lx = x - NODE - 14; ly = y + 6; anchor = "end"; }
        return (
          <g key={s.name}>
            <circle cx={x} cy={y} r={NODE} fill="#FFFFFF" stroke={act ? "#FF7A00" : "#0A2540"} strokeWidth={act ? 2 : 1.4} />
            <Icon x={x - 14} y={y - 14} width={28} height={28} color={act ? "#D96500" : "#0A2540"} strokeWidth={1.6} aria-hidden="true" />
            <text x={lx} y={ly} textAnchor={anchor} fill="#0A2540" fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="700" fontSize="18">{s.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Stage descriptions, as a compact list; also the accessible text equivalent of the diagram. */
export function LoopStages({ note = true }: { note?: boolean }) {
  return (
    <div>
      <ol className="divide-y divide-line border-y border-line">
        {loopStages.map((s, i) => (
          <li key={s.name} className="grid grid-cols-[1.75rem_6rem_1fr] gap-2 py-3 text-[0.97rem] sm:grid-cols-[1.75rem_6.5rem_1fr]">
            <span className="font-mono text-[0.85rem] leading-7 text-muted">{i + 1}</span>
            <span className={`font-display font-semibold ${s.name === "Act" ? "text-[#B35500]" : "text-ink"}`}>{s.name}</span>
            <span className="text-body">{s.text}</span>
          </li>
        ))}
      </ol>
      {note && <p className="mt-4 text-[0.9rem] text-muted">{learnNote}</p>}
    </div>
  );
}
