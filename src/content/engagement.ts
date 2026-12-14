import type { EnquiryKey } from "@/config/site";

/** Partner categories and the value of collaboration (confirmed wording). */
export const partnerTypes = [
  { name: "Network operators", value: "Explore adaptive service assurance and intelligent network resource management.", enquiry: "partnership" },
  { name: "RIC platform providers", value: "Explore the integration and evaluation of intelligent xApp capabilities.", enquiry: "integration" },
  { name: "RAN equipment vendors", value: "Explore software-based network intelligence that complements existing infrastructure.", enquiry: "integration" },
  { name: "System integrators", value: "Explore differentiated solutions for enterprise and private wireless networks.", enquiry: "partnership" },
  { name: "Industrial technology providers", value: "Investigate adaptive connectivity solutions for performance-critical applications.", enquiry: "use-case" },
] as const satisfies readonly { name: string; value: string; enquiry: EnquiryKey }[];

export const partnerAreas = [
  "Technical feasibility assessment",
  "xApp integration",
  "Interoperability evaluation",
  "Joint technology demonstrations",
  "Industry-led use-case validation",
  "Potential pilot projects",
  "Commercial partnerships",
] as const;

/**
 * Development direction. Only the first stage is described as in progress (from the approved
 * one-pager). No dates, readiness levels, pilots or results are claimed.
 */
export const developmentPath = [
  { name: "Experimental validation", status: "current", text: "A proof-of-concept closed-loop environment has been established; evaluation is progressing towards broader network scenarios." },
  { name: "Integration assessment", status: "next", text: "Assessing O-RAN-based integration with RIC platforms and E2-enabled RAN nodes." },
  { name: "Industry-led use-case validation", status: "next", text: "Validating requirements and scenarios with industry partners." },
  { name: "Relevant-environment demonstrations", status: "next", text: "Demonstrations in environments representative of real deployments." },
  { name: "Potential pilot projects", status: "next", text: "Pilots with partners, where appropriate." },
] as const;
