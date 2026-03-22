export interface Project {
  id: string;
  name: string;
  description: string;
  status: "Active" | "Beta" | "Planning" | "Completed";
  tags: string[];
  contributors: number;
  github: string;
}

export const projects: Project[] = [
  {
    id: "1",
    name: "sentinel",
    description: "Real-time adversarial input detection and filtering engine for production LLM deployments. Provides sub-millisecond classification of malicious prompts with configurable defense policies.",
    status: "Active",
    tags: ["Python", "Rust", "LLM Security"],
    contributors: 34,
    github: "#",
  },
  {
    id: "2",
    name: "aegis-framework",
    description: "Comprehensive security testing framework for AI systems. Automated red-teaming, vulnerability scanning, and compliance verification against OWASP ML Top 10.",
    status: "Active",
    tags: ["Python", "TypeScript", "Security Testing"],
    contributors: 21,
    github: "#",
  },
  {
    id: "3",
    name: "veritas",
    description: "Knowledge base integrity verification system. Continuous monitoring and validation of training data pipelines to detect poisoning, drift, and unauthorized modifications.",
    status: "Beta",
    tags: ["Go", "Python", "Data Integrity"],
    contributors: 12,
    github: "#",
  },
  {
    id: "4",
    name: "phishguard-ai",
    description: "Next-generation phishing detection engine leveraging behavioral analysis and linguistic fingerprinting to identify AI-generated phishing attempts across email, SMS, and web.",
    status: "Active",
    tags: ["Python", "ML", "NLP"],
    contributors: 18,
    github: "#",
  },
  {
    id: "5",
    name: "threat-canvas",
    description: "Interactive threat modeling platform specifically designed for AI and ML systems. Visual attack surface mapping with automated mitigation recommendations.",
    status: "Planning",
    tags: ["TypeScript", "React", "Threat Modeling"],
    contributors: 8,
    github: "#",
  },
  {
    id: "6",
    name: "model-armor",
    description: "Runtime protection layer for deployed ML models. Monitors inference requests for adversarial patterns and provides automatic circuit-breaking and fallback mechanisms.",
    status: "Beta",
    tags: ["Rust", "Python", "MLOps"],
    contributors: 15,
    github: "#",
  },
];
