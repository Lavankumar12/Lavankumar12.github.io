import React from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const STAT_ACCENTS = [
  'bg-[#FFB343]',
  'bg-[#42EAFF]',
  'bg-[#4272FF]',
  'bg-[#FF7E42]',
];

export const AboutSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-16 relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-0 lg:px-8"
    >
      <div className="mb-5 flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C]">
            02 / About
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Data precision meets cloud architecture.
          </h2>
        </div>
        <span className="hidden font-mono text-xs font-medium text-slate-500 md:inline">
          HYDERABAD · INDIA
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="light-card rounded-2xl p-5 sm:p-7 md:col-span-7 flex flex-col justify-between gap-5"
        >
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-slate-800 sm:text-base lg:text-[17px] font-medium">
              {PROFILE.objective}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Across GCP batch and streaming pipelines (Cloud Storage, Dataflow,
              Pub/Sub, BigQuery), Python web scraping &amp; classification models,
              and interactive Power BI workspaces, I design systems built for
              clarity, validation, and real-world impact.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-4 sm:grid-cols-3 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 shrink-0 text-[#4272FF]" />
              <span>Cognizant (JPMC)</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#D97706]" />
              <span>B.Tech Data Science</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#FF7E42]" />
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </motion.div>

        <div className="md:col-span-5 flex flex-col gap-3.5">
          <div className="grid grid-cols-2 gap-3.5">
            {PROFILE.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="light-card light-card-hover relative overflow-hidden rounded-2xl p-4 sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-1.5 w-full ${STAT_ACCENTS[idx % 4]}`}
                />
                <div className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {stat.display}
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-600 sm:text-xs">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="light-card light-card-hover flex items-center gap-3.5 rounded-2xl p-4 sm:p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFB343]/20 text-[#B45309]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-950">
                Richard E. Merwin Scholar — IEEE
              </div>
              <div className="text-xs text-slate-600">
                Chairperson, IEEE VCE Student Branch (2025)
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
