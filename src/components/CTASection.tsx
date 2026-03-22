import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 px-4">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Join the mission to secure AI
        </h2>
        <p className="text-muted mb-8 max-w-xl mx-auto">
          Whether you are a researcher, engineer, or security practitioner,
          there is a place for you in The Collective. Contribute to open
          research, build defensive tools, and shape the future of AI security.
        </p>
        <Link
          href="/collective"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 hover:gap-3"
        >
          Get Involved
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
