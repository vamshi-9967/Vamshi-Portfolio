import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Moon, Sun, Search, Command, Zap } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { CommandPalette } from './CommandPalette';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  recruiterMode: boolean;
  onToggleRecruiterMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ recruiterMode, onToggleRecruiterMode }) => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionElements = NAV_ITEMS.map(item => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      const scrollPos = window.scrollY + 200;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el) {
          const top = item.el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'dark:bg-[#0B1020]/90 bg-white/90 backdrop-blur-md dark:border-b dark:border-[#1F2937] border-b border-slate-200 py-3 shadow-lg dark:shadow-black/40 shadow-slate-200/50'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Monogram */}
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-1.5 group cursor-pointer focus:outline-none"
              aria-label="Vamshi Chandra Home"
            >
              <span className="font-display text-2xl font-black tracking-tight dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors">
                V
              </span>
              <span className="font-display text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 dark:from-[#2563EB] dark:via-[#3B82F6] dark:to-[#0EA5E9]">
                C
              </span>
              <span className="font-display text-2xl font-black tracking-tight dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors">
                V
              </span>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-1.5 rounded-full text-xs xl:text-sm transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-blue-700 dark:text-[#06B6D4] bg-blue-50 dark:bg-[#2563EB]/15 border border-blue-200 dark:border-[#2563EB]/35 shadow-sm font-semibold'
                        : 'dark:text-[#94A3B8] text-slate-700 dark:hover:text-[#F8FAFC] hover:text-blue-600 dark:hover:bg-[#111827] hover:bg-slate-100 font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Actions: Command Palette, Theme Toggle & Download CV */}
            <div className="hidden sm:flex items-center gap-2.5">
              {/* Recruiter 60-Sec Mode Toggle */}
              <button
                onClick={onToggleRecruiterMode}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                  recruiterMode
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-400/30'
                    : 'dark:bg-[#151C2B] bg-slate-100 dark:text-[#F8FAFC] text-slate-800 dark:border-[rgba(255,255,255,0.08)] border-slate-300 hover:border-amber-400 hover:text-amber-500'
                }`}
                title="Toggle Recruiter 60-Second Overview Mode"
              >
                <Zap className="w-3.5 h-3.5 fill-current text-amber-500" />
                <span className="hidden xl:inline">Recruiter 60s Mode</span>
                <span className="xl:hidden">60s</span>
              </button>

              {/* Cmd+K Quick Search Button */}
              <button
                onClick={() => setCommandPaletteOpen(true)}
                title="Quick Command Palette (Ctrl+K)"
                aria-label="Open Command Palette"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl dark:bg-[#111827] bg-white dark:text-[#94A3B8] text-slate-700 hover:text-blue-600 dark:hover:text-[#06B6D4] dark:border-[#1F2937] border-slate-200 border text-xs transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
              >
                <Search className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                <span className="hidden xl:inline font-medium">Search</span>
                <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono rounded dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-500 dark:border-[#1F2937] border-slate-300 border">
                  <Command className="w-2.5 h-2.5 text-blue-600 dark:text-[#06B6D4]" />K
                </kbd>
              </button>

              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="p-2.5 rounded-xl dark:bg-[#111827] bg-white text-blue-600 dark:text-[#06B6D4] dark:hover:text-[#F8FAFC] hover:text-slate-900 dark:border-[#1F2937] border-slate-200 border transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-sm"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400 animate-in spin-in-90 duration-300" />
                ) : (
                  <Moon className="w-4 h-4 text-blue-600 animate-in spin-in-90 duration-300" />
                )}
              </button>

              {/* Download CV Button */}
              <a
                href={personalInfo.resumePath}
                download="Vamshi_Chandra_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs xl:text-sm font-medium rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white shadow-lg shadow-blue-500/25 dark:shadow-[#2563EB]/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border border-blue-500/40 dark:border-[#2563EB]/50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setCommandPaletteOpen(true)}
                aria-label="Open Command Search"
                className="p-2 rounded-lg dark:bg-[#111827] bg-white text-[#06B6D4] dark:border-[#1F2937] border-slate-200 border"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="p-2 rounded-lg dark:bg-[#111827] bg-white text-[#06B6D4] dark:border-[#1F2937] border-slate-200 border"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-600" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg dark:text-[#94A3B8] text-slate-700 dark:hover:text-[#F8FAFC] hover:text-slate-900 dark:bg-[#111827] bg-white dark:border-[#1F2937] border-slate-200 border focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-[#06B6D4]" /> : <Menu className="w-6 h-6 text-[#06B6D4]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden dark:bg-[#0B1020]/95 bg-white/95 backdrop-blur-xl dark:border-b dark:border-[#1F2937] border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-blue-700 dark:text-[#06B6D4] bg-blue-50 dark:bg-[#2563EB]/20 border-l-2 border-blue-600 dark:border-[#06B6D4] font-semibold'
                        : 'dark:text-[#94A3B8] text-slate-700 dark:hover:text-[#F8FAFC] hover:text-blue-600 dark:hover:bg-[#111827] hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-3 mt-2 dark:border-t dark:border-[#1F2937] border-t border-slate-200 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCommandPaletteOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg dark:bg-[#111827] bg-slate-100 dark:text-[#F8FAFC] text-slate-900 dark:border-[#1F2937] border-slate-200 border text-sm font-medium"
                >
                  <Search className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                  <span>Command Palette (Ctrl+K)</span>
                </button>

                <a
                  href={personalInfo.resumePath}
                  download="Vamshi_Chandra_Resume.pdf"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-sm font-medium shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/30"
                >
                  <Download className="w-4 h-4 text-white" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Recruiter Command Palette Modal */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
      />
    </>
  );
};
