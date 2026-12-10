import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, ShieldCheck, Award } from 'lucide-react';
import {
  TIMELINE,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
} from '../data/resume';

export const ExperienceSection: React.FC = () => {
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);
  const currentRole = TIMELINE[selectedRoleIdx];

  return (
    <section
      id="experience"
      className="scroll-mt-16 relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 md:py-0 lg:px-8"
    >
      <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C]">
            05 / Experience &amp; Credentials
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Roles, Education &amp; Certifications.
          </h2>
        </div>
        <p className="text-xs text-slate-600 sm:text-sm">
          Enterprise engineering, internships, IEEE leadership &amp; verified badges.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Left 6 Cols: Interactive Roles Switcher */}
        <div className="light-card rounded-2xl p-5 md:col-span-6 flex flex-col justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4272FF]">
                Work &amp; Internships
              </span>
              <Briefcase className="h-4 w-4 text-[#4272FF]" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {TIMELINE.map((role, idx) => {
                const active = idx === selectedRoleIdx;
                return (
                  <motion.button
                    key={role.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedRoleIdx(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition-all ${
                      active
                        ? 'border-[#4272FF] bg-[#4272FF] text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`truncate font-mono text-[10px] font-semibold ${
                        active ? 'text-[#42EAFF]' : 'text-[#EA580C]'
                      }`}
                    >
                      {role.shortPeriod}
                    </div>
                    <div className="truncate text-xs font-bold">
                      {role.shortOrg}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentRole.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#4272FF]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#4272FF]">
                  {currentRole.period}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase text-slate-500">
                  {currentRole.type === 'work' ? 'Full-Time / Trainee' : 'Internship'}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-slate-950">
                  {currentRole.role}
                </h3>
                <div className="text-xs font-semibold text-slate-700">
                  {currentRole.organization}
                </div>
                {currentRole.subOrg && (
                  <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#C2410C]">
                    {currentRole.subOrg}
                  </div>
                )}
              </div>

              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">
                {currentRole.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4272FF]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {currentRole.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right 6 Cols: Education + IEEE + Certifications */}
        <div className="md:col-span-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="light-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-[#D97706]">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                  Education
                </span>
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-slate-950">
                {EDUCATION.degree}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                {EDUCATION.institution}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs">
                <span className="text-slate-500">Class of {EDUCATION.graduation}</span>
                <span className="font-display font-bold text-[#4272FF]">
                  {EDUCATION.cgpa} CGPA
                </span>
              </div>
            </div>

            <div className="light-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-[#EA580C]">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                  IEEE Honors
                </span>
                <Award className="h-4 w-4" />
              </div>
              <div className="mt-2 space-y-2">
                {ACHIEVEMENTS.map((ach) => (
                  <div key={ach.title}>
                    <div className="text-xs font-bold text-slate-950">
                      {ach.title}
                    </div>
                    <div className="text-[11px] text-slate-600">{ach.org}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="light-card rounded-2xl p-5 flex-1">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4272FF]">
                Verified Certifications
              </span>
              <ShieldCheck className="h-4 w-4 text-[#0891B2]" />
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 transition-colors hover:border-[#4272FF]/45"
                >
                  <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                    {cert.issuer}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-slate-900">
                    {cert.name}
                  </div>
                  {cert.credential && (
                    <div className="mt-1 inline-block rounded bg-[#4272FF]/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#4272FF]">
                      ID: {cert.credential}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
