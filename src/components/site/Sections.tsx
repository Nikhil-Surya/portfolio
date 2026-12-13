import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Github, Linkedin, Lock, Mail, MapPin, Send, X, ExternalLink, GraduationCap } from 'lucide-react';
import { deliverySystem, education, experiences, funFacts, impactKpis, profile, projects, skillGroups, type Project, type ProjectCategory } from '@/data/portfolio';
import { CountUp, Reveal, SectionHeading, spotlight, useInView, useTilt } from './fx';

const base = import.meta.env.BASE_URL;

/* ================= Experience ================= */
export const ExperienceSection: React.FC = () => {
  const [open, setOpen] = useState(0);
  const [showEarlier, setShowEarlier] = useState(false);
  const list = experiences.filter((e) => showEarlier || !e.earlier);
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <section id="experience" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading label="// experience" title={<>Where I've <span className="grad-text">shipped</span></>}
          sub="Real-world impact, from billing automation at a utility to RAG pipelines for a nonprofit. Click a role for the details." />

        <div className="relative">
          <div className="timeline-line absolute left-[19px] md:left-[23px] top-2 bottom-2 w-px" aria-hidden />
          <ol className="space-y-4">
            {list.map((e, i) => {
              const isOpen = open === i;
              return (
                <Reveal as="li" key={e.role + e.period} delay={Math.min(i, 4) * 60} className="relative pl-12 md:pl-16">
                  <div className="absolute left-0 top-4 md:top-5">
                    {e.logo ? (
                      <img src={`${base}${e.logo}`} alt="" className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white object-contain p-1 ring-1 ring-white/20" />
                    ) : (
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl grid place-items-center font-display font-bold text-[13px] md:text-sm text-[#06080e] bg-gradient-to-br from-emerald-300 to-violet-300 ring-1 ring-white/20">
                        {e.short.slice(0, 4)}
                      </div>
                    )}
                    {e.current && <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#06080e] animate-pulse" />}
                  </div>
                  <div className={`glass spot transition-colors ${isOpen ? 'border-white/20' : ''}`} onMouseMove={spotlight}>
                    <button className="w-full text-left p-4 md:p-6" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                        <div>
                          <h3 className="font-display text-lg md:text-xl font-semibold text-white">
                            {e.role} <span className="text-[color:var(--muted)] font-normal">@</span> {e.company}
                          </h3>
                          <div className="mt-1 text-xs md:text-sm text-[color:var(--muted)] font-mono">{e.period} · {e.location}</div>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-slate-400 mt-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </div>
                      <p className="mt-3 text-sm md:text-[15px] text-slate-300 leading-relaxed">{e.summary}</p>
                      <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 text-xs md:text-sm text-emerald-300 font-mono">
                        {e.impact}
                      </div>
                    </button>
                    <div className={`grid transition-all duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <div className="px-4 md:px-6 pb-5 md:pb-6 border-t border-white/10 pt-4">
                          <ul className="space-y-2.5">
                            {e.highlights.map((h) => (
                              <li key={h} className="flex gap-3 text-sm md:text-[15px] text-slate-300 leading-relaxed">
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          {e.showDeliverySystem && (
                            <div className="mt-5 rounded-xl border border-amber-300/20 bg-black/25 p-4 md:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-display font-semibold text-white">Azure SQL delivery system</h4>
                                <span className="font-mono text-[11px] text-amber-300 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" /> in progress
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-[color:var(--muted)]">What changes once it's implemented:</p>
                              <dl className="mt-3 divide-y divide-white/10">
                                {deliverySystem.map((d) => (
                                  <div key={d.id} className="py-2.5 grid md:grid-cols-[210px_1fr] gap-x-5 gap-y-0.5 text-sm">
                                    <dt className="text-white">{d.area}</dt>
                                    <dd className="text-slate-300">{d.outcome}</dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          )}
                          <div className="mt-4 flex flex-wrap gap-2">
                            {e.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
          <div className="pl-12 md:pl-16 mt-4">
            <button onClick={() => setShowEarlier((v) => !v)} className="chip hover:text-white hover:border-white/25 transition-colors">
              {showEarlier ? 'Hide earlier roles' : '+ Show earlier roles (RIT teaching, MASS Technologies)'}
            </button>
          </div>
        </div>

        {/* Impact summary */}
        <div ref={ref} className="mt-16">
          <Reveal><h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-6">Impact summary</h3></Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {impactKpis.map((k, i) => (
              <Reveal key={k.label} delay={i * 70}>
                <div className="glass spot h-full p-4 md:p-6" onMouseMove={spotlight}>
                  <div className="font-display text-3xl md:text-4xl font-bold tabular-nums" style={{ color: k.accent }}>
                    <CountUp value={k.value} prefix={k.prefix} suffix={k.suffix} decimals={k.decimals} active={inView} />
                  </div>
                  <div className="mt-1 text-sm md:text-base text-white">{k.label}</div>
                  <div className="mt-1.5 text-xs md:text-sm text-[color:var(--muted)]">{k.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= Projects ================= */
const catColor: Record<ProjectCategory, string> = {
  'Data Engineering': '#34d399',
  'Analytics': '#60a5fa',
  'AI / ML': '#f472b6',
};

const ProjectCard: React.FC<{ p: Project; onOpen: () => void }> = ({ p, onOpen }) => {
  const tilt = useTilt(5);
  return (
    <div {...tilt} className="glass spot h-full transition-transform duration-200 will-change-transform">
      <button onClick={onOpen} className="w-full h-full text-left p-5 md:p-6 flex flex-col" aria-label={`Open details for ${p.title}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="text-3xl" aria-hidden>{p.emoji}</div>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded-full border" style={{ color: catColor[p.category], borderColor: `${catColor[p.category]}55`, background: `${catColor[p.category]}12` }}>
            {p.category}
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg md:text-xl font-semibold text-white leading-snug">{p.title}</h3>
        <p className="mt-1.5 text-sm text-[color:var(--muted)]">{p.tagline}</p>
        <div className="mt-4 font-display text-xl font-bold" style={{ color: catColor[p.category] }}>{p.metrics[1] ?? p.metrics[0]}</div>
        <div className="mt-4 flex flex-wrap gap-1.5 pt-4 mt-auto border-t border-white/10">
          {p.tech.map((t) => <span key={t} className="font-mono text-[11px] text-slate-400">#{t.replace(/\s+/g, '')}</span>)}
        </div>
      </button>
    </div>
  );
};

const ProjectModal: React.FC<{ p: Project; onClose: () => void }> = ({ p, onClose }) => {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  const c = catColor[p.category];
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="glass w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 md:p-8 bg-[#0b0f19]/95 animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div className="text-4xl">{p.emoji}</div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white" aria-label="Close"><X className="w-5 h-5" /></button>
        </div>
        <span className="mt-3 inline-block font-mono text-xs" style={{ color: c }}>{p.category}</span>
        <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-white">{p.title}</h3>
        <p className="mt-4 text-slate-300 leading-relaxed">{p.description}</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {p.metrics.map((m) => (
            <div key={m} className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white text-center">{m}</div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-7 flex flex-wrap gap-3">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-[#06080e] bg-white hover:bg-slate-200">
              <Github className="w-4 h-4" /> View code
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-slate-400 border border-white/10">
              <Lock className="w-4 h-4" /> Code available on request
            </span>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white border border-white/15 hover:bg-white/10">
              <ExternalLink className="w-4 h-4" /> Live demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [openP, setOpenP] = useState<Project | null>(null);
  const cats: ('All' | ProjectCategory)[] = ['All', 'Data Engineering', 'Analytics', 'AI / ML'];
  const shown = useMemo(() => projects.filter((p) => filter === 'All' || p.category === filter), [filter]);

  return (
    <section id="projects" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading label="// projects" title={<>Things I've <span className="grad-text">built</span></>}
          sub="Case studies with real numbers. Filter by type, then open a card for the full story." />
        <Reveal className="mb-8 flex flex-wrap gap-2">
          {cats.map((c) => {
            const n = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
            const on = filter === c;
            return (
              <button key={c} onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-sm border transition-all ${on ? 'bg-white text-[#06080e] border-white' : 'border-white/15 text-slate-300 hover:border-white/30 hover:text-white'}`}>
                {c} <span className={`ml-1 font-mono text-xs ${on ? 'text-slate-500' : 'text-slate-500'}`}>{n}</span>
              </button>
            );
          })}
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 80} className="h-full">
              <ProjectCard p={p} onOpen={() => setOpenP(p)} />
            </Reveal>
          ))}
        </div>
      </div>
      {openP && <ProjectModal p={openP} onClose={() => setOpenP(null)} />}
    </section>
  );
};

/* ================= Skills ================= */
export const SkillsSection: React.FC = () => {
  const [tab, setTab] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const g = skillGroups[tab];
  const all = skillGroups.flatMap((s) => s.items.map((i) => i.name.split(' (')[0]));

  return (
    <section id="skills" className="relative py-20 md:py-28 scroll-mt-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading label="// toolkit" title={<>The <span className="grad-text">stack</span></>} sub="What I reach for, and how deep I go with each." />
        <div className="grid lg:grid-cols-[260px_1fr] gap-4 md:gap-6" ref={ref}>
          <Reveal>
            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-1 px-1">
              {skillGroups.map((s, i) => (
                <button key={s.name} onClick={() => setTab(i)}
                  className={`shrink-0 text-left rounded-xl px-4 py-3 border transition-all ${tab === i ? 'bg-white/10 border-white/25 text-white' : 'border-white/10 text-slate-400 hover:text-white hover:border-white/20'}`}>
                  <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: s.color }} />
                  {s.name}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="glass p-5 md:p-7 min-h-[320px]">
              <div className="space-y-5" key={tab}>
                {g.items.map((s, i) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm md:text-[15px] mb-2">
                      <span className="text-white">{s.name}</span>
                      <span className="font-mono text-slate-400">{s.level}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full rounded-full transition-[width] duration-1000 ease-out"
                        style={{ width: inView ? `${s.level}%` : '0%', transitionDelay: `${i * 80}ms`, background: `linear-gradient(90deg, ${g.color}66, ${g.color})`, boxShadow: `0 0 16px ${g.color}55` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-12 relative" aria-hidden>
        <div className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#06080e] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#06080e] to-transparent" />
        <div className="marquee">
          {[...all, ...all].map((s, i) => <span key={i} className="chip whitespace-nowrap text-sm px-4 py-2">{s}</span>)}
        </div>
      </div>
    </section>
  );
};

/* ================= About ================= */
export const AboutSection: React.FC = () => (
  <section id="about" className="relative py-20 md:py-28 scroll-mt-16">
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <SectionHeading label="// about" title={<>The engineer behind the <span className="grad-text">pipelines</span></>} />
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4 md:gap-6">
        <Reveal>
          <div className="glass p-6 md:p-8 h-full space-y-4 text-slate-300 leading-relaxed text-[15px] md:text-base">
            <p>
              My love for data started with a fascination for math problems. That curiosity led me to statistics, then a
              Master's in Data Science at <span className="text-white">RIT</span>, and eventually into building the systems decisions run on.
            </p>
            <p>
              Today I'm a <span className="text-white">Data Engineer at PG&amp;E</span> through Insight Global, automating invoicing, billing and
              revenue reconciliation across 64 projects. I cleared a 5-6 month backlog, cut reconciliation time 80%, and
              recoup about <span className="text-emerald-300">$2.9M a year</span> by catching bad burden rates before they hit the books.
            </p>
            <p>
              Before that I built a Llama RAG matching engine at Saayam for All, analyzed post-acquisition ERP data for
              Coherent's C-Suite, and shipped dashboards for 20+ clients at SankalpSoft. Throughout, I keep asking whether the numbers actually tie out.
            </p>
            <div className="pt-2 grid sm:grid-cols-2 gap-2">
              {funFacts.map((f) => <div key={f} className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-sm">{f}</div>)}
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4">
          <Reveal delay={100}>
            <div className="glass overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:max-w-none w-full p-1.5">
              <img src={`${base}Portfolio_Photo.jpeg`} alt="Nikhil Suryawanshi" className="w-full h-full object-cover object-center rounded-[16px]" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="glass p-5 md:p-6 space-y-4">
              <div className="flex items-center gap-2 text-white font-display font-semibold"><GraduationCap className="w-5 h-5 text-violet-300" /> Education</div>
              {education.map((ed) => (
                <div key={ed.school} className="border-l-2 border-violet-400/40 pl-3">
                  <div className="text-white text-sm md:text-[15px]">{ed.degree}</div>
                  <div className="text-sm text-[color:var(--muted)]">{ed.school}</div>
                  <div className="font-mono text-xs text-slate-400 mt-0.5">{ed.period} · GPA {ed.gpa}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

/* ================= Contact ================= */
export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', message: '' });
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name || 'your portfolio'}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading label="// contact" title={<>Let's <span className="grad-text">connect</span></>}
          sub="Hiring for data engineering, building a data platform, or want to talk finance data and GenAI? I usually reply within a day." />
        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          <Reveal>
            <div className="glass spot p-6 md:p-8 h-full flex flex-col" onMouseMove={spotlight}>
              <button onClick={copy} className="group text-left">
                <div className="font-mono text-xs text-[color:var(--muted)] mb-2">email · click to copy</div>
                <div className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white break-all flex items-center gap-3">
                  {profile.email}
                  {copied ? <Check className="w-5 h-5 text-emerald-400 shrink-0" /> : <Copy className="w-5 h-5 text-slate-500 group-hover:text-white shrink-0" />}
                </div>
                <div className={`mt-1 text-sm text-emerald-400 transition-opacity ${copied ? 'opacity-100' : 'opacity-0'}`} aria-live="polite">Copied to clipboard ✓</div>
              </button>
              <div className="mt-6 space-y-3 text-slate-300">
                <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-violet-300" /> {profile.location} · open to relocation</div>
                <div className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-emerald-400 ml-1 mr-1" /> Open to Data Engineering &amp; Analytics Engineering roles</div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 mt-auto pt-8">
                {[
                  { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin },
                  { href: profile.github, label: 'GitHub', icon: Github },
                ].map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors">
                    <l.icon className="w-4 h-4" /> {l.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <form onSubmit={send} className="glass p-6 md:p-8 h-full flex flex-col gap-4">
              <div className="font-display text-xl font-semibold text-white flex items-center gap-2"><Mail className="w-5 h-5 text-emerald-300" /> Send a message</div>
              <label className="block">
                <span className="text-sm text-[color:var(--muted)]">Your name</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-white outline-none focus:border-emerald-400/60 transition-colors" />
              </label>
              <label className="block flex-1">
                <span className="text-sm text-[color:var(--muted)]">Message</span>
                <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full h-[calc(100%-1.75rem)] min-h-[130px] rounded-xl bg-black/30 border border-white/10 px-4 py-3 text-white outline-none focus:border-emerald-400/60 transition-colors resize-none" />
              </label>
              <button type="submit" className="group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-[#06080e] bg-gradient-to-r from-emerald-300 to-cyan-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.45)] transition-shadow">
                Open in my email app <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
      <footer className="max-w-6xl mx-auto px-4 md:px-6 mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-sm text-[color:var(--muted)]">
        <span>© {new Date().getFullYear()} Nikhil Suryawanshi</span>
        <span className="font-mono text-xs">built with React · Tailwind · too much coffee</span>
      </footer>
    </section>
  );
};
