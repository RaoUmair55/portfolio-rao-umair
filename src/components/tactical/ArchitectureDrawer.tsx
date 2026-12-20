import React, { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers, ShieldAlert, X } from 'lucide-react';
import type { FlagshipProject } from '../../data/tacticalData';
import { ProjectSchematic } from './FieldbookSchematics';

interface ArchitectureDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export const ArchitectureDrawer: React.FC<ArchitectureDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fieldbook-architecture-overlay fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <aside
        className="fieldbook-architecture-panel relative w-full max-w-2xl h-full overflow-y-auto tactical-surface border-l p-6 sm:p-8 flex flex-col justify-between gap-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-glass)]">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-emerald)]">
                {project.code} // {project.domain}
              </span>
              <h2
                id="drawer-project-title"
                className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1.5"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close architecture drawer"
              className="p-2 rounded-lg border border-[var(--border-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-top-highlight)] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Schematic Visual */}
          <ProjectSchematic projectId={project.id} />

          {/* Telemetry Metric Strip */}
          <div className="grid grid-cols-3 gap-3">
            {project.architecture.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3 rounded-lg border border-[var(--border-glass)] bg-black/15"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {m.label}
                </div>
                <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[var(--text-primary)] mt-1">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* System Overview */}
          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2 flex items-center gap-2">
              <Layers size={14} className="text-[var(--accent-emerald)]" />
              <span>System Architecture Overview</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.architecture.overview}
            </p>
          </div>

          {/* Data & Execution Pipeline */}
          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-3">
              Pipeline Breakdown
            </h3>
            <ul className="space-y-2.5 m-0 p-0 list-none">
              {project.architecture.pipeline.map((step, i) => (
                <li
                  key={i}
                  className="p-3 rounded-lg border border-[var(--border-glass)] text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed flex gap-3"
                >
                  <span className="font-mono-tech text-[11px] text-[var(--accent-emerald)] shrink-0 mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Trade-offs */}
          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-3 flex items-center gap-2">
              <ShieldAlert size={14} className="text-[var(--accent-indigo)]" />
              <span>Engineering Trade-offs</span>
            </h3>
            <ul className="space-y-2 m-0 p-0 list-none">
              {project.architecture.tradeoffs.map((item, i) => (
                <li
                  key={i}
                  className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-3 border-l-2 border-[var(--accent-indigo)]/50"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md border border-[var(--border-glass)] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className="pt-5 border-t border-[var(--border-glass)] flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent-emerald)] text-[#0A0A0C] font-mono-tech text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            <Github size={15} />
            <span>View Source on GitHub</span>
            <ArrowUpRight size={14} />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border-glass)] text-[var(--text-primary)] font-mono-tech text-xs uppercase tracking-wider hover:border-[var(--border-top-highlight)] transition-colors"
            >
              <ExternalLink size={14} />
              <span>View Documentation / Report</span>
            </a>
          )}
        </div>
      </aside>
    </div>
  );
};
