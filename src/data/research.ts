export interface ResearchPaper {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  date: string;
  tags: string[];
  type: "Paper" | "Report" | "Framework" | "Tool";
}

export const researchPapers: ResearchPaper[] = [
  {
    id: "1",
    title: "Adversarial Robustness in Large Language Models: A Systematic Defense Framework",
    abstract: "We present a comprehensive framework for evaluating and improving adversarial robustness in large language models, introducing novel defense mechanisms against prompt injection, jailbreaking, and data poisoning attacks.",
    authors: ["Dr. Elena Vasquez", "Dr. Marcus Chen", "Dr. Priya Sharma"],
    date: "2026-03-15",
    tags: ["Adversarial Machine Learning", "Prompt Injection"],
    type: "Paper",
  },
  {
    id: "2",
    title: "Knowledge Base Poisoning Detection via Semantic Integrity Verification",
    abstract: "This paper introduces a real-time detection system for knowledge base poisoning attacks that leverages semantic integrity verification to identify and neutralize corrupted training data before model ingestion.",
    authors: ["Dr. James Okafor", "Dr. Lin Wei"],
    date: "2026-02-28",
    tags: ["Knowledge Base Poisoning", "Adversarial Machine Learning"],
    type: "Paper",
  },
  {
    id: "3",
    title: "Defensive AI Toolkit: Open Source Tools for AI System Hardening",
    abstract: "An open source toolkit providing automated security assessment, threat modeling, and hardening capabilities for production AI systems. Includes modules for input validation, output filtering, and runtime anomaly detection.",
    authors: ["CAIF Engineering Team"],
    date: "2026-02-10",
    tags: ["Adversarial Machine Learning", "Phishing Mitigation"],
    type: "Tool",
  },
  {
    id: "4",
    title: "Phishing Detection in the Age of Generative AI: New Attack Vectors and Mitigations",
    abstract: "An analysis of how generative AI has transformed phishing attack sophistication, along with novel detection methodologies that leverage behavioral analysis and linguistic fingerprinting to identify AI-generated phishing content.",
    authors: ["Dr. Sarah Kim", "Dr. Roberto Almeida", "Dr. Yuki Tanaka"],
    date: "2026-01-20",
    tags: ["Phishing Mitigation", "Adversarial Machine Learning"],
    type: "Report",
  },
  {
    id: "5",
    title: "Secure-by-Design Architecture Patterns for AI-Integrated Systems",
    abstract: "A reference architecture guide establishing design patterns for building AI systems with security embedded at every layer, from data ingestion to model serving, with formal verification methods for security properties.",
    authors: ["Dr. Elena Vasquez", "Dr. Ahmad Hassan"],
    date: "2026-01-05",
    tags: ["Adversarial Machine Learning"],
    type: "Framework",
  },
  {
    id: "6",
    title: "Prompt Injection Taxonomy and Countermeasure Analysis",
    abstract: "A comprehensive taxonomy of prompt injection attacks across different LLM architectures, paired with an evaluation of existing countermeasures and a proposed multi-layered defense strategy.",
    authors: ["Dr. Marcus Chen", "Dr. Priya Sharma", "Dr. Lin Wei"],
    date: "2025-12-18",
    tags: ["Prompt Injection", "Adversarial Machine Learning"],
    type: "Paper",
  },
];

export const allTags = [
  "Prompt Injection",
  "Knowledge Base Poisoning",
  "Adversarial Machine Learning",
  "Phishing Mitigation",
];
