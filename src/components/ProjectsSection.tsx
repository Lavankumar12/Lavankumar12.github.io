import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Check } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/resume';
import {
  GcpNovaRetailVisual,
  MediScrapeVisual,
  FetalHealthVisual,
  CensusVisual,
} from './ProjectVisuals';
import { ProjectDemoModal } from './ProjectDemoModal';
import { MagneticButton } from './MagneticButton';

const ACCENT_TAB: Record<ProjectItem['accent'], string> = {
  blue: 'bg-[#4272FF] text-white border-[#4272FF] shadow-[0_8px_22px_-6px_rgba(66,114,255,0.45)]',
  amber: 'bg-[#FFB343] text-slate-950 border-[#FFB343] shadow-[0_8px_22px_-6px_rgba(255,179,67,0.45)]',
  cyan: 'bg-[#42EAFF] text-slate-950 border-[#42EAFF] shadow-[0_8px_22px_-6px_rgba(66,234,255,0.45)]',
  coral: 'bg-[#FF7E42] text-white border-[#FF7E42] shadow-[0_8px_22px_-6px_rgba(255,126,66,0.45)]',
};

export const ProjectsSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const project = PROJECTS[selectedIdx];

  const renderVisual = (demoType: ProjectItem['demoType']) => {
    if (demoType === 'gcp-novaretail') return <GcpNovaRetailVisual />;
    if (demoType === 'mediscrape') return <MediScrapeVisual />;
    if (demoType === 'fetal') return <FetalHealthVisual />;
    return <CensusVisual />;
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-0 lg:px-8"
    >
      <div className="mb-4 flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4272FF]">
            04 / Featured Projects
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Cloud, ML &amp; Analytics Systems.
          </h2>
        </div>
        <p className="text-xs text-slate-600 sm:text-sm">
          Switch projects &amp; test interactive live sandboxes.
        </p>
      </div>

      {/* Tactile 4-Project Switcher Tabs */}
      <div className="mb-4 grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {PROJECTS.map((p, idx) => {
          const active = idx === selectedIdx;
          return (
            <motion.button
              key={p.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                active
                  ? ACCENT_TAB[p.accent]
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  active ? 'opacity-85' : 'text-slate-400'
                }`}
              >
                Project {p.index}
              </div>
              <div className="mt-0.5 truncate font-display text-xs font-bold sm:text-sm">
                {p.title}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Active Project Spotlight Stage */}
      <AnimatePresence mode="wait">
        <motion.article
          key={project.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="light-card rounded-2xl p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">{renderVisual(project.demoType)}</div>

            <div className="md:col-span-7 space-y-3.5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4272FF]">
                  {project.index} · {project.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#EA580C] sm:text-sm">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                {project.description}
              </p>

              <ul className="space-y-1.5">
                {project.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4272FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 sm:text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <MagneticButton
                  variant="primary"
                  onClick={() => setModalProject(project)}
                  className="!px-4 !py-2 !text-xs"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Launch Live Sandbox</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      <ProjectDemoModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
};
