import type { EnquiryKey } from "@/config/site";

/** Partner groups (Partnerships page). */
export const partnerGroups = [
  {
    name: "Network operators",
    text: "Explore and evaluate service assurance challenges and adaptive resource management in your network.",
    enquiry: "partnership",
  },
  {
    name: "RAN and RIC technology providers",
    text: "Explore xApp integration, the required E2 service models, technical feasibility and interoperability evaluation.",
    enquiry: "integration",
  },
  {
    name: "System integrators and private network providers",
    text: "Explore industry-specific applications, collaborative validation and potential pilot opportunities.",
    enquiry: "use-case",
  },
] as const satisfies readonly { name: string; text: string; enquiry: EnquiryKey }[];

/** Engagement pathway (Partnerships page). */
export const pathway = [
  { name: "Discuss", text: "Understand your network requirements." },
  { name: "Evaluate", text: "Assess technical fit and integration feasibility." },
  { name: "Collaborate", text: "Explore joint validation and potential pilot opportunities." },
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
