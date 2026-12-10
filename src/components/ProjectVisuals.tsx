import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const GcpNovaRetailVisual: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/90 p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        <span>NovaRetail GCP Architecture</span>
        <span className="rounded-full bg-[#4272FF]/10 px-2 py-0.5 text-[#4272FF]">
          asia-south1
        </span>
      </div>

      <div className="space-y-2.5 font-mono text-[10px]">
        <div className="rounded-lg border border-[#FFB343]/50 bg-[#FFB343]/15 p-2.5">
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-[#B45309]">
            Batch ETL Path
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-slate-800">
            <span className="rounded bg-white px-2 py-1 border border-slate-200 shadow-sm">
              GCS: novasales-lavan
            </span>
            <span className="font-bold text-[#B45309]">→</span>
            <span className="rounded bg-white px-2 py-1 border border-slate-200 shadow-sm">
              Dataflow: nova-job-lavan
            </span>
            <span className="font-bold text-[#B45309]">→</span>
            <span className="rounded bg-[#FFB343] px-2 py-1 font-bold text-slate-950">
              sale_analysis
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-[#42EAFF]/70 bg-[#42EAFF]/15 p-2.5">
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-[#0E7490]">
            Real-Time Streaming Path
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-slate-800">
            <span className="rounded bg-white px-2 py-1 border border-slate-200 shadow-sm">
              Pub/Sub: lavan-topic
            </span>
            <span className="font-bold text-[#0E7490]">→</span>
            <span className="rounded bg-white px-2 py-1 border border-slate-200 shadow-sm">
              Dataflow Stream
            </span>
            <span className="font-bold text-[#0E7490]">→</span>
            <span className="rounded bg-[#42EAFF] px-2 py-1 font-bold text-slate-950">
              streaming_sales
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-[#4272FF]/30 bg-white px-3 py-2 text-[10px] shadow-sm">
          <span className="font-bold text-slate-900">
            BigQuery: sales_data_lavan
          </span>
          <span className="font-bold text-[#EA580C]">Views &amp; MV</span>
        </div>
      </div>
    </div>
  );
};

export const MediScrapeVisual: React.FC = () => {
  const nodes = [
    { x: 50, y: 50, r: 14, label: 'PANDAS ETL', color: '#4272FF' },
    { x: 18, y: 24, r: 9, label: 'FEVER', color: '#FFB343' },
    { x: 82, y: 24, r: 9, label: 'FATIGUE', color: '#FF7E42' },
    { x: 18, y: 76, r: 9, label: 'COUGH', color: '#0891B2' },
    { x: 82, y: 76, r: 9, label: 'NEURAL', color: '#4272FF' },
    { x: 50, y: 14, r: 8, label: 'BS4 SCRAPE', color: '#FFB343' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/90 p-4">
      <div className="mb-1 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        <span>Symptom Taxonomy Graph</span>
        <span className="rounded-full bg-[#FFB343]/25 px-2 py-0.5 text-[#B45309]">
          Indexed
        </span>
      </div>
      <svg viewBox="0 0 100 100" className="h-[180px] w-full" aria-hidden="true">
        {nodes.slice(1).map((n) => (
          <line
            key={n.label}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke={n.color}
            strokeOpacity="0.45"
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r * 0.52}
              fill="#ffffff"
              stroke={n.color}
              strokeWidth="1.2"
            />
            <text
              x={n.x}
              y={n.y + n.r * 0.52 + 5}
              textAnchor="middle"
              fill="#334155"
              fontSize="3.3"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export const FetalHealthVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      for (let y = 20; y < h; y += 26) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const t = x * 0.045 + phase;
        const beat =
          Math.sin(t) * 15 +
          Math.sin(t * 2.5) * 7 +
          Math.cos(t * 5) * 3;
        const y = h * 0.48 - beat;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#4272FF';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x < w; x += 3) {
        const t = x * 0.02 + phase * 0.6;
        const y = h * 0.8 - Math.pow(Math.sin(t) * 0.5 + 0.5, 2) * 20;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#FF7E42';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (!reducedMotion) {
        phase += 0.045;
        animId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [reducedMotion]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/90 p-4">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        <span>CTG Telemetry Signal</span>
        <span className="rounded-full bg-[#42EAFF]/30 px-2 py-0.5 text-slate-900">
          Normal
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={420}
        height={130}
        className="h-[130px] w-full rounded-lg border border-slate-200/80 bg-white"
      />
      <div className="mt-2.5 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
          <span className="block text-slate-400">BASELINE</span>
          <span className="font-bold text-[#4272FF]">134 BPM</span>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
          <span className="block text-slate-400">VARIABILITY</span>
          <span className="font-bold text-[#D97706]">Optimal</span>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
          <span className="block text-slate-400">MODEL</span>
          <span className="font-bold text-[#EA580C]">3-Class ML</span>
        </div>
      </div>
    </div>
  );
};

export const CensusVisual: React.FC = () => {
  const bars = [
    { label: 'Literacy Rate', pct: 74.04, color: 'from-[#4272FF] to-[#42EAFF]' },
    { label: 'Workforce Share', pct: 39.8, color: 'from-[#FFB343] to-[#FF7E42]' },
    { label: 'Urban Index', pct: 31.16, color: 'from-[#06B6D4] to-[#4272FF]' },
    { label: 'Gender Parity', pct: 94.3, color: 'from-[#FF7E42] to-[#FFB343]' },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/90 p-4">
      <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        <span>Power BI · Census 2011</span>
        <span className="rounded-full bg-[#FF7E42]/15 px-2 py-0.5 text-[#EA580C]">
          Workspace
        </span>
      </div>
      <div className="mb-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="font-mono text-[10px] text-slate-400">POPULATION</div>
          <div className="mt-0.5 font-display text-lg font-bold text-slate-950">
            1.21B
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="font-mono text-[10px] text-slate-400">SEX RATIO</div>
          <div className="mt-0.5 font-display text-lg font-bold text-[#4272FF]">
            943 / 1K
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-0.5 flex justify-between font-mono text-[10px] text-slate-600">
              <span>{b.label}</span>
              <span className="font-bold text-slate-900">{b.pct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${b.color}`}
                style={{ width: `${b.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
