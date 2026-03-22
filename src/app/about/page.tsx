import {
  Cpu,
  ShieldCheck,
  Globe,
  Scale,
  User,
} from "lucide-react";
import { teamMembers, advisors } from "@/data/team";

const principles = [
  {
    icon: Cpu,
    title: "Engineering First",
    description:
      "Real systems and research take priority over promotional content. We build working infrastructure, not slide decks.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Architecture",
    description:
      "Security must be embedded in AI system design rather than bolted on afterward. We advocate for secure-by-default systems.",
  },
  {
    icon: Globe,
    title: "Open Collaboration",
    description:
      "We support open participation from researchers and practitioners worldwide. Knowledge shared is knowledge multiplied.",
  },
  {
    icon: Scale,
    title: "Responsible AI Development",
    description:
      "AI technologies must be developed with transparency, accountability, and resilience. Ethics is not optional.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Mission */}
        <section className="mb-24">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            About the Foundation
          </h1>
          <div className="max-w-3xl">
            <p className="text-lg text-muted leading-relaxed mb-4">
              The Cyber AI Foundation is a research and engineering initiative
              dedicated to advancing the security, safety, and resilience of AI
              systems worldwide.
            </p>
            <p className="text-lg text-muted leading-relaxed">
              We bring together researchers, engineers, and defenders from across
              the globe to build open infrastructure, publish defensible
              research, and create the tools needed to secure intelligent systems
              against adversarial threats.
            </p>
          </div>
        </section>

        {/* Principles */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold mb-8">Our Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-lg border border-border bg-surface/30 p-8 transition-all hover:border-accent/30"
              >
                <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                  <principle.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  {principle.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold mb-8">Core Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-lg border border-border bg-surface/30 p-6 transition-all hover:border-accent/30"
              >
                <div className="mb-4 inline-flex rounded-full bg-surface p-3 border border-border">
                  <User className="h-5 w-5 text-muted" />
                </div>
                <h3 className="text-base font-semibold">{member.name}</h3>
                <p className="text-sm text-accent mt-0.5">{member.role}</p>
                <p className="text-xs text-muted mt-2">{member.focus}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Advisors */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Advisory Board</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advisors.map((advisor) => (
              <div
                key={advisor.name}
                className="rounded-lg border border-border bg-surface/30 p-6 transition-all hover:border-accent/30"
              >
                <div className="mb-4 inline-flex rounded-full bg-surface p-3 border border-border">
                  <User className="h-5 w-5 text-muted" />
                </div>
                <h3 className="text-base font-semibold">{advisor.name}</h3>
                <p className="text-sm text-accent mt-0.5">{advisor.role}</p>
                <p className="text-xs text-muted mt-2">{advisor.focus}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
