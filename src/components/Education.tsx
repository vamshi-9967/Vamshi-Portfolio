import React from 'react';
import { educationData } from '../data/portfolio';
import { GraduationCap, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import { Card3D } from './Card3D';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border font-mono">
            05
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
            <span>Academic Background & Credentials</span>
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="dark:text-[#94A3B8] text-slate-700 text-sm mb-12 font-medium">
          Formal university degree in Artificial Intelligence & Machine Learning, diploma foundations, and academic achievements
        </p>

        {/* Timeline */}
        <div className="relative border-l-2 dark:border-[#1F2937] border-slate-300 ml-3 md:ml-6 space-y-10 pl-6 md:pl-10">
          {educationData.map((edu) => (
            <div key={edu.id} className="relative group">
              {/* Animated 3D Timeline Node */}
              <div className="absolute -left-[33px] md:-left-[49px] top-4 w-5 h-5 rounded-full dark:bg-[#0B1020] bg-white border-2 border-blue-600 dark:border-[#2563EB] flex items-center justify-center group-hover:scale-125 transition-transform duration-200 shadow-md">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#06B6D4] animate-pulse" />
              </div>

              {/* 3D Card: dark:bg-[#111827] bg-white */}
              <Card3D intensity={10} depth={20} className="w-full">
                <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-7 dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-all duration-200 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div style={{ transform: 'translateZ(15px)' }}>
                      <h3 className="font-display text-lg sm:text-xl font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors">
                        {edu.degree}
                      </h3>
                      <div className="text-sm font-semibold dark:text-[#94A3B8] text-slate-700 mt-1 flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                        <span>{edu.institution}</span>
                      </div>
                    </div>

                    {/* Grade Badge */}
                    <div 
                      style={{ transform: 'translateZ(20px)' }}
                      className="inline-flex items-center self-start sm:self-auto px-3.5 py-1 rounded-full bg-blue-50 dark:bg-[#06B6D4]/15 border border-blue-200 dark:border-[#06B6D4]/30 text-blue-700 dark:text-[#06B6D4] text-xs font-bold shadow-sm font-mono"
                    >
                      {edu.grade}
                    </div>
                  </div>

                  {/* Meta: Period & Location */}
                  <div 
                    style={{ transform: 'translateZ(10px)' }}
                    className="flex flex-wrap items-center gap-4 text-xs dark:text-[#94A3B8] text-slate-700 mb-4 pb-4 dark:border-[#1F2937] border-slate-100 border-b font-medium"
                  >
                    <span className="flex items-center gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                      {edu.period}
                    </span>
                    {edu.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                        {edu.location}
                      </span>
                    )}
                  </div>

                  {/* Highlights */}
                  {edu.highlights && edu.highlights.length > 0 && (
                    <div style={{ transform: 'translateZ(12px)' }} className="space-y-2">
                      {edu.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 font-normal">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4] mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card3D>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
