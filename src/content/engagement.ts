import type { EnquiryKey } from "@/config/site";

/**
 * Partner groups (Partnerships page). Texts from the V2 brief; starting points are the approved
 * collaboration areas from the confirmed requirements, grouped by audience.
 */
export const partnerGroups = [
  {
    name: "Network operators",
    text: "Explore and evaluate service assurance challenges and adaptive resource management in your network.",
    areas: ["Technical feasibility assessment", "Industry-led use-case validation", "Potential pilot projects"],
    enquiry: "partnership",
  },
  {
    name: "RAN and RIC technology providers",
    text: "Explore xApp integration, the required E2 service models, technical feasibility and interoperability evaluation.",
    areas: ["xApp integration", "Interoperability evaluation", "Joint technology demonstrations"],
    enquiry: "integration",
  },
  {
    name: "System integrators and private network providers",
    text: "Explore industry-specific applications, collaborative validation and potential pilot opportunities.",
    areas: ["Industry-led use-case validation", "Joint technology demonstrations", "Commercial partnerships"],
    enquiry: "use-case",
  },
] as const satisfies readonly { name: string; text: string; areas: readonly string[]; enquiry: EnquiryKey }[];

/** Engagement topics, from the approved one-pager ("We would love to hear from you"). */
export const engagementTopics = [
  "Technical requirements",
  "O-RAN and RIC integration",
  "MVP evaluation",
  "Testbed validation",
  "Realistic RAN scenarios",
  "Pilot opportunities",
] as const;

/** Engagement pathway (Partnerships page): Discuss -> Evaluate -> Collaborate (V2 brief). */
export const pathway = [
  {
    name: "Discuss",
    text: "Understand your network requirements.",
    involves: ["Your network, services and performance requirements", "Where service assurance is difficult today"],
    outcome: "A shared view of whether a technical evaluation is worthwhile.",
  },
  {
    name: "Evaluate",
    text: "Assess technical fit and integration feasibility.",
    involves: ["The required E2 service models, measurements and control capabilities", "Realistic RAN scenarios and evaluation criteria"],
    outcome: "A clear view of technical fit and integration requirements.",
  },
  {
    name: "Collaborate",
    text: "Explore joint validation and potential pilot opportunities.",
    involves: ["Testbed validation and joint demonstrations", "Potential pilots, where appropriate"],
    outcome: "An agreed route to validation in practice.",
  },
] as const;

/**
 * Evaluation criteria, from the approved one-pager ("What should an operator be able to see?").
 * Presented as what is evaluated, never as results.
 */
export const evaluationFocus = [
  { title: "Service-level compliance", text: "SLA compliance and deadline-success rate." },
  { title: "Latency under stress", text: "Tail latency and latency violations under network stress." },
  { title: "Reliability", text: "Service reliability and recovery from degradation." },
  { title: "Impact on the network", text: "Stable, explainable control with limited impact on other users and network capacity." },
] as const;

/**
 * Development direction (About page). Only the first stage is described as in progress, from the
 * approved one-pager. No dates, readiness levels, pilots or results are claimed.
 */
export const developmentPath = [
  { name: "Experimental validation", status: "current", text: "Proof-of-concept closed-loop environment established." },
  { name: "Integration assessment", status: "next", text: "O-RAN-based integration with RIC platforms and RAN nodes." },
  { name: "Industry validation", status: "next", text: "Use cases and requirements validated with industry partners." },
  { name: "Demonstration", status: "next", text: "Demonstrations in representative environments." },
  { name: "Potential pilots", status: "next", text: "Pilots with partners, where appropriate." },
] as const;
