import { useState } from "react";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS } from "../data/siteData";

const FILTERS = ["All", "React", "WordPress", "Odoo"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-t border-slate-800/80 bg-slate-950/50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-wider text-sky-400">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Projects
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20"
                    : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition hover:border-sky-500/40"
            >
              {/* Visual Preview Header (Replace with <img> screenshot when ready) */}
              <div
                className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${project.gradient} border-b border-slate-800 p-6`}
              >
                <div className="flex items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-950/70 px-4 py-2.5 backdrop-blur-sm">
                  <FolderGit2 className="h-5 w-5 text-sky-400" />
                  <span className="font-mono text-xs text-slate-300">
                    {project.category} • Production Build
                  </span>
                </div>

                <span className="absolute top-4 right-4 rounded-full border border-sky-500/30 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-sky-300">
                  {project.category}
                </span>
              </div>

              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition">
                    {project.title}
                  </h3>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-sky-400 hover:text-sky-300"
                  >
                    Preview <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
