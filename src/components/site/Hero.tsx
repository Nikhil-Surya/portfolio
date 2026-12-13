import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Command } from 'lucide-react';
import { deliverySystem, profile, heroKpis } from '@/data/portfolio';
import { useIsMobile } from '@/hooks/use-mobile';
import { CountUp, Reveal, spotlight, useInView, prefersReducedMotion } from './fx';

const useTypewriter = (words: string[]) => {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) { setText(words[0]); return; }
    const w = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        const next = w.slice(0, text.length + 1);
        setText(next);
        if (next === w) setTimeout(() => setDel(true), 1400);
      } else {
        const next = w.slice(0, text.length - 1);
        setText(next);
        if (!next) { setDel(false); setI((x) => x + 1); }
      }
    }, del ? 35 : 70);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
};

type Node = { id: string; x: number; y: number; w: number; label: string; color: string; info: string };
type Layout = { box: string; vertical: boolean; nodes: Node[] };
const H = 34;
const HUB = 'azure';
const color = { source: '#60a5fa', hub: '#a78bfa', output: '#34d399' };

/** Left-to-right on wide screens, top-to-bottom on phones so labels stay readable. */
const buildLayout = (vertical: boolean): Layout => {
  const sources = deliverySystem.filter((d) => d.kind === 'source');
  const outputs = deliverySystem.filter((d) => d.kind === 'output');
  return {
    vertical,
    box: vertical ? '0 0 340 330' : '0 0 560 310',
    nodes: [
      ...sources.map((d, i) => ({
        id: d.id, label: d.label, info: d.outcome, color: color.source,
        ...(vertical ? { x: i % 2 ? 256 : 84, y: i < 2 ? 30 : 86, w: 150 } : { x: 80, y: 38 + i * 78, w: 144 }),
      })),
      {
        id: HUB, label: 'Azure SQL', color: color.hub, info: 'One central database for the whole delivery system (implementing now)',
        ...(vertical ? { x: 170, y: 185, w: 130 } : { x: 288, y: 155, w: 112 }),
      },
      ...outputs.map((d, i) => ({
        id: d.id, label: d.label, info: d.outcome, color: color.output,
        ...(vertical ? { x: [170, 84, 256][i], y: [296, 252, 252][i], w: 140 } : { x: 482, y: 65 + i * 90, w: 136 }),
      })),
    ],
  };
};
const edges: [string, string][] = deliverySystem.map((d) => (d.kind === 'source' ? [d.id, HUB] : [HUB, d.id]));
const pathFor = (a: Node, b: Node, vertical: boolean) => {
  if (vertical) {
    const y1 = a.y + H / 2, y2 = b.y - H / 2, my = (y1 + y2) / 2;
    return `M${a.x},${y1} C${a.x},${my} ${b.x},${my} ${b.x},${y2}`;
  }
  const x1 = a.x + a.w / 2, x2 = b.x - b.w / 2, mx = (x1 + x2) / 2;
  return `M${x1},${a.y} C${mx},${a.y} ${mx},${b.y} ${x2},${b.y}`;
};

const PipelineViz: React.FC = () => {
  const [active, setActive] = useState<string>(HUB);
  const layout = buildLayout(useIsMobile());
  const byId = Object.fromEntries(layout.nodes.map((n) => [n.id, n]));
  const reduced = prefersReducedMotion();
  const cur = byId[active];
  return (
    <div className="glass spot p-4 md:p-5" onMouseMove={spotlight}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-xs text-[color:var(--muted)]">delivery_system.sql</span>
        </div>
        <span className="font-mono text-[11px] text-amber-300 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" /> in progress
        </span>
      </div>
      <svg viewBox={layout.box} className="w-full h-auto" role="img" aria-label="Billing, project tracker, invoicing and Airtable data feed an Azure SQL database, which drives Power BI reporting, deliverables and an audit trail">
        {edges.map(([a, b], i) => {
          const d = pathFor(byId[a], byId[b], layout.vertical);
          const lit = active === a || active === b;
          return (
            <g key={a + b}>
              <path d={d} fill="none" stroke={lit ? '#a78bfa' : 'rgba(255,255,255,0.14)'} strokeWidth={lit ? 1.8 : 1.2} className="flow-path" />
              {!reduced && (
                <circle r="3" fill={byId[b].color}>
                  <animateMotion dur={`${2.2 + (i % 3) * 0.5}s`} repeatCount="indefinite" path={d} begin={`${i * 0.3}s`} />
                </circle>
              )}
            </g>
          );
        })}
        {layout.nodes.map((n) => {
          const on = active === n.id;
          return (
            <g key={n.id} tabIndex={0} role="button" aria-label={`${n.label}: ${n.info}`}
              onMouseEnter={() => setActive(n.id)} onFocus={() => setActive(n.id)} onClick={() => setActive(n.id)}
              style={{ cursor: 'pointer', outline: 'none' }}>
              {on && <rect x={n.x - n.w / 2} y={n.y - H / 2} width={n.w} height={H} rx={9} fill="none" stroke={n.color} className="pulse-ring" />}
              <rect x={n.x - n.w / 2} y={n.y - H / 2} width={n.w} height={H} rx={9}
                fill={on ? `${n.color}26` : 'rgba(15,18,28,0.9)'} stroke={on ? n.color : 'rgba(255,255,255,0.16)'} strokeWidth={1.2} />
              <circle cx={n.x - n.w / 2 + 11} cy={n.y} r={3} fill={n.color} />
              <text x={n.x + 5} y={n.y + 4} textAnchor="middle" fontSize="11" fill="#e8ebf4" fontFamily="JetBrains Mono, monospace">{n.label}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-1 min-h-[68px] rounded-xl border border-white/10 bg-black/30 px-3 py-2 font-mono text-xs md:text-[13px]">
        <span style={{ color: cur.color }}>{cur.label}</span>
        <span className="text-[color:var(--muted)]"> → </span>
        <span className="text-slate-200">{cur.info}</span>
      </div>
      <p className="mt-2 text-[11px] text-[color:var(--muted)] font-mono">hover or tap a node</p>
    </div>
  );
};

export const Hero: React.FC<{ onOpenPalette: () => void }> = ({ onOpenPalette }) => {
  const typed = useTypewriter(profile.rotating);
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const isMac = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform);

  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-16 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center">
        <Reveal>
          <a href="#/experience" onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }} className="chip mb-6 hover:border-emerald-400/40 transition-colors">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
            </span>
            Now: Data Engineer @ PG&amp;E
          </a>
          <h1 className="font-display text-[42px] leading-[1.05] sm:text-6xl md:text-7xl font-bold text-white">
            Hi, I'm <span className="grad-text">Nikhil</span>.
          </h1>
          <p className="font-display mt-5 text-xl md:text-3xl text-slate-200 min-h-[2.6em] sm:min-h-[1.4em]">
            I build <span className="text-emerald-300">{typed}</span><span className="caret ml-0.5" aria-hidden />
          </p>
          <p className="mt-5 text-[15px] md:text-lg text-[color:var(--muted)] max-w-xl leading-relaxed">
            Data engineer with 3+ years of experience and an MS in Data Science. I automate invoicing, billing and
            revenue reconciliation with SQL, Python, dbt and Airflow, and build the dashboards finance teams rely on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#/projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 font-medium text-[#06080e] bg-gradient-to-r from-emerald-300 to-cyan-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.45)] transition-shadow">
              See my work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={`${import.meta.env.BASE_URL}${profile.resume}`} download="Nikhil_Suryawanshi_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-medium text-white border border-white/15 bg-white/5 hover:bg-white/10 transition-colors">
              <Download className="w-4 h-4" /> Resume
            </a>
            <button onClick={onOpenPalette}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-[color:var(--muted)] border border-white/10 hover:text-white hover:border-white/25 transition-colors">
              <Command className="w-4 h-4" /> <span className="kbd">{isMac ? '⌘' : 'Ctrl'}</span><span className="kbd">K</span>
            </button>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <PipelineViz />
        </Reveal>
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-4 md:px-6 mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {heroKpis.map((k, i) => (
          <Reveal key={k.label} delay={i * 90}>
            <div className="glass spot h-full p-4 md:p-6 group" onMouseMove={spotlight}>
              <div className="font-display text-3xl md:text-5xl font-bold tabular-nums" style={{ color: k.accent }}>
                <CountUp value={k.value} prefix={k.prefix} suffix={k.suffix} decimals={k.decimals} active={inView} />
              </div>
              <div className="mt-1 text-sm md:text-base text-white font-medium">{k.label}</div>
              <div className="mt-2 text-xs md:text-sm text-[color:var(--muted)] leading-snug">{k.detail}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
