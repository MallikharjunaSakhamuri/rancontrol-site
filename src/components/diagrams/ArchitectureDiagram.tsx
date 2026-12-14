import { ArrowDown, ArrowUp } from "lucide-react";
import { asset } from "@/config/site";

/**
 * Open RAN placement of RANControl (HTML/CSS so that it reflows on small screens).
 * Based on the O-RAN reference architecture; not a statement of completed integration.
 * Telemetry (cyan) and control actions (orange) are shown as distinct flows.
 */
export function ArchitectureDiagram() {
  const box = "rounded-[6px] border border-line bg-white px-4 py-3";
  return (
    <figure aria-labelledby="arch-cap">
      <div className="rounded-[10px] border border-line bg-mist p-4 sm:p-5">
        <div className={`${box} border-dashed`}>
          <p className="font-display font-semibold text-ink">SMO and Non-RT RIC</p>
          <p className="mt-0.5 text-[0.9rem] text-muted">Policy and longer-term optimisation (context)</p>
        </div>

        <p className="py-1.5 text-center font-mono text-[0.78rem] text-muted">A1 / O1</p>

        <div className="rounded-[6px] border border-navy bg-white p-4">
          <p className="font-display font-semibold text-ink">Near-RT RIC</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[6px] border-2 border-navy p-4">
              <img src={asset("/brand/rancontrol-logo-480.png")} width={480} height={160} alt="RANControl" className="h-8 w-auto" />
              <p className="mt-2 text-[0.9rem] text-body">xApp: assesses service risk and selects bounded control actions.</p>
            </div>
            <div className="grid content-start gap-2 text-[0.86rem] text-muted">
              <div className="rounded-[6px] border border-dashed border-line px-3 py-2">Other xApps</div>
              <div className="rounded-[6px] border border-line px-3 py-2">Platform services</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 py-3 text-[0.86rem]">
          <div className="flex items-start gap-2 border-l-2 border-cyan pl-3">
            <ArrowUp aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#007A8C]" strokeWidth={2.25} />
            <p><span className="font-semibold text-ink">Telemetry over E2</span><span className="block text-muted">Measurements, e.g. E2SM-KPM</span></p>
          </div>
          <div className="flex items-start gap-2 border-l-2 border-orange pl-3">
            <ArrowDown aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B35500]" strokeWidth={2.25} />
            <p><span className="font-semibold text-ink">Control actions over E2</span><span className="block text-muted">Supported mechanisms, e.g. E2SM-RC</span></p>
          </div>
        </div>

        <div className={box}>
          <p className="font-display font-semibold text-ink">E2 nodes (O-CU, O-DU)</p>
          <p className="mt-0.5 text-[0.9rem] text-body">E2-enabled RAN nodes supporting the required service models, measurements and control capabilities.</p>
        </div>

        <p className="py-1.5 text-center font-mono text-[0.78rem] text-muted">Radio access</p>

        <div className={box}>
          <p className="font-display font-semibold text-ink">User equipment and applications</p>
          <p className="mt-0.5 text-[0.9rem] text-body">Performance-critical services sharing radio resources with other traffic.</p>
        </div>
      </div>
      <figcaption id="arch-cap" className="mt-3 text-[0.85rem] text-muted">
        Based on the O-RAN reference architecture. Not a statement of certified interoperability or completed commercial integration.
      </figcaption>
    </figure>
  );
}
