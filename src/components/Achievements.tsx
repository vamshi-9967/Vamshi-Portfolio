import React from 'react';
import { achievementsData } from '../data/portfolio';
import { Trophy, Sparkles, Cloud, ExternalLink, Users } from 'lucide-react';
import { Card3D } from './Card3D';

const ACHIEVEMENT_ICONS: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="w-5 h-5 text-amber-500" />,
  Sparkles: <Sparkles className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />,
  Cloud: <Cloud className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />,
  Users: <Users className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border font-mono">
            07
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
            <span>Honors, Hackathons & Key Milestones</span>
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="dark:text-[#94A3B8] text-slate-700 text-sm mb-12 font-medium">
          Competitive coding hackathons, rapid AI prototyping, and technical community leadership
        </p>

        {/* 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementsData.map((item) => (
            <Card3D
              key={item.id}
              intensity={12}
              depth={20}
              className="w-full h-full"
            >
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-all duration-200 shadow-md flex flex-col justify-between h-full group">
                <div>
                  <div 
                    className="flex items-center justify-between mb-4"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <div className="p-3 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border group-hover:border-blue-500 dark:group-hover:border-[#2563EB]/40 transition-colors shadow-xs">
                      {ACHIEVEMENT_ICONS[item.iconName || 'Trophy'] || <Trophy className="w-5 h-5 text-amber-500" />}
                    </div>
                    {item.year && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-800 dark:border-[#1F2937] border-slate-300 border shadow-sm font-mono">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <h3 
                    style={{ transform: 'translateZ(15px)' }}
                    className="font-display text-base sm:text-lg font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors"
                  >
                    {item.title}
                  </h3>
                  <span 
                    style={{ transform: 'translateZ(12px)' }}
                    className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] block mt-1"
                  >
                    {item.organization}
                  </span>

                  <p 
                    style={{ transform: 'translateZ(10px)' }}
                    className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 mt-3 leading-relaxed font-normal"
                  >
                    {item.description}
                  </p>
                </div>

                <div 
                  style={{ transform: 'translateZ(12px)' }}
                  className="mt-6 pt-4 dark:border-[#1F2937] border-slate-100 border-t flex items-center justify-between"
                >
                  <span className="text-[11px] dark:text-[#94A3B8] text-slate-600 font-mono font-medium">
                    {item.credentialUrl ? "Verified Credential" : "Leadership & Community"}
                  </span>

                  {item.credentialUrl ? (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-[#06B6D4] hover:underline font-bold transition-colors"
                      title="View Certificate / Credential on Drive"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-3 h-3 text-blue-600 dark:text-[#06B6D4]" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active Role
                    </span>
                  )}
                </div>
              </div>
            </Card3D>
          ))}
        </div>

      </div>
    </section>
  );
};
