import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { BlogSection } from './components/BlogSection';
import { ContactFooter } from './components/ContactFooter';
import { PortfolioAssistant } from './components/PortfolioAssistant';
import type { RoleLens } from './data/content';

const LENS_CYCLE: RoleLens[] = ['all', 'ai', 'cloud', 'automation'];
const OBSERVED_SECTIONS = ['projects', 'experience', 'skills', 'about', 'education', 'contact'];

export default function App() {
  const [heroLens, setHeroLens] = useState<RoleLens>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loopPaused, setLoopPaused] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Sync dark mode class with localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  // Smooth auto-circulation across Hero pills every 2.6s while at top
  useEffect(() => {
    if (loopPaused || searchQuery.trim().length > 0) return;

    const timer = window.setInterval(() => {
      if (window.scrollY > 550) return;
      setHeroLens((prev) => {
        const nextIdx = (LENS_CYCLE.indexOf(prev) + 1) % LENS_CYCLE.length;
        return LENS_CYCLE[nextIdx];
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, [loopPaused, searchQuery]);

  // Active section highlight via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    for (const id of OBSERVED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection('top');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#33332e] transition-colors dark:bg-[#111214] dark:text-[#e5e5e0]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Exact 9-Section Order: Hero -> Projects -> Experience -> Skills -> About -> Education -> Blog -> Contact -> Footer */}
      <main>
        <HeroSection
          activeLens={heroLens}
          onChangeLens={setHeroLens}
          onPauseLoop={setLoopPaused}
        />
        <ProjectsSection searchQuery={searchQuery} />
        <ExperienceSection activeLens="all" />
        <SkillsSection activeLens="all" searchQuery={searchQuery} />
        <AboutSection />
        <EducationSection />
        <BlogSection />
      </main>

      <ContactFooter />
      <PortfolioAssistant />
    </div>
  );
}
