import { asset } from "@/config/site";
import { learnNote, loopStages } from "@/content/loop";

/** The project's own control-loop illustration, framed, with an accessible text equivalent. */
export function LoopFigure({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="rounded-[10px] border border-line bg-white p-4 sm:p-6">
        <img
          src={asset("/images/rancontrol-control-loop.png")}
          width={589}
          height={656}
          loading="lazy"
          decoding="async"
          alt="The RANControl reinforcement learning control loop: Monitor (track network and service conditions), Assess (identify critical services at risk), Decide (choose the best control action), Act (adjust network resources automatically) and Learn (improve future decisions from outcomes), returning to Monitor."
          className="mx-auto h-auto w-full max-w-[520px]"
        />
      </div>
    </figure>
  );
}

/** Stage list and the controlled-learning note, shown beside the figure. */
export function LoopStages() {
  return (
    <div>
      <ol className="border-t border-line">
        {loopStages.map((s, i) => (
          <li key={s.name} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-line py-4">
            <span className="font-display text-[0.95rem] font-semibold text-steel">{i + 1}</span>
            <p><span className="font-display font-semibold text-ink">{s.name}.</span> <span className="text-body">{s.text}</span></p>
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-[8px] bg-sky px-5 py-4 text-[0.95rem] text-body">{learnNote}</p>
    </div>
  );
}

/** Figure and stages together (used on the Technology page). */
export function ControlLoop() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <LoopFigure />
      <LoopStages />
    </div>
  );
}
