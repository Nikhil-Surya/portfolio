import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Command, Download, Github, Linkedin, Mail, Menu, Search, X, Copy, Terminal as TermIcon, Home, Briefcase, FolderGit2, User, Wrench, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';

export const SECTIONS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'terminal', label: 'Query', icon: TermIcon },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'about', label: 'About', icon: User },
  { id: 'contact', label: 'Contact', icon: Send },
];

export const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const useActiveSection = () => {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
};

export const Nav: React.FC<{ onOpenPalette: () => void }> = ({ onOpenPalette }) => {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const go = (id: string) => { setOpen(false); scrollToId(id); };

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3">
      <nav className={`mx-auto max-w-6xl flex items-center justify-between gap-3 rounded-2xl px-3 md:px-4 py-2.5 border transition-all duration-300 ${scrolled || open ? 'bg-[#0b0f19]/80 border-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.4)]' : 'bg-transparent border-transparent'}`}>
        <button onClick={() => go('home')} className="flex items-center gap-2.5 group" aria-label="Back to top">
          <span className="w-8 h-8 rounded-lg grid place-items-center font-display font-bold text-sm text-[#06080e] bg-gradient-to-br from-emerald-300 via-cyan-300 to-violet-300 group-hover:rotate-6 transition-transform">NS</span>
          <span className="font-display font-semibold text-white hidden sm:inline">Nikhil Suryawanshi</span>
        </button>
        <div className="hidden lg:flex items-center gap-1 rounded-xl bg-white/5 border border-white/10 p-1">
          {SECTIONS.slice(1).map((s) => (
            <button key={s.id} onClick={() => go(s.id)}
              className={`relative px-3 py-1.5 rounded-lg text-sm transition-colors ${active === s.id ? 'text-[#06080e] bg-white' : 'text-slate-300 hover:text-white'}`}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={onOpenPalette} className="hidden md:inline-flex items-center gap-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-400 hover:text-white hover:border-white/25 transition-colors" aria-label="Open command palette">
            <Search className="w-3.5 h-3.5" /> Search <span className="kbd">Ctrl K</span>
          </button>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10" aria-label="GitHub"><Github className="w-4 h-4" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a>
          <button onClick={() => setOpen((v) => !v)} className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="lg:hidden mx-auto max-w-6xl mt-2 rounded-2xl border border-white/10 bg-[#0b0f19]/95 backdrop-blur-xl p-2 animate-in slide-in-from-top-2 fade-in duration-200">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => go(s.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left ${active === s.id ? 'bg-white/10 text-white' : 'text-slate-300'}`}>
              <s.icon className="w-4 h-4" /> {s.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

type Action = { id: string; label: string; hint?: string; icon: React.ComponentType<{ className?: string }>; run: () => void };

export const CommandPalette: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = useMemo(() => [
    ...SECTIONS.map((s) => ({ id: s.id, label: `Go to ${s.label}`, hint: 'section', icon: s.icon, run: () => scrollToId(s.id) })),
    { id: 'resume', label: 'Download resume', hint: 'pdf', icon: Download, run: () => {
      const a = document.createElement('a');
      a.href = `${import.meta.env.BASE_URL}${profile.resume}`; a.download = 'Nikhil_Suryawanshi_Resume.pdf'; a.click();
    } },
    { id: 'copy', label: 'Copy email address', hint: profile.email, icon: Copy, run: () => {
      navigator.clipboard?.writeText(profile.email).then(() => { setToast('Email copied ✓'); setTimeout(() => setToast(''), 1600); }).catch(() => undefined);
    } },
    { id: 'mail', label: 'Send an email', hint: 'mailto', icon: Mail, run: () => { window.location.href = `mailto:${profile.email}`; } },
    { id: 'li', label: 'Open LinkedIn', hint: 'external', icon: Linkedin, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
    { id: 'gh', label: 'Open GitHub', hint: 'external', icon: Github, run: () => window.open(profile.github, '_blank', 'noopener') },
  ], []);

  const list = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()) || a.hint?.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) { setQ(''); setSel(0); setTimeout(() => inputRef.current?.focus(), 10); }
  }, [open]);
  useEffect(() => setSel(0), [q]);

  const runAt = (i: number) => {
    const a = list[i];
    if (!a) return;
    a.run();
    if (a.id !== 'copy') onClose();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); runAt(sel); }
    else if (e.key === 'Escape') onClose();
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0b0f19]/95 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Command className="w-4 h-4 text-violet-300" />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Type a command or search…"
            className="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none" aria-label="Search commands" />
          <span className="kbd">esc</span>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
          {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No results. Try "resume".</li>}
          {list.map((a, i) => (
            <li key={a.id} role="option" aria-selected={i === sel}>
              <button onMouseEnter={() => setSel(i)} onClick={() => runAt(i)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm ${i === sel ? 'bg-white/10 text-white' : 'text-slate-300'}`}>
                <a.icon className="w-4 h-4 text-slate-400" />
                <span className="flex-1">{a.label}</span>
                {a.hint && <span className="font-mono text-[11px] text-slate-500 truncate max-w-[45%]">{a.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="px-4 py-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>↑↓ navigate · ↵ select</span>
          <span className="text-emerald-400">{toast}</span>
        </div>
      </div>
    </div>
  );
};
