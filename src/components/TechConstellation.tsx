import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Cloud, BarChart3, Workflow } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/resume';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  cloud: <Cloud className="h-4 w-4" />,
  'programming-ml': <Code2 className="h-4 w-4" />,
  'data-analysis': <Database className="h-4 w-4" />,
  visualization: <BarChart3 className="h-4 w-4" />,
  'data-eng': <Workflow className="h-4 w-4" />,
};

const ACCENT_MAP: Record<
  SkillCategory['accent'],
  { text: string; pill: string; bar: string }
> = {
  blue: {
    text: 'text-[#4272FF]',
    pill: 'bg-[#4272FF] text-white border-[#4272FF]',
    bar: 'from-[#4272FF] to-[#42EAFF]',
  },
  cyan: {
    text: 'text-[#0891B2]',
    pill: 'bg-[#42EAFF] text-slate-950 border-[#42EAFF]',
    bar: 'from-[#06B6D4] to-[#4272FF]',
  },
  amber: {
    text: 'text-[#D97706]',
    pill: 'bg-[#FFB343] text-slate-950 border-[#FFB343]',
    bar: 'from-[#FFB343] to-[#FF7E42]',
  },
  coral: {
    text: 'text-[#EA580C]',
    pill: 'bg-[#FF7E42] text-white border-[#FF7E42]',
    bar: 'from-[#FF7E42] to-[#FFB343]',
  },
};

export const TechConstellation: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SKILL_CATEGORIES[0].id);
  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) || SKILL_CATEGORIES[0];
  const theme = ACCENT_MAP[activeCategory.accent];

  return (
    <section
      id="skills"
      className="scroll-mt-16 relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-0 lg:px-8"
    >
      <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#4272FF]">
            03 / Technical Stack
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Cloud, Data &amp; ML Architecture.
          </h2>
        </div>
        <p className="text-xs text-slate-600 sm:text-sm">
          Tap any domain to inspect core tooling &amp; proficiency.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:col-span-4 md:flex md:flex-col md:gap-2.5">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeId;
            const cTheme = ACCENT_MAP[cat.accent];
            return (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveId(cat.id)}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 sm:py-3 text-left transition-all shadow-sm ${
                  isActive
                    ? cTheme.pill
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={isActive ? 'text-current' : 'text-slate-500'}>
                    {CATEGORY_ICONS[cat.id]}
                  </span>
                  <span className="truncate text-xs font-semibold sm:text-sm">
                    {cat.title}
                  </span>
                </div>
                <span
                  className={`hidden font-mono text-[11px] sm:inline ${
                    isActive ? 'opacity-80' : 'text-slate-400'
                  }`}
                >
                  {cat.skills.length}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="light-card rounded-2xl p-5 sm:p-6 md:col-span-8 flex flex-col justify-between">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-slate-100 pb-3.5">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950 sm:text-2xl">
                  {activeCategory.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                  {activeCategory.subtitle}
                </p>
              </div>
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 ${theme.text}`}
              >
                {CATEGORY_ICONS[activeCategory.id]}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategory.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {skill.name}
                    </span>
                    <span className={`font-mono text-xs font-bold ${theme.text}`}>
                      {skill.level}%
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    {skill.tag}
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3.5">
            <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Full Stack:
            </span>
            {[
              'Python',
              'SQL',
              'GCP BigQuery',
              'Dataflow',
              'Pub/Sub',
              'AWS',
              'PySpark',
              'Pandas',
              'NumPy',
              'Power BI',
              'Databricks',
              'Excel',
            ].map((item) => (
              <span
                key={item}
                className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
