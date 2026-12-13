import React, { useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** True once the element has scrolled into view. */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'li' }> = ({
  children, delay = 0, className = '', as = 'div',
}) => {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  const Tag = as as 'div';
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
};

/** Sets --mx/--my on the element so the .spot gradient follows the cursor. */
export const spotlight = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

/** Subtle 3D tilt toward the cursor. */
export const useTilt = (max = 6) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    spotlight(e);
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-2px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return { ref, onMouseMove: onMove, onMouseLeave: onLeave };
};

export const CountUp: React.FC<{ value: number; prefix?: string; suffix?: string; decimals?: number; active: boolean }> = ({
  value, prefix = '', suffix = '', decimals = 0, active,
}) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) { setN(value); return; }
    let raf = 0;
    let start: number | null = null;
    const dur = 1600;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / dur, 1);
      setN(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value]);
  return <>{prefix}{n.toFixed(decimals)}{suffix}</>;
};

export const Background: React.FC = () => {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const move = (e: PointerEvent) => {
      if (glow.current) {
        glow.current.style.left = `${e.clientX}px`;
        glow.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <>
      <div className="aurora" aria-hidden><span /><span /><span /></div>
      <div className="bg-grid" aria-hidden />
      <div ref={glow} className="cursor-glow hidden md:block" aria-hidden style={{ left: -999, top: -999 }} />
    </>
  );
};

export const ScrollProgress: React.FC = () => {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60]" aria-hidden>
      <div className="h-full origin-left" style={{ transform: `scaleX(${p})`, background: 'linear-gradient(90deg,#34d399,#60a5fa,#a78bfa,#f472b6)' }} />
    </div>
  );
};

export const SectionHeading: React.FC<{ label: string; title: React.ReactNode; sub?: string }> = ({ label, title, sub }) => (
  <Reveal className="mb-10 md:mb-14">
    <div className="section-label mb-3">{label}</div>
    <h2 className="font-display text-3xl md:text-5xl font-bold text-white">{title}</h2>
    {sub && <p className="mt-3 text-[15px] md:text-lg text-[color:var(--muted)] max-w-2xl">{sub}</p>}
  </Reveal>
);
