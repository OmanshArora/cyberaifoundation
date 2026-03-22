"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Shield } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/collective", label: "The Collective" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-black/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Shield className="h-6 w-6 text-accent transition-transform group-hover:scale-110" />
            <span className="text-lg font-semibold tracking-tight">
              Cyber AI Foundation
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors hover:text-white ${
                  pathname === link.href ? "text-white" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/collective"
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20"
            >
              Join the Collective
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-muted hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-black/95 backdrop-blur-md">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block text-sm py-2 transition-colors hover:text-white ${
                  pathname === link.href ? "text-white" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/collective"
              onClick={() => setMobileOpen(false)}
              className="block rounded-md bg-accent px-4 py-2 text-sm font-medium text-white text-center mt-4"
            >
              Join the Collective
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
