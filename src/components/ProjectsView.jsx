import React, { useEffect, useState } from 'react';
import { ExternalLink, X, Layers, ArrowRight } from 'lucide-react';
import { SubpageHeader } from './DeskHeader';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsView({
  onBack,
  initialSelectedId,
}) {
  const [selectedProject, setSelectedProject] = useState(
    () => PROJECTS.find((p) => p.id === initialSelectedId) || null
  );

  useEffect(() => {
    if (initialSelectedId) {
      const match = PROJECTS.find((p) => p.id === initialSelectedId);
      if (match) setSelectedProject(match);
    }
  }, [initialSelectedId]);

  const activeProjects = PROJECTS.filter((p) => p.tray === 'active');
  const earlierProjects = PROJECTS.filter((p) => p.tray === 'earlier');

  return (
    <div>
      <SubpageHeader
        title="Projects"
        subtitle="Things I've shipped — open source and otherwise. Some for myself first, some that turned out useful for others too."
        onBack={onBack}
      />

      <div className="mb-2 pl-2">
        <span className="inline-block rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] px-3 py-1 font-hand text-lg italic text-[var(--text-secondary)]">
          — from the tray —
        </span>
      </div>

      {/* Main Tray Container */}
      <section className="desk-card rounded-2xl p-5 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            Shipped, mostly working
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            The ones I&apos;m actively tending right now.
          </p>
        </div>

        {activeProjects.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {activeProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInspect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        )}

        {earlierProjects.length > 0 && (
          <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Earlier &amp; hardware lab
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Academic safety prototypes, full-stack studies, and web craft builds.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {earlierProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onInspect={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-center font-hand text-xl italic text-[var(--text-muted)]">
          that&apos;s everything — {PROJECTS.length} in all
        </p>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="desk-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#25231F]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-48 w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--bg-khaki)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                {selectedProject.badge}
              </span>
              <span className="font-hand text-lg italic text-[var(--accent-peach)]">
                {selectedProject.statusNote}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold text-[var(--text-primary)]">
              {selectedProject.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              {selectedProject.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <Layers className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                <span>Architecture &amp; Highlights</span>
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {selectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-peach)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-cream)] px-5 py-2 text-xs font-bold text-[var(--ink-cream)] transition hover:opacity-90"
              >
                <span>Open on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Close window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onInspect }) {
  return (
    <article className="desk-card group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/35 transition hover:-translate-y-0.5">
      <div className="relative h-36 overflow-hidden border-b border-[var(--border-subtle)] bg-[#25231F]">
        <img
          src={project.image}
          alt={`${project.title} visual preview`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#25231F]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F2EFE9]">
          {project.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 space-y-3">
          <p className="font-hand text-lg italic text-[var(--accent-peach)]">
            {project.statusNote}
          </p>

          <div className="flex items-center justify-between gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-blue)] transition hover:underline"
            >
              <span>GitHub</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={onInspect}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-peach)]/60"
            >
              <span>Inspect</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
