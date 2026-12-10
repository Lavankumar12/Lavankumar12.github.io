import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, Terminal, Database, Cloud } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContact: () => void;
}

const CONSOLE_TABS = [
  {
    id: 'gcp',
    label: 'novaretail.py',
    icon: <Cloud className="h-3.5 w-3.5 text-[#4272FF]" />,
    lines: [
      { key: 'bucket', val: '"gs://novasales-lavan/raw"', color: 'text-[#C2410C]' },
      { key: 'batch_job', val: '"nova-job-lavan (Dataflow)"', color: 'text-[#1D4ED8]' },
      { key: 'stream', val: '"Pub/Sub lavan-topic → BigQuery"', color: 'text-[#0E7490]' },
      { key: 'warehouse', val: '"sales_data_lavan.sale_analysis"', color: 'text-slate-900' },
      { key: 'mat_view', val: '"product_sales_summary_mv"', color: 'text-[#1D4ED8]' },
    ],
  },
  {
    id: 'sql',
    label: 'bigquery.sql',
    icon: <Database className="h-3.5 w-3.5 text-[#D97706]" />,
    lines: [
      { key: 'SELECT', val: 'ProductID, SUM(Quantity * Price)', color: 'text-[#1D4ED8]' },
      { key: 'FROM', val: 'sales_data_lavan.sale_analysis', color: 'text-slate-900' },
      { key: 'LEFT JOIN', val: 'product_details USING(ProductID)', color: 'text-[#C2410C]' },
      { key: 'DEDUP', val: 'ROW_NUMBER() OVER(PARTITION BY OrderID)', color: 'text-[#0E7490]' },
      { key: 'STATUS', val: '"Batch + Streaming Verified"', color: 'text-[#15803D]' },
    ],
  },
  {
    id: 'profile',
    label: 'profile.json',
    icon: <Terminal className="h-3.5 w-3.5 text-[#EA580C]" />,
    lines: [
      { key: '"engineer"', val: '"Lavan Kumar Adduri"', color: 'text-[#1D4ED8]' },
      { key: '"role"', val: '"Programmer Analyst Trainee"', color: 'text-slate-900' },
      { key: '"client"', val: '"Cognizant · JP Morgan & Chase"', color: 'text-[#C2410C]' },
      { key: '"cgpa"', val: '8.93', color: 'text-[#0E7490]' },
      { key: '"ieee"', val: '"Richard E. Merwin Scholar"', color: 'text-[#B45309]' },
    ],
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onContact,
}) => {
  const [activeTab, setActiveTab] = useState(CONSOLE_TABS[0].id);
  const reducedMotion = usePrefersReducedMotion();
  const currentTab =
    CONSOLE_TABS.find((t) => t.id === activeTab) || CONSOLE_TABS[0];

  return (
    <section
      id="hero"
      className="relative flex w-full items-center py-6 md:py-0"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-8">
          {/* Left Typography & Sticky Tactile CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 space-y-4 sm:space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#FFB343]" />
                <span className="h-2 w-2 rounded-full bg-[#42EAFF]" />
                <span className="h-2 w-2 rounded-full bg-[#4272FF]" />
                <span className="h-2 w-2 rounded-full bg-[#FF7E42]" />
              </span>
              <span className="text-[11px] font-semibold text-slate-700 sm:text-xs">
                Cognizant · JP Morgan &amp; Chase Engagement
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4272FF] sm:text-xs">
                {PROFILE.name} — {PROFILE.roleHeadline}
              </p>
              <h1 className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[3.35rem]">
                Engineering{' '}
                <span className="text-gradient-brand">cloud data &amp; ML</span>{' '}
                systems that scale.
              </h1>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Computer Science (Data Science) graduate specializing in{' '}
              <span className="font-semibold text-slate-900">
                GCP Dataflow &amp; BigQuery
              </span>
              ,{' '}
              <span className="font-semibold text-[#4272FF]">Python &amp; ML</span>
              , and{' '}
              <span className="font-semibold text-[#EA580C]">
                Power BI analytics
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton variant="primary" onClick={onExploreWork}>
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={onContact}>
                <Mail className="h-4 w-4 text-[#FF7E42]" />
                <span>Contact Me</span>
              </MagneticButton>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <span>
                <strong className="font-bold text-slate-950">8.93</strong> CGPA
              </span>
              <span className="text-slate-300">•</span>
              <span>Databricks &amp; AWS Certified</span>
              <span className="text-slate-300">•</span>
              <span>IEEE Merwin Scholar</span>
            </div>
          </motion.div>

          {/* Right Interactive Light Telemetry Console */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-5"
          >
            <div className="light-card light-card-hover overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF7E42]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFB343]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#42EAFF]" />
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  GCP · ML · BI
                </span>
              </div>

              <div className="flex overflow-x-auto border-b border-slate-200/80 bg-slate-100/70 px-2 pt-2">
                {CONSOLE_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex shrink-0 items-center gap-1.5 rounded-t-lg px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                        active
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {active && (
                        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#4272FF]" />
                      )}
                      {tab.icon}
                      <span>{tab.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="bg-white p-4 sm:p-5 font-mono text-[11px] leading-6 sm:text-xs sm:leading-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-1"
                  >
                    {currentTab.lines.map((line, i) => (
                      <div key={line.key} className="flex items-baseline gap-2.5">
                        <span className="w-4 select-none text-right text-[10px] text-slate-400">
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1 break-words">
                          <span className="text-slate-500">{line.key}</span>{' '}
                          <span className="text-slate-400">=</span>{' '}
                          <span className={`font-medium ${line.color}`}>
                            {line.val}
                          </span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      Architecture
                    </div>
                    <div className="text-xs font-semibold text-[#4272FF]">
                      Batch + Real-Time Ready
                    </div>
                  </div>
                  <svg viewBox="0 0 110 28" className="h-7 w-24" aria-hidden="true">
                    <path
                      d="M 2 22 L 22 17 L 38 19 L 56 10 L 76 13 L 94 5 L 108 7"
                      fill="none"
                      stroke="#4272FF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="108" cy="7" r="3.2" fill="#FF7E42" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
