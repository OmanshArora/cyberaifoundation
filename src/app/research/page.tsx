"use client";

import { useState } from "react";
import { Search, FileText, Wrench, BookOpen, Layers } from "lucide-react";
import { researchPapers, allTags } from "@/data/research";

const typeIcons: Record<string, typeof FileText> = {
  Paper: FileText,
  Report: BookOpen,
  Framework: Layers,
  Tool: Wrench,
};

export default function ResearchPage() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = researchPapers.filter((paper) => {
    const matchSearch =
      !search ||
      paper.title.toLowerCase().includes(search.toLowerCase()) ||
      paper.abstract.toLowerCase().includes(search.toLowerCase());
    const matchTag = !activeTag || paper.tags.includes(activeTag);
    return matchSearch && matchTag;
  });

  return (
    <div className="py-16 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Research & Innovation
          </h1>
          <p className="text-muted max-w-2xl text-lg">
            Explore our library of research papers, technical reports,
            frameworks, and open source tools advancing AI security.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="text"
            placeholder="Search research..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-surface/50 py-3 pl-11 pr-4 text-sm text-white placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setActiveTag(null)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              !activeTag
                ? "bg-accent text-white"
                : "border border-border text-muted hover:text-white hover:border-muted"
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                activeTag === tag
                  ? "bg-accent text-white"
                  : "border border-border text-muted hover:text-white hover:border-muted"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="grid gap-4">
          {filtered.map((paper) => {
            const Icon = typeIcons[paper.type] || FileText;
            return (
              <article
                key={paper.id}
                className="group rounded-lg border border-border bg-surface/30 p-6 transition-all hover:border-accent/30 hover:bg-surface/60"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-md bg-accent/10 p-2">
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-xs font-medium text-accent uppercase tracking-wider">
                      {paper.type}
                    </span>
                  </div>
                  <time className="text-xs text-muted whitespace-nowrap">
                    {new Date(paper.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <h2 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {paper.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {paper.abstract}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {paper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-0.5 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-auto text-xs text-muted">
                    {paper.authors.join(", ")}
                  </span>
                </div>
              </article>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted">
              No research found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
