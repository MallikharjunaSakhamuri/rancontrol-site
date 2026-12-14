/** The RANControl intelligence loop (confirmed wording). */
export const loopStages = [
  { name: "Monitor", text: "Track network and service conditions." },
  { name: "Assess", text: "Identify performance-critical services at risk." },
  { name: "Decide", text: "Select an appropriate control action." },
  { name: "Act", text: "Adjust network resources through supported control mechanisms." },
  { name: "Learn", text: "Use observed outcomes to inform subsequent policy improvement." },
] as const;

export const learnNote =
  "Learning is controlled. Observed outcomes inform policy improvement, and an updated policy is evaluated before it is adopted; the controller does not change its live behaviour unchecked.";
