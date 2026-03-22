import { Github, Users, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

const statusColors: Record<string, string> = {
  Active: "bg-green-500/10 text-green-400 border-green-500/20",
  Beta: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Planning: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Completed: "bg-muted/10 text-muted border-border",
};

export default function ProjectsPage() {
  return (
    <div className="py-16 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-muted max-w-2xl text-lg">
            Active engineering initiatives building open source tools and
            infrastructure for AI security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group rounded-lg border border-border bg-surface/30 p-6 transition-all hover:border-accent/30 hover:bg-surface/60"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-lg font-semibold font-mono group-hover:text-accent transition-colors">
                      {project.name}
                    </h2>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        statusColors[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>
                <a
                  href={project.github}
                  className="rounded-md border border-border p-2 text-muted transition-colors hover:text-white hover:border-muted"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>

              <p className="text-sm text-muted leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-surface px-2.5 py-0.5 text-xs text-muted border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted">
                  <Users className="h-3.5 w-3.5" />
                  {project.contributors}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <a
                  href={project.github}
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  View Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
