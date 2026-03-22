import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,134,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,134,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-4 py-1.5 text-sm text-muted mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Open research initiative for AI security
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          Building Secure AI
          <br />
          <span className="text-accent">By Design</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Empowering a global collective of researchers, engineers, and
          defenders to build AI systems that are secure and ethical by design,
          leveraging AI in defensive innovation and adversarial resilience.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/collective"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 hover:gap-3"
          >
            Join the Collective
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/research"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-medium text-white transition-all hover:bg-surface hover:border-muted"
          >
            <BookOpen className="h-4 w-4" />
            Explore Research
          </Link>
        </div>
      </div>
    </section>
  );
}
