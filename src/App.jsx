import React, { useEffect, useState } from 'react';
import { CONTENT } from './data/portfolioData';
import { BackdropEffects, SectionDivider } from './components/BackdropEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { CertificateModal, CvModal, ProjectDetailModal } from './components/Modals';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('vi');
  const [theme, setTheme] = useState('light');
  const [activeSection, setActiveSection] = useState('about');
  const [cvOpen, setCvOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = ['about', 'experience', 'projects', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = '';
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          current = sectionIds[i];
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <BackdropEffects />

      <Navbar
        navItems={t.nav}
        activeSection={activeSection}
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main>
        <Hero t={t.hero} onOpenCv={() => setCvOpen(true)} />
        <SectionDivider />
        <About t={t.about} />
        <SectionDivider />
        <Experience t={t.experience} onOpenCert={() => setCertOpen(true)} />
        <SectionDivider />
        <Skills t={t.skills} />
        <SectionDivider />
        <Projects t={t.projects} onSelectProject={setSelectedProject} />
        <SectionDivider />
        <Contact t={t.contact} />
      </main>

      <Footer t={t.footer} />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} t={t.modals} />
      <CertificateModal open={certOpen} onClose={() => setCertOpen(false)} t={t.modals} />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        t={t.modals}
      />
    </div>
  );
}
