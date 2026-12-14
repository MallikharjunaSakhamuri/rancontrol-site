import type { ReactNode } from "react";

type Tone = "white" | "mist" | "navy";

const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-mist",
  navy: "bg-navy text-onnavy on-navy",
};

export function Section({
  id,
  tone = "white",
  className = "",
  children,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section ${tones[tone]} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  intro,
  onNavy = false,
  className = "",
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  onNavy?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-[46rem] ${className}`}>
      <h2 id={id} className={`h2 ${onNavy ? "text-white" : ""}`}>{title}</h2>
      {intro && <div className={`lead mt-5 ${onNavy ? "text-onnavy" : "text-body"}`}>{intro}</div>}
    </div>
  );
}
