/**
 * Potential application scenarios. None of these is an existing or validated deployment.
 *
 * Photography: add a licensed photograph to /public/images/use-cases/, then set `image`
 * (path, alt text and credit/licence). Scenarios without an image render text only, so no
 * unfinished placeholder is ever shown to visitors. Record every source in README.md.
 */
export type UseCase = {
  slug: string;
  title: string;
  summary: string;
  environment: string;
  challenge: string;
  consequences: string;
  help: string;
  considerations: string[];
  image?: { src: string; alt: string; credit: string };
};

export const useCases: UseCase[] = [
  {
    slug: "smart-manufacturing",
    title: "Smart manufacturing",
    summary: "Connected production lines where machine, sensor and video traffic share one wireless network.",
    environment: "Factories using private wireless connectivity for connected machines, sensors, quality inspection cameras and production data.",
    challenge: "Time-sensitive production traffic competes with high-volume data such as video inspection and analytics uploads, and the mix changes with shifts, product changes and production states.",
    consequences: "Delayed or lost control and sensing data can disrupt synchronised processes, reduce quality or slow production.",
    help: "Adaptive control can protect the time-sensitive flows when contention rises, while allowing high-volume traffic to use capacity that would otherwise be held in reserve.",
    considerations: ["End-to-end latency", "Reliability", "Throughput of high-volume traffic", "Radio resource utilisation"],
  },
  {
    slug: "industrial-automation",
    title: "Industrial automation",
    summary: "Automated processes that depend on timely, consistent communication.",
    environment: "Process plants and automated facilities where controllers, actuators and monitoring systems communicate over wireless links.",
    challenge: "Automation traffic needs consistent latency, yet radio conditions and load vary over time and across the site.",
    consequences: "Missed communication deadlines can trigger protective stops, interrupt automated sequences or require manual intervention.",
    help: "By assessing risk before deadlines are missed, adaptive control can act early instead of after an interruption has already occurred.",
    considerations: ["Deadline success", "Latency variation", "Reliability", "Cell-level load"],
  },
  {
    slug: "private-5g",
    title: "Private 5G networks",
    summary: "Dedicated networks that must meet service levels for very different applications.",
    environment: "Enterprise, campus and industrial private 5G networks operated by the site owner, a systems integrator or a neutral host.",
    challenge: "One private network often serves applications with very different requirements, and small operations teams cannot retune it by hand for every change in conditions.",
    consequences: "Missed service levels weaken the business case for the private network and for the applications that depend on it.",
    help: "Adaptive control can support service-level commitments while reducing reliance on static configuration and permanent over-provisioning.",
    considerations: ["SLA compliance", "Latency", "Goodput", "PRB allocation"],
  },
  {
    slug: "robotics",
    title: "Robotics and autonomous systems",
    summary: "Mobile robots whose radio conditions change as they move around a site.",
    environment: "Warehouses, logistics facilities and production floors with autonomous mobile robots, automated guided vehicles and remotely supervised machines.",
    challenge: "As devices move, signal quality and cell load change, while coordination and supervision traffic still needs consistent latency.",
    consequences: "Degraded connectivity can slow or halt fleets and reduce the throughput of operations.",
    help: "Combining device-level radio measurements with service performance allows emerging risk to be identified for moving devices, so that resources can be adjusted before targets are missed.",
    considerations: ["UE-level latency", "RSRP and RSRQ", "Mobility between cells", "Reliability"],
  },
  {
    slug: "mixed-service",
    title: "Mixed-service mobile networks",
    summary: "Latency-sensitive services alongside conventional mobile broadband.",
    environment: "Mobile networks serving conventional broadband together with latency-sensitive enterprise or application traffic.",
    challenge: "Applications with strict requirements compete with high-volume traffic for the same cells and spectrum, especially at busy times.",
    consequences: "Operators either reserve capacity permanently, at a cost to all other users, or risk degrading the services that matter most.",
    help: "SLA-aware resource allocation can balance protection of latency-sensitive services against resource cost and the experience of other users.",
    considerations: ["UE-level and cell-level performance", "Throughput", "PRB allocation", "Impact on other users"],
  },
  {
    slug: "performance-critical",
    title: "Performance-critical wireless applications",
    summary: "Latency-sensitive communications that must stay responsive when the network is busy.",
    environment: "Networks carrying latency-sensitive communications, such as remote operation, real-time monitoring and operational communications.",
    challenge: "Demand can rise sharply and unpredictably, often at the moments when predictable performance matters most.",
    consequences: "Delayed communications can disrupt operations and the decisions that depend on them.",
    help: "A proactive approach is intended to protect prioritised services as load grows, within the control mechanisms and policies set by the network operator.",
    considerations: ["Latency", "Reliability", "Recovery from degradation", "Cell load"],
  },
];
