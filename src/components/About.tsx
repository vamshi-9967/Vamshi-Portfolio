import React from 'react';
import { personalInfo } from '../data/portfolio';
import { User, MapPin, Lightbulb, Zap, Users, ShieldCheck, Download, Sparkles } from 'lucide-react';
import { Card3D } from './Card3D';

export const About: React.FC = () => {
  const strengths = [
    { title: "Algorithmic Problem Solving", icon: <Lightbulb className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />, desc: "Strong analytical DSA and computational foundations." },
    { title: "Rapid Modern Stack Adoption", icon: <Zap className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />, desc: "Agile adoption of emerging AI models and modern web frameworks." },
    { title: "Cross-Functional Collaboration", icon: <Users className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />, desc: "Experience in team code reviews, agile sprints, and client communication." },
    { title: "Disciplined Engineering", icon: <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />, desc: "Focus on clean architecture, type safety, and production stability." },
  ];

  return (
    <section id="about" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border font-mono">
            08
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black dark:text-[#F8FAFC] tracking-tight flex items-center gap-2">
            <span>Professional Profile & Engineering Drive</span>
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="text-black dark:text-[#94A3B8] text-sm mb-12 font-medium">
          Academic excellence, engineering philosophy, and career trajectory
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Bio & Narrative (Col span 7) */}
          <div className="lg:col-span-7 space-y-6">
            <Card3D intensity={8} depth={20} className="w-full">
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-8 dark:border-[#1F2937] border-slate-300 border shadow-md">
                <h3 
                  className="font-display text-lg font-extrabold text-black dark:text-[#F8FAFC] mb-4 flex items-center gap-2"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#2563EB] animate-pulse" />
                  Engineering Background & Vision
                </h3>
                
                <div 
                  className="space-y-4 text-black dark:text-[#94A3B8] text-sm leading-relaxed whitespace-pre-line font-medium"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {personalInfo.aboutMe}
                </div>

                <div 
                  className="mt-8 pt-6 dark:border-[#1F2937] border-slate-200 border-t flex flex-wrap items-center gap-4"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  {/* Main button: Rich Blue in light mode, #2563EB in dark mode */}
                  <a
                    href={personalInfo.resumePath}
                    download="Vamshi_Chandra_Resume.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-xs transition-all shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/30 hover:scale-105 active:scale-95 cursor-pointer border border-blue-500/40 dark:border-[#2563EB]/50"
                  >
                    <Download className="w-3.5 h-3.5 text-white" />
                    <span>Download Curriculum Vitae</span>
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl dark:bg-[#0B1020] bg-white hover:bg-slate-100 dark:hover:bg-[#1F2937] text-black hover:text-blue-600 dark:text-[#94A3B8] dark:hover:text-[#06B6D4] text-xs font-semibold dark:border-[#1F2937] border-slate-300 border transition-colors shadow-xs"
                  >
                    <span>Discuss Opportunities</span>
                  </a>
                </div>
              </div>
            </Card3D>

            {/* Strengths 3D Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {strengths.map((s) => (
                <Card3D key={s.title} intensity={12} depth={20} className="w-full">
                  <div className="dark:bg-[#111827] bg-blue-50/40 p-4 rounded-xl dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-colors flex items-start gap-3.5 h-full shadow-md">
                    <div 
                      className="p-2 rounded-lg dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border mt-0.5 shadow-xs"
                      style={{ transform: 'translateZ(15px)' }}
                    >
                      {s.icon}
                    </div>
                    <div style={{ transform: 'translateZ(10px)' }}>
                      <h4 className="font-display text-sm font-bold text-black dark:text-[#F8FAFC]">{s.title}</h4>
                      <p className="text-xs text-black/85 dark:text-[#94A3B8] mt-0.5 leading-relaxed font-medium">{s.desc}</p>
                    </div>
                  </div>
                </Card3D>
              ))}
            </div>
          </div>

          {/* Right: Quick Facts Card (Col span 5) */}
          <div className="lg:col-span-5">
            <Card3D intensity={10} depth={20} className="w-full">
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-8 dark:border-[#1F2937] border-slate-300 border shadow-md">
                <div 
                  className="mb-6 flex items-center gap-3.5"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-blue-500/60 dark:border-[#0EA5E9]/70 shadow-md shrink-0">
                    <img
                      src={personalInfo.portraitImage}
                      alt={personalInfo.fullName}
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-black dark:text-[#F8FAFC] flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                      Verified Profile Details
                    </h3>
                    <span className="text-[11px] font-mono text-blue-700 dark:text-[#06B6D4] font-semibold">
                      Candidate Dossier
                    </span>
                  </div>
                </div>

                <div 
                  className="space-y-4 dark:divide-[#1F2937] divide-slate-200 divide-y text-xs sm:text-sm"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {/* 1. Full Name: White in Dark Mode, Rich Dark Black in Light Mode */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Full Name</span>
                    <span className="text-black dark:text-[#F8FAFC] font-extrabold">{personalInfo.fullName}</span>
                  </div>

                  {/* 2. Current Role: Color (Cyan in Dark Mode, Blue in Light Mode) */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Current Role</span>
                    <span className="text-blue-700 dark:text-[#06B6D4] font-bold">{personalInfo.title}</span>
                  </div>

                  {/* 3. Location: White in Dark Mode, Rich Dark Black in Light Mode */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Location</span>
                    <span className="text-black dark:text-[#F8FAFC] font-bold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                      {personalInfo.location}
                    </span>
                  </div>

                  {/* 4. Email: Color (Cyan in Dark Mode, Blue in Light Mode) */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Email</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-blue-700 dark:text-[#06B6D4] hover:underline font-mono text-xs font-bold"
                    >
                      {personalInfo.email}
                    </a>
                  </div>

                  {/* 5. Education Track: White in Dark Mode, Rich Dark Black in Light Mode */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Education Track</span>
                    <span className="text-black dark:text-[#F8FAFC] font-bold font-mono">B.Tech (2024 – 2027)</span>
                  </div>

                  {/* 6. Primary Specialization: Color (Cyan in Dark Mode, Blue in Light Mode) */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Primary Specialization</span>
                    <span className="text-blue-700 dark:text-[#06B6D4] font-bold">AI & Machine Learning</span>
                  </div>

                  {/* 7. Leadership & Community: White in Dark Mode, Rich Dark Black in Light Mode */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Leadership & Community</span>
                    <span className="text-black dark:text-[#F8FAFC] font-bold text-right text-xs">
                      Student Volunteer — CSI Chapter
                    </span>
                  </div>

                  {/* 8. Availability: Color Badge */}
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-black dark:text-[#94A3B8] font-bold">Availability</span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#06B6D4]/15 text-blue-700 dark:text-[#06B6D4] border border-[#06B6D4]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-[#06B6D4] animate-pulse" />
                      Open to Opportunities
                    </span>
                  </div>
                </div>
              </div>
            </Card3D>
          </div>

        </div>

      </div>
    </section>
  );
};
