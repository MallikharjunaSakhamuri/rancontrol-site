import { ArrowDown, ArrowUp } from "lucide-react";
import { asset } from "@/config/site";

/**
 * Open RAN placement of RANControl, built in HTML/CSS so that it reflows on small screens.
 * Based on the O-RAN reference architecture; not a statement of completed integration.
 */
export function ArchitectureDiagram({ compact = false }: { compact?: boolean }) {
  const box = "rounded-[6px] border border-line bg-white px-4 py-3";
  return (
    <figure aria-labelledby="arch-cap">
      <div className="rounded-[8px] border border-line bg-mist p-4 sm:p-6">
        <div className={`${box} border-dashed`}>
          <p className="font-display font-semibold text-ink">Service Management and Orchestration (SMO)</p>
          <p className="mt-0.5 text-[0.9rem] text-muted">Non-RT RIC: policy and longer-term optimisation</p>
        </div>

        <p className="py-2 text-center text-[0.85rem] text-muted">A1 and O1 interfaces</p>

        <div className="rounded-[6px] border border-navy bg-white p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display font-semibold text-ink">Near-RT RIC</p>
            <p className="text-[0.85rem] text-muted">Control loops of 10 ms to 1 s</p>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <div className="rounded-[6px] border-2 border-navy p-4">
              <img src={asset("/brand/rancontrol-logo-480.png")} width={480} height={160} alt="RANControl" className="h-9 w-auto" />
              <p className="mt-2 text-[0.92rem] text-body">xApp: monitors service conditions, assesses degradation risk and selects bounded control actions.</p>
            </div>
            <div className="grid gap-3 text-[0.88rem] text-muted">
              <div className="rounded-[6px] border border-dashed border-line px-3 py-2">Other xApps</div>
              <div className="rounded-[6px] border border-line px-3 py-2">Platform services: E2 termination, messaging, shared data</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 py-3 text-[0.88rem]">
          <div className="flex items-start gap-2 px-1">
            <ArrowUp aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-navy" strokeWidth={2.25} />
            <p><span className="font-semibold text-ink">E2 telemetry</span><span className="block text-muted">KPI and measurement reports{compact ? "" : " (for example E2SM-KPM)"}</span></p>
          </div>
          <div className="flex items-start gap-2 px-1">
            <ArrowDown aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-navy" strokeWidth={2.25} />
            <p><span className="font-semibold text-ink">E2 control actions</span><span className="block text-muted">Through supported mechanisms{compact ? "" : " (for example E2SM-RC)"}</span></p>
          </div>
        </div>

        <div className={box}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display font-semibold text-ink">E2 nodes</p>
            <p className="text-[0.85rem] text-muted">From any vendor that supports E2</p>
          </div>
          <p className="mt-1 text-[0.92rem] text-body">O-CU-CP, O-CU-UP and O-DU, with O-RUs connected over Open Fronthaul</p>
        </div>

        <p className="py-2 text-center text-[0.85rem] text-muted">Radio access</p>

        <div className={box}>
          <p className="font-display font-semibold text-ink">Connected devices and applications</p>
          <p className="mt-0.5 text-[0.92rem] text-body">Performance-critical services sharing radio resources with other user traffic</p>
        </div>
      </div>
      <figcaption id="arch-cap" className="mt-3 text-[0.85rem] text-muted">
        Based on the O-RAN reference architecture. It does not represent certified interoperability or a completed commercial integration.
      </figcaption>
    </figure>
  );
}
