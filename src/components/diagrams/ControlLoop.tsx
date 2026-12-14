"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Activity, GitBranch, Pause, Play, SlidersHorizontal, TrendingUp, TriangleAlert } from "lucide-react";
import { asset } from "@/config/site";
import { learnNote, loopStages } from "@/content/loop";

/**
 * The RANControl five-stage intelligence loop: Monitor -> Assess -> Decide -> Act -> Learn -> Monitor.
 *
 * LoopProvider shares one state between the stage list and the diagram, so pointing at a stage in either
 * highlights it in both. A marker travels the loop slowly and the centre names the current stage; it can
 * be paused, and it stays still when the visitor prefers reduced motion (WCAG 2.2.2, 2.3.3).
 */

type Flow = "telemetry" | "decision" | "control" | "learning";

/** What travels along each connector: from stage i to stage i + 1. */
const segments: Flow[] = ["telemetry", "decision", "control", "learning", "learning"];

/** Colours chosen for at least 3:1 contrast on white (non-text contrast). */
const flowColour: Record<Flow, string> = {
  telemetry: "#0090A8",
  decision: "#1565FF",
  control: "#D96500",
  learning: "#0A2540",
};

export const flowLegend: { flow: Flow; label: string }[] = [
  { flow: "telemetry", label: "Network telemetry" },
  { flow: "decision", label: "Risk assessment and decision" },
  { flow: "control", label: "Control action" },
  { flow: "learning", label: "Learning from outcomes" },
];

const icons = [Activity, TriangleAlert, GitBranch, SlidersHorizontal, TrendingUp];
const N = loopStages.length;
const STEP = 360 / N;
const PERIOD_MS = 16000; // one full loop

const CX = 300;
const CY = 282;
const R = 180;
const NODE = 40;
const rad = (d: number) => (d * Math.PI) / 180;
const nodeAngle = (i: number) => -90 + i * STEP;
const pt = (deg: number, r = R) => [CX + r * Math.cos(rad(deg)), CY + r * Math.sin(rad(deg))] as const;

type LoopState = {
  shown: number | null;
  hover: number | null;
  setHover: (i: number | null) => void;
  playing: boolean;
  setPlaying: (p: boolean) => void;
  canAnimate: boolean;
  markerRef: React.RefObject<SVGGElement | null>;
  rootRef: React.RefObject<HTMLDivElement | null>;
};

const LoopContext = createContext<LoopState | null>(null);

function useLoop(): LoopState {
  const ctx = useContext(LoopContext);
  if (ctx) return ctx;
  // Used outside a provider: a static, non-interactive loop.
  return {
    shown: null,
    hover: null,
    setHover: () => {},
    playing: false,
    setPlaying: () => {},
    canAnimate: false,
    markerRef: { current: null },
    rootRef: { current: null },
  };
}

export function LoopProvider({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [cycle, setCycle] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);
  const [visible, setVisible] = useState(false);
  const markerRef = useRef<SVGGElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const elapsed = useRef(0);

  // Respect reduced motion: never start, and stop if the setting changes.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setCanAnimate(!mq.matches);
      setPlaying(!mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Only run while the diagram is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && canAnimate && visible && hover === null;

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    let current = -1;
    const tick = (now: number) => {
      elapsed.current = (elapsed.current + (now - last)) % PERIOD_MS;
      last = now;
      const deg = (elapsed.current / PERIOD_MS) * 360; // degrees travelled from Monitor
      const stage = Math.floor(deg / STEP) % N;
      if (stage !== current) {
        current = stage;
        setCycle(stage);
      }
      const m = markerRef.current;
      if (m) {
        const [x, y] = pt(-90 + deg);
        m.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
        m.setAttribute("fill", flowColour[segments[stage]]);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const shown = hover ?? (playing && canAnimate ? cycle : null);

  return (
    <LoopContext.Provider value={{ shown, hover, setHover, playing, setPlaying, canAnimate, markerRef, rootRef }}>
      <div ref={rootRef} className={className}>{children}</div>
    </LoopContext.Provider>
  );
}

export function LoopDiagram({ className = "" }: { className?: string }) {
  const { shown, setHover, playing, canAnimate, markerRef } = useLoop();
  const active = shown !== null ? loopStages[shown] : null;
  const animated = playing && canAnimate;

  return (
    <figure className={`relative ${className}`}>
      <LoopPauseButton />
      <svg viewBox="0 0 600 560" className="h-auto w-full" role="group" aria-labelledby="loop-title" aria-describedby="loop-desc">
        <title id="loop-title">The RANControl intelligence loop</title>
        <desc id="loop-desc">
          Five stages in a continuous clockwise loop around RANControl: Monitor, Assess, Decide, Act and Learn, then back to Monitor.
          Telemetry flows from Monitor to Assess, a decision is made between Assess and Decide, a control action follows Decide, and
          observed outcomes return through Learn to Monitor.
        </desc>
        <defs>
          {(Object.keys(flowColour) as Flow[]).map((f) => (
            <marker key={f} id={`loop-arrow-${f}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0L10 5L0 10z" fill={flowColour[f]} />
            </marker>
          ))}
        </defs>

        {/* track */}
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#EEF3F9" strokeWidth="10" />
        <circle cx={CX} cy={CY} r={R - 64} fill="none" stroke="#00B8D4" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 6" />

        {/* connectors, coloured by what they carry */}
        {segments.map((f, i) => {
          const gap = 16.5;
          const [sx, sy] = pt(nodeAngle(i) + gap);
          const [ex, ey] = pt(nodeAngle(i) + STEP - gap);
          const lit = shown === i;
          return (
            <path
              key={i}
              d={`M${sx.toFixed(1)} ${sy.toFixed(1)}A${R} ${R} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`}
              fill="none"
              stroke={flowColour[f]}
              strokeWidth={lit ? 3 : 2}
              strokeDasharray={f === "learning" ? "6 5" : undefined}
              strokeLinecap="round"
              markerEnd={`url(#loop-arrow-${f})`}
              style={{ transition: "stroke-width 200ms ease" }}
            />
          );
        })}

        {/* travelling marker (positioned by LoopProvider) */}
        <g ref={markerRef} transform={`translate(${CX} ${CY - R})`} fill={flowColour.telemetry} aria-hidden="true" style={{ display: animated ? undefined : "none" }}>
          <circle r="11" fillOpacity="0.16" />
          <circle r="5.5" stroke="#FFFFFF" strokeWidth="2" />
        </g>

        {/* centre */}
        <circle cx={CX} cy={CY} r="104" fill="#FFFFFF" stroke="#DCE4EF" strokeWidth="1.2" />
        <foreignObject x={CX - 92} y={CY - 92} width="184" height="184">
          <div className="flex h-full w-full flex-col items-center justify-center text-center" style={{ fontFamily: "Inter Variable, Inter, sans-serif" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/brand/rancontrol-logo-480.png")} alt="RANControl" width={136} height={45} className="h-auto w-[136px]" />
            {active ? (
              <div className="mt-2.5">
                <p className="text-[14px] font-medium text-muted sm:text-[12px]">Stage {shown! + 1} of {N}</p>
                <p className="font-display text-[22px] font-bold leading-tight sm:text-[19px]" style={{ color: active.name === "Act" ? "#B35500" : "#0A2540" }}>{active.name}</p>
                <p className="mx-auto mt-1 hidden max-w-[170px] text-[13px] leading-[1.35] text-body sm:block">{active.text}</p>
              </div>
            ) : (
              <div className="mt-2.5">
                <p className="text-[13.5px] text-muted">Intelligent control loop</p>
                <p className="mt-1 text-[12px] font-medium text-steel">Near-RT RIC xApp</p>
              </div>
            )}
          </div>
        </foreignObject>

        {/* stages */}
        {loopStages.map((s, i) => {
          const a = nodeAngle(i);
          const [x, y] = pt(a);
          const Icon = icons[i];
          const act = s.name === "Act";
          const on = shown === i;
          const accent = act ? "#D96500" : "#0A2540";
          const c = Math.cos(rad(a));
          const sn = Math.sin(rad(a));
          let lx = x, ly = y, anchor: "start" | "middle" | "end" = "middle";
          if (sn < -0.9) ly = y - NODE - 16;
          else if (sn > 0.5) ly = y + NODE + 30;
          else if (c > 0) { lx = x + NODE + 16; ly = y + 6; anchor = "start"; }
          else { lx = x - NODE - 16; ly = y + 6; anchor = "end"; }
          const [bx, by] = [x + NODE * 0.72, y - NODE * 0.72];
          return (
            <g
              key={s.name}
              tabIndex={0}
              role="button"
              className="cursor-pointer outline-none"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => setHover(i)}
            >
              <desc>{`Stage ${i + 1} of ${N}. ${s.text}`}</desc>
              {on && <circle cx={x} cy={y} r={NODE + 9} fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="6" />}
              <circle cx={x} cy={y} r={NODE} fill={on ? accent : "#FFFFFF"} stroke={accent} strokeWidth={act ? 2 : 1.5} style={{ transition: "fill 200ms ease" }} />
              <Icon x={x - 15} y={y - 15} width={30} height={30} color={on ? "#FFFFFF" : accent} strokeWidth={1.6} aria-hidden="true" />
              <circle cx={bx} cy={by} r="11.5" fill="#FFFFFF" stroke={accent} strokeWidth="1.3" />
              <text x={bx} y={by + 4.3} textAnchor="middle" fill={accent} fontFamily="Inter Variable, Inter, sans-serif" fontWeight="600" fontSize="12.5" aria-hidden="true">{i + 1}</text>
              <text x={lx} y={ly} textAnchor={anchor} fill={act ? "#B35500" : "#0A2540"} fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="700" fontSize="19">{s.name}</text>
            </g>
          );
        })}
      </svg>
      <LoopLegend />
    </figure>
  );
}

function LoopPauseButton() {
  const { playing, setPlaying, canAnimate } = useLoop();
  if (!canAnimate) return null;
  const label = playing ? "Pause animation" : "Play animation";
  return (
    <button
      type="button"
      onClick={() => setPlaying(!playing)}
      aria-label={label}
      title={label}
      className="absolute right-0 top-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_1px_2px_rgba(10,37,64,0.06)] transition-colors hover:border-ice hover:text-blue"
    >
      {playing ? <Pause aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" /> : <Play aria-hidden="true" className="ml-0.5 h-3.5 w-3.5" fill="currentColor" />}
    </button>
  );
}

function LoopLegend() {
  return (
    <figcaption className="mt-3 border-t border-line pt-4">
      <ul className="grid gap-x-6 gap-y-2 text-[0.84rem] text-muted sm:grid-cols-2">
        {flowLegend.map(({ flow, label }) => (
          <li key={flow} className="inline-flex items-center gap-2">
            <svg width="22" height="8" aria-hidden="true">
              <line x1="1" y1="4" x2="21" y2="4" stroke={flowColour[flow]} strokeWidth="2.2" strokeLinecap="round" strokeDasharray={flow === "learning" ? "4 3.5" : undefined} />
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </figcaption>
  );
}

/** Stage descriptions, as a compact list; also the text equivalent of the diagram. Linked to it on hover. */
export function LoopStages({ note = true }: { note?: boolean }) {
  const { shown, setHover } = useLoop();
  return (
    <div>
      <ol className="divide-y divide-line border-y border-line">
        {loopStages.map((s, i) => {
          const on = shown === i;
          return (
            <li
              key={s.name}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className={`grid grid-cols-[1.75rem_6rem_1fr] gap-2 px-2 py-3 text-[0.97rem] transition-colors duration-200 sm:grid-cols-[1.75rem_6.5rem_1fr] ${on ? "bg-sky" : ""}`}
            >
              <span className={`text-[0.85rem] font-semibold leading-7 ${on ? "text-blue" : "text-muted"}`}>{i + 1}</span>
              <span className={`font-display font-semibold ${s.name === "Act" ? "text-[#B35500]" : "text-ink"}`}>{s.name}</span>
              <span className="text-body">{s.text}</span>
            </li>
          );
        })}
      </ol>
      {note && <p className="mt-4 text-[0.9rem] text-muted">{learnNote}</p>}
    </div>
  );
}
