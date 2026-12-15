import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-white py-12 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center font-black text-xl dark:text-white text-slate-900">
              <span>V</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 dark:from-[#2563EB] dark:via-[#3B82F6] dark:to-[#0EA5E9]">
                C
              </span>
              <span>V</span>
            </div>
            <span className="dark:text-slate-700 text-slate-300">|</span>
            <span className="text-xs dark:text-slate-400 text-slate-700 font-medium">
              {personalInfo.fullName} • CSE (AI & ML)
            </span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl dark:bg-[#111827] bg-slate-100 text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] hover:bg-slate-200 dark:hover:bg-[#1F2937] dark:border-[#1F2937] border-slate-200 border transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl dark:bg-[#111827] bg-slate-100 text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] hover:bg-slate-200 dark:hover:bg-[#1F2937] dark:border-[#1F2937] border-slate-200 border transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl dark:bg-[#111827] bg-slate-100 text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] hover:bg-slate-200 dark:hover:bg-[#1F2937] dark:border-[#1F2937] border-slate-200 border transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl dark:bg-[#111827] bg-slate-100 hover:bg-slate-200 dark:hover:bg-[#1F2937] dark:text-[#94A3B8] text-slate-700 hover:text-blue-600 dark:hover:text-[#06B6D4] text-xs font-medium dark:border-[#1F2937] border-slate-200 border transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
          </button>
        </div>

        <div className="mt-8 pt-6 dark:border-[#1F2937] border-slate-100 border-t text-center text-xs dark:text-[#94A3B8] text-slate-500">
          © {new Date().getFullYear()} Vamshi Chandra. Designed & engineered with React, TypeScript, Tailwind CSS & Three.js.
        </div>
      </div>
    </footer>
  );
};
