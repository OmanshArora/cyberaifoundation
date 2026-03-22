import Link from "next/link";
import {
  ArrowRight,
  MessageSquare,
  LayoutGrid,
  Rocket,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Discussion Channels",
    description:
      "Engage in focused technical discussions across specialized channels covering adversarial ML, prompt security, threat modeling, and more.",
  },
  {
    icon: LayoutGrid,
    title: "Project Boards",
    description:
      "Collaborate on active research and engineering projects. Track progress, assign tasks, and coordinate with contributors worldwide.",
  },
  {
    icon: Rocket,
    title: "Contribution Onboarding",
    description:
      "Structured onboarding paths for new contributors. Find good first issues, contribution guides, and code review mentorship.",
  },
  {
    icon: GraduationCap,
    title: "Mentorship Program",
    description:
      "Connect with experienced researchers and engineers. Receive guidance on research methodology, code quality, and career development.",
  },
];

export default function CollectivePage() {
  return (
    <div className="py-16 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            The Collective
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            A global collaboration hub for researchers, engineers, and security
            practitioners working together to advance AI security. Join a
            community built on open contribution and shared knowledge.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-lg border border-border bg-surface/30 p-8 transition-all hover:border-accent/30 hover:bg-surface/60"
            >
              <div className="mb-5 inline-flex rounded-lg bg-accent/10 p-3">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className="rounded-lg border border-border bg-surface/30 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to contribute?</h2>
          <p className="text-muted max-w-lg mx-auto mb-8">
            Whether you are an experienced researcher or just getting started in
            AI security, The Collective has a place for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-8 py-3 text-sm font-medium text-white transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 hover:gap-3"
            >
              Join The Collective
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-8 py-3 text-sm font-medium text-white transition-all hover:bg-surface hover:border-muted"
            >
              Browse Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
