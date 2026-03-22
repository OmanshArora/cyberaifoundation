import { ShieldCheck, Cpu, Target } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    description:
      "Frameworks and methodologies for building AI systems with security embedded at every layer, from data ingestion to model deployment.",
  },
  {
    icon: Cpu,
    title: "Defensive Innovation",
    description:
      "Research exploring AI-driven defensive technologies that anticipate, detect, and neutralize emerging threats to intelligent systems.",
  },
  {
    icon: Target,
    title: "Adversarial Resilience",
    description:
      "Strategies for anticipating and mitigating attacks on AI systems, including adversarial inputs, data poisoning, and model extraction.",
  },
];

export default function EcosystemGrid() {
  return (
    <section className="py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our Ecosystem
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Three interconnected pillars that form the foundation of our
            research and engineering initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-lg border border-border bg-surface/50 p-8 transition-all hover:border-accent/30 hover:bg-surface"
            >
              <div className="mb-6 inline-flex rounded-lg bg-accent/10 p-3">
                <pillar.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{pillar.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
