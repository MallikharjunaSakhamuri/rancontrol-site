/**
 * Three representative application areas. These are potential application scenarios,
 * not verified customer deployments. Photographs are project-supplied (see README for licences).
 */
export type UseCase = {
  slug: string;
  title: string;
  /** 20 to 35 words, used on the homepage. */
  summary: string;
  problem: string;
  value: string;
  considerations: string[];
  image: { base: string; alt: string };
};

export const useCases: UseCase[] = [
  {
    slug: "industrial-automation-robotics",
    title: "Industrial automation and robotics",
    summary:
      "Connected machines, industrial control systems, AGVs and AMRs depend on timely, consistent communication, often on a wireless network shared with video and data traffic.",
    problem:
      "Industrial control, connected machines and mobile robots such as AGVs and AMRs need consistent, low-latency communication. As devices move and load changes across the site, radio conditions vary, and late or lost packets can interrupt automated processes or halt fleets.",
    value:
      "Adaptive service protection can identify when latency-sensitive flows are at risk and adjust radio resources in time, instead of permanently reserving capacity for them.",
    considerations: ["Latency and deadline success", "Reliability", "Mobility between cells", "PRB allocation"],
    image: { base: "/images/photos/industrial-automation-robotics", alt: "Robotic assembly line in an automotive manufacturing plant" },
  },
  {
    slug: "private-5g-enterprise",
    title: "Private 5G and enterprise networks",
    summary:
      "Enterprise and campus networks carry applications with very different connectivity requirements, competing for the same radio resources.",
    problem:
      "A single private 5G network often serves control systems, sensors, video and business applications at once. Their requirements differ, yet they share radio resources, and small operations teams cannot retune the network for every change in conditions.",
    value:
      "Adaptive resource management and service differentiation can help maintain service levels for the applications that need them, while reducing reliance on static configuration.",
    considerations: ["SLA compliance", "Latency", "Throughput and goodput", "Resource utilisation"],
    image: { base: "/images/photos/private-5g-enterprise", alt: "Radio antennas mounted on the corner of an office building" },
  },
  {
    slug: "mixed-service-mobile",
    title: "Mixed-service mobile networks",
    summary:
      "Performance-critical applications must be balanced against conventional mobile broadband demand on shared cells and spectrum, as network conditions change through the day.",
    problem:
      "Mobile networks serve conventional broadband alongside latency-sensitive services. At busy times both compete for the same cells, and operators must either reserve capacity permanently or accept the risk of degrading the services that matter most.",
    value:
      "SLA-aware control can protect performance-critical services when conditions require it, while limiting the impact on other users and on overall network capacity.",
    considerations: ["UE-level and cell-level performance", "Latency", "PRB allocation", "Impact on other users"],
    image: { base: "/images/photos/mixed-service-mobile", alt: "Rooftop cellular mast with antennas above a city skyline" },
  },
];
