import Link from "next/link";
import { Shield, Github, Twitter } from "lucide-react";

const footerLinks = {
  Research: [
    { label: "Papers", href: "/research" },
    { label: "Frameworks", href: "/research" },
    { label: "Open Source Tools", href: "/projects" },
  ],
  Community: [
    { label: "The Collective", href: "/collective" },
    { label: "Contribute", href: "/collective" },
    { label: "Mentorship", href: "/collective" },
  ],
  Foundation: [
    { label: "About", href: "/about" },
    { label: "Mission", href: "/about" },
    { label: "Team", href: "/about" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-accent" />
              <span className="font-semibold">Cyber AI Foundation</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Empowering a global collective of researchers, engineers, and
              defenders to build AI systems that are secure and ethical by
              design.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-muted hover:text-white transition-colors" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} Cyber AI Foundation. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
