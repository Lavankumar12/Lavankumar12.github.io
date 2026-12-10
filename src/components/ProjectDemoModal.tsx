import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  Activity,
  BarChart2,
  CheckCircle2,
  Cloud,
} from 'lucide-react';
import { ProjectItem } from '../data/resume';

interface ProjectDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const SYMPTOMS_LIST = [
  'High Fever',
  'Persistent Cough',
  'Fatigue',
  'Joint Pain',
  'Headache',
  'Skin Rash',
  'Shortness of Breath',
  'Nausea',
];

const DISEASE_KB = [
  {
    name: 'Dengue Fever',
    category: 'Vector-Borne',
    symptoms: ['High Fever', 'Joint Pain', 'Headache', 'Skin Rash', 'Fatigue'],
  },
  {
    name: 'Influenza (Seasonal Flu)',
    category: 'Viral Respiratory',
    symptoms: ['High Fever', 'Persistent Cough', 'Fatigue', 'Headache'],
  },
  {
    name: 'Pneumonia',
    category: 'Pulmonary',
    symptoms: ['High Fever', 'Persistent Cough', 'Shortness of Breath', 'Fatigue'],
  },
  {
    name: 'Viral Gastroenteritis',
    category: 'Gastrointestinal',
    symptoms: ['Nausea', 'Fatigue', 'High Fever', 'Headache'],
  },
  {
    name: 'Allergic Dermatitis',
    category: 'Immunological',
    symptoms: ['Skin Rash', 'Shortness of Breath'],
  },
];

const CENSUS_REGIONS = [
  {
    region: 'All India Baseline',
    population: '1,210.8M',
    literacy: 74.04,
    employment: 39.8,
    sexRatio: 943,
    insight: 'National demographic baseline across 640 districts analyzed in Power BI.',
  },
  {
    region: 'South Zone (incl. AP/Telangana)',
    population: '252.9M',
    literacy: 80.1,
    employment: 43.6,
    sexRatio: 993,
    insight: 'Above-average literacy and stronger female-to-male demographic parity.',
  },
  {
    region: 'West Corridor',
    population: '174.8M',
    literacy: 80.6,
    employment: 42.9,
    sexRatio: 924,
    insight: 'High urban employment concentration driven by industrial & service hubs.',
  },
  {
    region: 'North & Central Belt',
    population: '449.2M',
    literacy: 68.4,
    employment: 36.4,
    sexRatio: 912,
    insight: 'High youth population density highlighting regional literacy uplift opportunities.',
  },
];

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({
  project,
  onClose,
}) => {
  const [gcpMode, setGcpMode] = useState<'batch' | 'streaming'>('batch');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([
    'High Fever',
    'Fatigue',
  ]);
  const [baselineFhr, setBaselineFhr] = useState(134);
  const [accelerations, setAccelerations] = useState(6);
  const [abnormalStv, setAbnormalStv] = useState(22);
  const [regionIdx, setRegionIdx] = useState(0);

  const matchedDiseases = useMemo(() => {
    return DISEASE_KB.map((d) => {
      const hits = d.symptoms.filter((s) => selectedSymptoms.includes(s));
      const score =
        selectedSymptoms.length === 0
          ? 0
          : Math.round((hits.length / d.symptoms.length) * 100);
      return { ...d, hits, score };
    })
      .filter((d) => d.hits.length > 0)
      .sort((a, b) => b.score - a.score);
  }, [selectedSymptoms]);

  const fetalPrediction = useMemo(() => {
    const riskScore =
      (abnormalStv > 55 ? 45 : abnormalStv * 0.6) +
      (baselineFhr < 115 || baselineFhr > 160 ? 35 : 8) -
      accelerations * 3.5;

    if (riskScore >= 46) {
      return {
        label: 'Pathological',
        color: 'text-[#C2410C] border-[#FF7E42] bg-[#FF7E42]/15',
        confidence: Math.min(96, Math.round(72 + (riskScore - 46) * 0.5)),
      };
    }
    if (riskScore >= 24) {
      return {
        label: 'Suspect',
        color: 'text-[#B45309] border-[#FFB343] bg-[#FFB343]/20',
        confidence: Math.round(78 + (riskScore - 24) * 0.4),
      };
    }
    return {
      label: 'Normal',
      color: 'text-[#1D4ED8] border-[#4272FF] bg-[#4272FF]/10',
      confidence: Math.min(98, Math.round(92 - Math.max(0, riskScore) * 0.3)),
    };
  }, [baselineFhr, accelerations, abnormalStv]);

  const toggleSymptom = (sym: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-modal-open="true"
          className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4272FF]">
                  Interactive Sandbox · {project.category}
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">{project.subtitle}</p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {project.demoType === 'gcp-novaretail' && (
              <div className="mt-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4272FF]">
                    <Cloud className="h-4 w-4" />
                    <span>Inspect GCP Pipeline Path</span>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setGcpMode('batch')}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        gcpMode === 'batch'
                          ? 'border-[#FFB343] bg-[#FFB343] text-slate-950'
                          : 'border-slate-200 text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      Batch ETL Path
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setGcpMode('streaming')}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        gcpMode === 'streaming'
                          ? 'border-[#42EAFF] bg-[#42EAFF] text-slate-950'
                          : 'border-slate-200 text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      Real-Time Streaming Path
                    </motion.button>
                  </div>
                </div>

                {gcpMode === 'batch' ? (
                  <div className="space-y-3 rounded-xl border border-[#FFB343]/60 bg-[#FFB343]/10 p-5 font-mono text-xs">
                    <div className="font-bold text-[#B45309]">
                      GCS (novasales-lavan / lavan-sales-bucket) → Dataflow (nova-job-lavan) → BigQuery
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[11px] text-slate-700">
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <span className="block text-slate-400">SOURCE</span>
                        <span className="font-semibold">sales_data.csv + bq_schema.json</span>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <span className="block text-slate-400">TRANSFORM</span>
                        <span className="font-semibold">transform.js UDF + Dedup</span>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <span className="block text-slate-400">TARGET</span>
                        <span className="font-semibold">sale_analysis + MV</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 rounded-xl border border-[#42EAFF] bg-[#42EAFF]/15 p-5 font-mono text-xs">
                    <div className="font-bold text-[#0E7490]">
                      Pub/Sub (lavan-topic) → Streaming Dataflow (Exactly-once) → streaming_sales
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-[11px] text-slate-700">
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <span className="block text-slate-400">SDK / MODE</span>
                        <span className="font-semibold">Beam Java 2.75.0 · Exactly-once</span>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <span className="block text-slate-400">ERROR PATH</span>
                        <span className="font-semibold">WriteFailedRecords Dead-Letter</span>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white p-3">
                        <span className="block text-slate-400">VALIDATION</span>
                        <span className="font-semibold">OrderID 3001, 3002, 3003</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {project.demoType === 'mediscrape' && (
              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                  <Search className="h-4 w-4" />
                  <span>Select Symptoms to Query Dataset</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SYMPTOMS_LIST.map((sym) => {
                    const active = selectedSymptoms.includes(sym);
                    return (
                      <motion.button
                        key={sym}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => toggleSymptom(sym)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#FFB343] bg-[#FFB343] text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {sym}
                      </motion.button>
                    );
                  })}
                </div>
                <div className="space-y-3">
                  {matchedDiseases.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-sm text-slate-500">
                      Select one or more symptoms above to match disease profiles.
                    </div>
                  ) : (
                    matchedDiseases.map((d) => (
                      <div
                        key={d.name}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-display text-base font-bold text-slate-900">
                              {d.name}
                            </div>
                            <div className="font-mono text-[11px] text-slate-500">
                              {d.category} · Matched: {d.hits.join(', ')}
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold text-[#4272FF]">
                            {d.score}% match
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#FFB343] to-[#4272FF] transition-all duration-300"
                            style={{ width: `${d.score}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {project.demoType === 'fetal' && (
              <div className="mt-6 space-y-5">
                <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3">
                    <Activity className="h-5 w-5 text-[#4272FF]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                        Predicted CTG Class
                      </div>
                      <div className="font-display text-2xl font-bold text-slate-950">
                        {fetalPrediction.label}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`rounded-full border px-3.5 py-1 font-mono text-xs font-bold ${fetalPrediction.color}`}
                  >
                    {fetalPrediction.confidence}% Confidence
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex justify-between font-mono text-xs text-slate-700">
                      <span>Baseline FHR</span>
                      <span className="font-bold text-[#4272FF]">{baselineFhr} bpm</span>
                    </div>
                    <input
                      type="range"
                      min={105}
                      max={170}
                      value={baselineFhr}
                      onChange={(e) => setBaselineFhr(Number(e.target.value))}
                      className="mt-3 w-full accent-[#4272FF]"
                    />
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex justify-between font-mono text-xs text-slate-700">
                      <span>Accelerations</span>
                      <span className="font-bold text-[#D97706]">{accelerations}/hr</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={14}
                      value={accelerations}
                      onChange={(e) => setAccelerations(Number(e.target.value))}
                      className="mt-3 w-full accent-[#FFB343]"
                    />
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex justify-between font-mono text-xs text-slate-700">
                      <span>Abnormal STV</span>
                      <span className="font-bold text-[#EA580C]">{abnormalStv}%</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={85}
                      value={abnormalStv}
                      onChange={(e) => setAbnormalStv(Number(e.target.value))}
                      className="mt-3 w-full accent-[#FF7E42]"
                    />
                  </div>
                </div>
              </div>
            )}

            {project.demoType === 'census' && (
              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#EA580C]">
                  <BarChart2 className="h-4 w-4" />
                  <span>Regional Demographic Slicer</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CENSUS_REGIONS.map((r, i) => (
                    <motion.button
                      key={r.region}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setRegionIdx(i)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        regionIdx === i
                          ? 'border-[#FF7E42] bg-[#FF7E42] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {r.region}
                    </motion.button>
                  ))}
                </div>
                {(() => {
                  const active = CENSUS_REGIONS[regionIdx];
                  return (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="font-mono text-[10px] text-slate-400">
                            POPULATION
                          </div>
                          <div className="mt-1 font-display text-lg font-bold text-slate-950">
                            {active.population}
                          </div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="font-mono text-[10px] text-slate-400">
                            LITERACY
                          </div>
                          <div className="mt-1 font-display text-lg font-bold text-[#4272FF]">
                            {active.literacy}%
                          </div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="font-mono text-[10px] text-slate-400">
                            EMPLOYMENT
                          </div>
                          <div className="mt-1 font-display text-lg font-bold text-[#D97706]">
                            {active.employment}%
                          </div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="font-mono text-[10px] text-slate-400">
                            SEX RATIO
                          </div>
                          <div className="mt-1 font-display text-lg font-bold text-[#EA580C]">
                            {active.sexRatio}
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#4272FF]/25 bg-[#4272FF]/5 p-4 text-sm text-slate-700">
                        {active.insight}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            <div className="mt-6 border-t border-slate-200 pt-4">
              <div className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Key Implementation Details
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4272FF]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
