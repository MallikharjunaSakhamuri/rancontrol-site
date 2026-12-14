import { learnNote, loopStages } from "@/content/loop";

/**
 * The RANControl intelligence loop as a plain sequence with a return path:
 * five stages in a row on wide screens, a vertical list on small screens.
 */
export function ControlLoop() {
  return (
    <div>
      <ol className="grid border-t-2 border-navy md:grid-cols-5">
        {loopStages.map((s, i) => (
          <li key={s.name} className="border-b border-line py-6 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0">
            <p className="font-display text-sm font-semibold text-muted">{i + 1}</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-ink">{s.name}</h3>
            <p className="mt-2 text-[0.97rem] text-body">{s.text}</p>
          </li>
        ))}
      </ol>
      {/* return path: Learn feeds back into Monitor */}
      <div aria-hidden="true" className="relative mx-[10%] hidden h-8 rounded-b-md border-x border-b border-slate md:block">
        <span className="absolute -left-[5px] -top-[2px] h-0 w-0 border-x-[5px] border-b-[8px] border-x-transparent border-b-slate" />
      </div>
      <p className="mt-3 text-center text-[0.95rem] text-muted">The cycle repeats: observed outcomes return to monitoring.</p>
      <p className="mx-auto mt-6 max-w-[62ch] text-center text-[0.95rem] text-muted">{learnNote}</p>
    </div>
  );
}
