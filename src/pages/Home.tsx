import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Background, ScrollProgress } from '@/components/site/fx';
import { Nav, CommandPalette, scrollToId, SECTIONS } from '@/components/site/Chrome';
import { Hero } from '@/components/site/Hero';
import { Terminal } from '@/components/site/Terminal';
import { AboutSection, ContactSection, ExperienceSection, ProjectsSection, SkillsSection } from '@/components/site/Sections';

const Home: React.FC = () => {
  const [palette, setPalette] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add('site');
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Old links like #/projects or #/experience still land on the right section.
  useEffect(() => {
    const id = location.pathname.replace(/^\//, '');
    if (id && SECTIONS.some((s) => s.id === id)) setTimeout(() => scrollToId(id), 120);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Background />
      <Nav onOpenPalette={() => setPalette(true)} />
      <main className="relative z-10">
        <Hero onOpenPalette={() => setPalette(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <Terminal />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
};

export default Home;
