export interface TeamMember {
  name: string;
  role: string;
  focus: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Elena Vasquez",
    role: "Executive Director",
    focus: "AI Security Architecture",
  },
  {
    name: "Dr. Marcus Chen",
    role: "Head of Research",
    focus: "Adversarial Machine Learning",
  },
  {
    name: "Dr. Priya Sharma",
    role: "Lead Engineer",
    focus: "Defensive AI Systems",
  },
  {
    name: "Dr. James Okafor",
    role: "Research Scientist",
    focus: "Knowledge Base Security",
  },
  {
    name: "Dr. Lin Wei",
    role: "Research Scientist",
    focus: "LLM Robustness",
  },
  {
    name: "Dr. Sarah Kim",
    role: "Security Researcher",
    focus: "Phishing & Social Engineering",
  },
];

export const advisors: TeamMember[] = [
  {
    name: "Prof. David Richardson",
    role: "Advisory Board Chair",
    focus: "Cybersecurity Policy",
  },
  {
    name: "Prof. Aiko Tanaka",
    role: "Technical Advisor",
    focus: "Formal Verification",
  },
  {
    name: "Dr. Roberto Almeida",
    role: "Industry Advisor",
    focus: "Enterprise AI Security",
  },
];
