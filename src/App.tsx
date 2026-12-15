import React, { useState, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { CursorGlow } from './components/CursorGlow';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RecruiterMode } from './components/RecruiterMode';
import { TerminalDrawer } from './components/TerminalDrawer';
import { Project } from './types';
import { Terminal as TerminalIcon } from 'lucide-react';

const Background3D = lazy(() =>
  import('./components/Background3D').then((m) => ({ default: m.Background3D }))
);

const PortfolioContent: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [recruiterMode, setRecruiterMode] = useState<boolean>(false);
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);

  // 3D Animated Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleHeroProjectSelect = (project: Project) => {
    setSelectedProject(project);
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen dark:bg-[#0B0F17] bg-[#F8FAFC] dark:text-[#F8FAFC] text-slate-900 selection:bg-blue-600 dark:selection:bg-[#2563EB] selection:text-white font-sans overflow-x-hidden transition-colors duration-300">
      {/* 3D Glowing Scroll Progress Beam: Light mode (Rich Blue), Dark mode (#2563EB → #3B82F6 → #0EA5E9) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 dark:from-[#2563EB] dark:via-[#3B82F6] dark:to-[#0EA5E9] origin-left z-50 shadow-[0_0_15px_rgba(37,99,235,0.4)] dark:shadow-[0_0_15px_rgba(14,165,233,0.6)]"
        style={{ scaleX }}
      />

      {/* 3D Ambient Canvas Background (Lazy-loaded & disabled in Recruiter Mode) */}
      {!recruiterMode && (
        <Suspense fallback={null}>
          <Background3D />
        </Suspense>
      )}

      {/* Interactive Cursor Spotlight Glow */}
      {!recruiterMode && <CursorGlow />}

      {/* Sticky Header Navigation with Recruiter Mode Switch */}
      <Navbar 
        recruiterMode={recruiterMode} 
        onToggleRecruiterMode={() => setRecruiterMode(prev => !prev)} 
      />

      {/* Conditional Rendering: Recruiter 60-Sec Mode vs Standard Interactive Portfolio */}
      {recruiterMode ? (
        <main className="relative z-10 pt-20">
          <RecruiterMode 
            onClose={() => setRecruiterMode(false)} 
            onOpenProjectModal={(proj) => {
              setSelectedProject(proj);
              setRecruiterMode(false);
            }} 
          />
        </main>
      ) : (
        <main className="relative z-10">
          <Hero onSelectProject={handleHeroProjectSelect} />
          <Projects selectedProject={selectedProject} onSelectProject={setSelectedProject} />
          <Experience />
          <Skills />
          <Education />
          <Certifications />
          <Achievements />
          <About />
          <ResumeSection />
          <Contact />
        </main>
      )}

      {/* Footer */}
      {!recruiterMode && <Footer />}

      {/* Embedded Floating Terminal Toggle Pill (Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={() => setTerminalOpen(prev => !prev)}
          className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full dark:bg-[#151C2B] bg-slate-900 text-slate-100 hover:text-white dark:border-[rgba(255,255,255,0.12)] border-slate-700 border shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer font-mono text-xs"
          title="Open Developer Shell (~ / ` key)"
          aria-label="Open CLI Terminal Drawer"
        >
          <TerminalIcon className="w-4 h-4 text-[#06B6D4] group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline font-bold">CLI Devtools</span>
          <kbd className="px-1.5 py-0.5 text-[9px] rounded bg-white/10 text-slate-300 font-mono">~</kbd>
        </button>
      </div>

      {/* Simulated CLI Terminal Drawer */}
      <TerminalDrawer 
        isOpen={terminalOpen} 
        onClose={() => setTerminalOpen(false)} 
        onOpenRecruiterMode={() => {
          setRecruiterMode(true);
          setTerminalOpen(false);
        }}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
};

export default App;