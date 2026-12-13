import React, { useEffect, useRef, useState } from 'react';
import { CornerDownLeft } from 'lucide-react';
import { funFacts, impactKpis, profile, projects, skillGroups } from '@/data/portfolio';
import { Reveal, SectionHeading, prefersReducedMotion } from './fx';

type Result =
  | { kind: 'table'; cols: string[]; rows: string[][]; ms: number }
  | { kind: 'text'; lines: string[]; error?: boolean };

const fmt = (k: (typeof impactKpis)[number]) => `${k.prefix ?? ''}${k.value}${k.suffix ?? ''}`;

const QUERIES: { label: string; sql: string; run: () => Result }[] = [
  {
    label: 'impact',
    sql: 'SELECT metric, value, source FROM impact ORDER BY wow DESC;',
    run: () => ({
      kind: 'table', ms: 12,
      cols: ['metric', 'value', 'source'],
      rows: [
        ['billing recouped / yr', '$2.9M', 'PG&E'],
        ['reconciliation time', '-80%', 'PG&E'],
        ...impactKpis.map((k) => [k.label, fmt(k), k.detail.split(',')[0]]),
      ],
    }),
  },
  {
    label: 'stack',
    sql: "SELECT tool FROM skills WHERE daily_driver = TRUE;",
    run: () => ({
      kind: 'table', ms: 4,
      cols: ['category', 'tools'],
      rows: skillGroups.map((g) => [g.name, g.items.slice(0, 4).map((i) => i.name.split(' (')[0]).join(', ')]),
    }),
  },
  {
    label: 'projects',
    sql: 'SELECT title, headline_metric FROM projects WHERE featured;',
    run: () => ({
      kind: 'table', ms: 7,
      cols: ['title', 'headline_metric'],
      rows: projects.filter((p) => p.featured).map((p) => [p.title.split(':')[0], p.metrics[1] ?? p.metrics[0]]),
    }),
  },
  {
    label: 'hire_me',
    sql: "SELECT * FROM nikhil WHERE open_to = 'conversations';",
    run: () => ({
      kind: 'table', ms: 1,
      cols: ['field', 'value'],
      rows: [
        ['role', 'Data Engineer'],
        ['based_in', profile.location],
        ['email', profile.email],
        ['interests', 'data platforms, finance data, GenAI for analytics'],
      ],
    }),
  },
  {
    label: 'fun_fact',
    sql: 'SELECT fact FROM nikhil ORDER BY RANDOM() LIMIT 1;',
    run: () => ({ kind: 'text', lines: [funFacts[Math.floor(Math.random() * funFacts.length)]] }),
  },
];

const match = (q: string) => {
  const s = q.toLowerCase();
  if (/help|\?|show tables|\\dt/.test(s)) return 'help';
  if (/impact|kpi|metric|result/.test(s)) return 'impact';
  if (/stack|skill|tool|tech/.test(s)) return 'stack';
  if (/project|work|portfolio/.test(s)) return 'projects';
  if (/hire|contact|email|open|job|available/.test(s)) return 'hire_me';
  if (/fun|random|fact|joke/.test(s)) return 'fun_fact';
  if (/drop|delete|truncate/.test(s)) return 'nope';
  return null;
};

type Entry = { sql: string; result: Result | null };

export const Terminal: React.FC = () => {
  const [history, setHistory] = useState<Entry[]>([]);
  const [typing, setTyping] = useState('');
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [history, typing]);

  const exec = (sql: string, key: string | null) => {
    if (busy) return;
    let result: Result;
    if (key === 'help') result = { kind: 'text', lines: ['tables: impact, skills, projects, nikhil', 'try: SELECT * FROM impact;  or click a query chip above'] };
    else if (key === 'nope') result = { kind: 'text', error: true, lines: ["ERROR: permission denied. Nice try, though. I put data quality checks on everything."] };
    else if (key) result = QUERIES.find((q) => q.label === key)!.run();
    else result = { kind: 'text', error: true, lines: [`ERROR: relation does not exist`, `HINT: try "help", or ask about impact, stack, projects or hire_me`] };

    if (prefersReducedMotion()) { setHistory((h) => [...h, { sql, result }].slice(-4)); return; }
    setBusy(true);
    let i = 0;
    const iv = setInterval(() => {
      i += 2;
      setTyping(sql.slice(0, i));
      if (i >= sql.length) {
        clearInterval(iv);
        setTimeout(() => {
          setTyping('');
          setHistory((h) => [...h, { sql, result }].slice(-4));
          setBusy(false);
        }, 220);
      }
    }, 14);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput('');
    exec(q, match(q));
  };

  return (
    <section id="terminal" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading label="// interactive" title={<>Query my <span className="grad-text">career</span></>}
          sub="I spend my days in SQL, so here's my resume as a database. Click a query or type your own." />
        <Reveal>
          <div className="glass overflow-hidden">
            <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-white/10 bg-black/30">
              <span className="font-mono text-xs text-[color:var(--muted)] mr-2">nikhil@warehouse:~$</span>
              {QUERIES.map((q) => (
                <button key={q.label} onClick={() => exec(q.sql, q.label)} disabled={busy}
                  className="font-mono text-xs px-2.5 py-1 rounded-md border border-white/10 bg-white/5 text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300 disabled:opacity-50 transition-colors">
                  {q.label}
                </button>
              ))}
            </div>
            <div ref={bodyRef} className="font-mono text-[12.5px] md:text-sm p-4 md:p-5 h-[340px] md:h-[380px] overflow-y-auto space-y-5" aria-live="polite">
              {history.length === 0 && !typing && (
                <div className="text-[color:var(--muted)] leading-relaxed">
                  <div>-- connected to <span className="text-emerald-300">nikhil_career</span> (read-only, obviously)</div>
                  <div>-- 4 tables · 7 roles · 12 projects · 0 unreconciled invoices</div>
                  <div className="mt-3">-- pick a query above, or type <span className="text-white">help</span> below ↓</div>
                </div>
              )}
              {history.map((h, idx) => (
                <div key={idx}>
                  <div><span className="text-emerald-400">❯</span> <span className="text-sky-300">{h.sql}</span></div>
                  {h.result && <ResultView r={h.result} />}
                </div>
              ))}
              {typing && <div><span className="text-emerald-400">❯</span> <span className="text-sky-300">{typing}</span><span className="caret ml-0.5" /></div>}
            </div>
            <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/10 px-4 py-3 bg-black/30">
              <span className="font-mono text-emerald-400">❯</span>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="SELECT * FROM impact;"
                aria-label="Type a SQL query"
                className="flex-1 bg-transparent font-mono text-sm text-white placeholder:text-slate-500 outline-none" />
              <button type="submit" className="kbd flex items-center gap-1 hover:text-white" aria-label="Run query">
                <CornerDownLeft className="w-3 h-3" /> run
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const ResultView: React.FC<{ r: Result }> = ({ r }) => {
  if (r.kind === 'text') {
    return <div className={`mt-2 ${r.error ? 'text-rose-400' : 'text-amber-200'}`}>{r.lines.map((l) => <div key={l}>{l}</div>)}</div>;
  }
  return (
    <div className="mt-2 overflow-x-auto">
      <table className="min-w-full text-left">
        <thead>
          <tr>{r.cols.map((c) => <th key={c} className="pr-6 pb-1 font-normal text-violet-300 border-b border-white/10 whitespace-nowrap">{c}</th>)}</tr>
        </thead>
        <tbody>
          {r.rows.map((row, i) => (
            <tr key={i} className="hover:bg-white/5">
              {row.map((c, j) => <td key={j} className={`pr-6 py-0.5 ${j === 1 ? 'text-emerald-300' : 'text-slate-300'} whitespace-nowrap`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-1 text-[color:var(--muted)]">({r.rows.length} rows, {r.ms} ms)</div>
    </div>
  );
};
