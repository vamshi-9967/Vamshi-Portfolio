import React from 'react';
import { experienceData } from '../data/portfolio';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles, Award, ExternalLink } from 'lucide-react';
import { Card3D } from './Card3D';

export const Experience: React.FC = () => {
  return (
    <section id="internships" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border font-mono">
            03
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
            <span>Internships & Industrial Experience</span>
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="dark:text-[#94A3B8] text-slate-700 text-sm mb-12 font-medium">
          Verified software engineering apprenticeships, agile sprints, and production hardware quality assurance
        </p>

        {/* Experience Timeline */}
        <div className="relative border-l-2 dark:border-[#1F2937] border-slate-300 ml-3 md:ml-6 space-y-10 pl-6 md:pl-10">
          {experienceData.map((exp) => (
            <div key={exp.id} className="relative group">
              {/* Animated 3D Node */}
              <div className="absolute -left-[33px] md:-left-[49px] top-4 w-5 h-5 rounded-full dark:bg-[#0B1020] bg-white border-2 border-blue-600 dark:border-[#2563EB] flex items-center justify-center group-hover:scale-125 transition-transform duration-200 shadow-md">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#06B6D4] animate-pulse" />
              </div>

              {/* 3D Card: dark:bg-[#111827] bg-white */}
              <Card3D intensity={10} depth={20} className="w-full">
                <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-7 dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-all duration-200 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div style={{ transform: 'translateZ(15px)' }}>
                      <h3 className="font-display text-lg sm:text-xl font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-bold text-blue-700 dark:text-[#06B6D4] mt-1 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <span 
                      style={{ transform: 'translateZ(20px)' }}
                      className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-full bg-blue-50 dark:bg-[#2563EB]/15 border border-blue-200 dark:border-[#2563EB]/35 text-blue-700 dark:text-[#06B6D4] text-xs font-bold shadow-sm font-mono"
                    >
                      {exp.type}
                    </span>
                  </div>

                  {/* Period & Location */}
                  <div 
                    style={{ transform: 'translateZ(10px)' }}
                    className="flex flex-wrap items-center gap-4 text-xs dark:text-[#94A3B8] text-slate-700 mb-4 pb-4 dark:border-[#1F2937] border-slate-100 border-b font-medium"
                  >
                    <span className="flex items-center gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                        {exp.location}
                      </span>
                    )}
                  </div>

                  {/* Bullet Points */}
                  <div style={{ transform: 'translateZ(12px)' }} className="space-y-2 mb-4">
                    {exp.description.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 font-normal">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4] mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Verified Certificate Callout Banner if present (Only one prominent button at the bottom) */}
                  {exp.certificateUrl && (
                    <div 
                      style={{ transform: 'translateZ(13px)' }}
                      className="mb-4 p-3.5 rounded-xl dark:bg-[#0B1020] bg-emerald-50/70 dark:border-[#1F2937] border-emerald-200 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-lg bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                          <Award className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
                            {exp.id === 'skyquad' 
                              ? 'Verified Diploma Industrial Training Certificate'
                              : 'Verified Internship Completion Certificate'}
                          </p>
                          <p className="text-[11px] text-emerald-700 dark:text-emerald-300/80">
                            {exp.id === 'skyquad'
                              ? 'Awarded by Resolute Skyquad Electronics for Fire-Boltt smartwatch assembly & quality assurance'
                              : 'Awarded by UptoSkills upon successful delivery of the HRMS web application'}
                          </p>
                        </div>
                      </div>
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                        title="View Certificate on Google Drive"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {/* Technologies */}
                  <div 
                    style={{ transform: 'translateZ(14px)' }}
                    className="flex flex-wrap gap-2 pt-3 dark:border-[#1F2937] border-slate-100 border-t"
                  >
                    {exp.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs rounded-md dark:bg-[#0B1020] bg-white dark:text-[#94A3B8] text-black dark:border-[#1F2937] border-slate-300 border font-mono font-bold hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-colors shadow-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card3D>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
