import React from 'react';
import { certificationsData } from '../data/portfolio';
import { Award, CheckCircle, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { Card3D } from './Card3D';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border font-mono">
            06
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
            <span>Verified Certifications & Credentials</span>
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="dark:text-[#94A3B8] text-slate-700 text-sm mb-12 font-medium">
          Industry-recognized virtual internships, technical certifications, and accredited training
        </p>

        {/* 3D Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <Card3D
              key={cert.id}
              intensity={12}
              depth={20}
              className="w-full h-full"
            >
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-all duration-200 shadow-md flex flex-col justify-between h-full group">
                <div>
                  {/* Header Icon & Year */}
                  <div 
                    className="flex items-center justify-between mb-4"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <div className="p-2.5 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border group-hover:border-blue-500 dark:group-hover:border-[#2563EB]/40 transition-colors shadow-xs">
                      <Award className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-800 dark:border-[#1F2937] border-slate-300 border shadow-sm font-mono">
                      {cert.year}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <h3 
                    style={{ transform: 'translateZ(15px)' }}
                    className="font-display text-base font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors"
                  >
                    {cert.title}
                  </h3>
                  <div 
                    style={{ transform: 'translateZ(10px)' }}
                    className="flex items-center gap-1.5 text-xs font-semibold dark:text-[#94A3B8] text-slate-700 mt-2"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <span>Issuer: <strong className="dark:text-[#F8FAFC] text-slate-900">{cert.issuer}</strong></span>
                  </div>
                </div>

                {/* Footer action / link */}
                <div 
                  style={{ transform: 'translateZ(12px)' }}
                  className="mt-6 pt-4 dark:border-[#1F2937] border-slate-100 border-t flex items-center justify-between"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#0891B2] dark:text-[#06B6D4] font-bold">
                    <CheckCircle className="w-3 h-3" />
                    <span>{cert.badge || 'Verified Credential'}</span>
                  </span>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-[#06B6D4] hover:underline font-bold transition-colors"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3 h-3 text-blue-600 dark:text-[#06B6D4]" />
                    </a>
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
