import React, { useState } from 'react';
import { skillCategories } from '../data/portfolio';
import { 
  Terminal, 
  Code, 
  Cpu, 
  Database, 
  BrainCircuit, 
  Sparkles, 
  Cloud, 
  Wrench, 
  Bot, 
  Briefcase,
  CheckCircle2
} from 'lucide-react';
import { Card3D } from './Card3D';

const CATEGORY_META: Record<string, { icon: React.ReactNode; accent: string; badge: string }> = {
  "Programming Languages": {
    icon: <Terminal className="w-4 h-4 text-cyan-400" />,
    accent: "from-cyan-500/20 to-blue-500/10",
    badge: "Core Syntax"
  },
  "Web Technologies & Frontend": {
    icon: <Code className="w-4 h-4 text-indigo-400" />,
    accent: "from-blue-500/20 to-cyan-500/10",
    badge: "Interface & UI/UX"
  },
  "Libraries & ML Frameworks": {
    icon: <BrainCircuit className="w-4 h-4 text-blue-400" />,
    accent: "from-blue-600/20 to-indigo-500/10",
    badge: "Machine Learning"
  },
  "AI Skills": {
    icon: <Bot className="w-4 h-4 text-emerald-400" />,
    accent: "from-emerald-500/20 to-teal-500/10",
    badge: "Generative AI"
  },
  "Database Management": {
    icon: <Database className="w-4 h-4 text-blue-400" />,
    accent: "from-blue-500/20 to-cyan-500/10",
    badge: "Data Layer"
  },
  "Developer Tools": {
    icon: <Wrench className="w-4 h-4 text-amber-400" />,
    accent: "from-amber-500/20 to-orange-500/10",
    badge: "DevOps & CLI"
  },
  "Cloud & Deployment": {
    icon: <Cloud className="w-4 h-4 text-sky-400" />,
    accent: "from-sky-500/20 to-blue-500/10",
    badge: "Infrastructure"
  },
  "Core CS Concepts": {
    icon: <Cpu className="w-4 h-4 text-rose-400" />,
    accent: "from-rose-500/20 to-red-500/10",
    badge: "Foundations"
  },
  "Professional Skills": {
    icon: <Briefcase className="w-4 h-4 text-teal-400" />,
    accent: "from-teal-500/20 to-emerald-500/10",
    badge: "Workplace & Delivery"
  },
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...skillCategories.map(c => c.title)];

  const displayedCategories = selectedCategory === 'All'
    ? skillCategories
    : skillCategories.filter(c => c.title === selectedCategory);

  return (
    <section id="skills" className="py-20 relative dark:border-[#1F2937] border-slate-300 border-t dark:bg-[#0B0F17] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#151C2B] bg-blue-50 dark:border-[rgba(255,255,255,0.08)] border-blue-200 border font-mono">
                04
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black dark:text-[#F8FAFC] tracking-tight flex items-center gap-2">
                <span>Technical Skills & Engineering Competencies</span>
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
              </h2>
            </div>
            <p className="text-black/85 dark:text-[#94A3B8] text-sm font-medium">
              Comprehensive technical toolkit across programming languages, machine learning frameworks, system architecture, and modern developer tooling
            </p>
          </div>

          {/* Quick Metrics Tag */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.1)] border-slate-300 border text-xs font-mono font-bold dark:text-[#94A3B8] text-black shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>9 Specialized Domain Clusters</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/30 border border-blue-600 dark:border-[#2563EB]/50 scale-105'
                  : 'dark:bg-[#151C2B] bg-white dark:text-[#94A3B8] text-black hover:text-blue-600 dark:hover:text-[#F8FAFC] dark:hover:bg-[#1C263A] hover:bg-slate-100 dark:border-[rgba(255,255,255,0.1)] border-slate-300 border shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3D Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((category) => {
            const meta = CATEGORY_META[category.title] || {
              icon: <Code className="w-4 h-4 text-blue-400" />,
              accent: "from-blue-500/20 to-cyan-500/10",
              badge: "Domain"
            };

            return (
              <Card3D
                key={category.title}
                intensity={8}
                depth={16}
                className="w-full h-full"
              >
                <div className="dark:bg-[#151C2B] bg-blue-50/40 rounded-2xl p-6 dark:border-[rgba(255,255,255,0.12)] border-slate-300 border shadow-md hover:shadow-xl hover:border-blue-500 dark:hover:border-[#2563EB]/60 transition-all duration-200 flex flex-col justify-between h-full relative overflow-hidden group">
                  
                  {/* Subtle Top Gradient Aura */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${meta.accent} opacity-80 group-hover:opacity-100 transition-opacity`} />

                  <div>
                    {/* Category Header */}
                    <div 
                      className="flex items-center justify-between gap-2.5 mb-5 pb-3 dark:border-b dark:border-[rgba(255,255,255,0.1)] border-b border-slate-200"
                      style={{ transform: 'translateZ(15px)' }}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl dark:bg-[#0B0F17] bg-white dark:border-[rgba(255,255,255,0.1)] border-slate-300 border shadow-xs">
                          {meta.icon}
                        </div>
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-black dark:text-[#F8FAFC]">
                          {category.title}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md dark:bg-[#0B0F17] bg-white dark:text-[#94A3B8] text-slate-900 font-bold dark:border-[rgba(255,255,255,0.1)] border-slate-300 border">
                        {meta.badge}
                      </span>
                    </div>

                    {/* Skill Pills (Clearly Visible in Both Light and Dark Modes) */}
                    <div 
                      className="flex flex-wrap gap-2"
                      style={{ transform: 'translateZ(12px)' }}
                    >
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-[#0B0F17] bg-white dark:border-[rgba(255,255,255,0.12)] border-slate-300 border hover:border-blue-500 dark:hover:border-[#06B6D4]/60 dark:hover:bg-[#111827] hover:bg-blue-50 transition-all duration-200 group/pill shadow-xs"
                        >
                          {skill.icon ? (
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              className="w-4 h-4 object-contain filter drop-shadow group-hover/pill:scale-110 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4] opacity-90" />
                          )}
                          <span className="text-xs font-bold text-black dark:text-[#F8FAFC] group-hover/pill:text-blue-600 dark:group-hover/pill:text-[#06B6D4] transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Counter Strip */}
                  <div 
                    style={{ transform: 'translateZ(10px)' }}
                    className="mt-6 pt-3 dark:border-t dark:border-[rgba(255,255,255,0.08)] border-t border-slate-200 flex items-center justify-between text-[11px] font-mono dark:text-[#94A3B8] text-slate-800 font-semibold"
                  >
                    <span>{category.skills.length} Competencies</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-[#06B6D4]" />
                  </div>

                </div>
              </Card3D>
            );
          })}
        </div>

      </div>
    </section>
  );
};
