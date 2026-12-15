import React from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Github, 
  Mail, 
  Linkedin, 
  CheckCircle2, 
  GraduationCap, 
  Briefcase, 
  CodeXml, 
  Sparkles, 
  X,
  Play,
  ArrowRight,
  Users
} from 'lucide-react';
import { personalInfo, projectsData, experienceData, educationData, skillCategories } from '../data/portfolio';

interface RecruiterModeProps {
  onClose: () => void;
  onOpenProjectModal: (project: typeof projectsData[0]) => void;
}

export const RecruiterMode: React.FC<RecruiterModeProps> = ({ onClose, onOpenProjectModal }) => {
  return (
    <div className="min-h-screen dark:bg-[#0B0F17] bg-[#F8FAFC] dark:text-[#F8FAFC] text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
        
        {/* Sticky Executive Banner */}
        <div className="sticky top-4 z-40 p-4 rounded-2xl dark:bg-[#151C2B]/95 bg-white/95 backdrop-blur-md dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-600 dark:bg-[#2563EB] text-white">
                  RECRUITER 60-SEC MODE
                </span>
                <span className="text-xs dark:text-slate-400 text-slate-600 font-semibold">
                  Executive Engineering Summary
                </span>
              </div>
              <p className="text-xs dark:text-[#94A3B8] text-slate-600 mt-0.5">
                Streamlined for technical recruiters & hiring managers. Zero decorative delay.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumePath}
              download="Vamshi_Chandra_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Resume</span>
            </a>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl dark:bg-[#111827] bg-slate-100 hover:bg-slate-200 dark:hover:bg-[#1C263A] dark:text-[#F8FAFC] text-slate-800 text-xs font-semibold dark:border-[rgba(255,255,255,0.08)] border-slate-300 border transition-all cursor-pointer"
              title="Return to standard 3D portfolio view"
            >
              <X className="w-4 h-4 text-rose-500" />
              <span>Exit 60-Sec Mode</span>
            </button>
          </div>
        </div>

        {/* 1. Candidate Snapshot & Contact Strip */}
        <div className="p-6 sm:p-8 rounded-2xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-lg space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-blue-500/70 dark:border-[#0EA5E9]/70 shadow-lg shrink-0">
                <img
                  src={personalInfo.portraitImage}
                  alt={personalInfo.fullName}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight">
                  {personalInfo.fullName}
                </h1>
                <p className="text-sm sm:text-base font-bold text-blue-600 dark:text-[#06B6D4] mt-1 font-mono">
                  {personalInfo.title}
                </p>
                <p className="text-xs dark:text-[#94A3B8] text-slate-600 mt-1">
                  📍 {personalInfo.location} • Targeting: Full-Stack Developer | Software Engineer | AI & ML Roles
                </p>
              </div>
            </div>

            {/* Quick Action Contact Hub */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg dark:bg-[#111827] bg-slate-100 dark:text-[#F8FAFC] text-slate-800 text-xs font-semibold dark:border-[rgba(255,255,255,0.08)] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg dark:bg-[#111827] bg-slate-100 dark:text-[#F8FAFC] text-slate-800 text-xs font-semibold dark:border-[rgba(255,255,255,0.08)] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>chandravamshi0306@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="pt-3 dark:border-t dark:border-[rgba(255,255,255,0.06)] border-t border-slate-100">
            <p className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 leading-relaxed font-normal">
              Final-year B.Tech CSE (AI & ML) candidate at St. Peter's Engineering College (CGPA: 8.94). Proven delivery across React full-stack web applications, RESTful APIs, database schema design, and hardware IoT prototyping. Three industry internships completed across Mobomo India, UptoSkills, and Resolute Skyquad Electronics.
            </p>
          </div>
        </div>

        {/* 2. Core Technical Competencies */}
        <div className="p-6 rounded-2xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-lg space-y-4">
          <div className="flex items-center gap-2 pb-2 dark:border-b dark:border-[rgba(255,255,255,0.06)] border-b border-slate-100">
            <CodeXml className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
            <h2 className="text-sm font-bold uppercase tracking-wider dark:text-[#F8FAFC] text-slate-900 font-mono">
              Core Technical Skills (Verified Source of Truth)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCategories.map((cat, i) => (
              <div key={i} className="p-3.5 rounded-xl dark:bg-[#111827] bg-slate-50 dark:border-[rgba(255,255,255,0.06)] border-slate-200 border">
                <h3 className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] mb-2 font-mono">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 text-[11px] font-mono rounded dark:bg-[#0B0F17] bg-white dark:text-[#F8FAFC] text-slate-800 dark:border-[rgba(255,255,255,0.06)] border-slate-300 border font-medium"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Top Flagship Projects (Real Work, Verified Links) */}
        <div className="p-6 rounded-2xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-lg space-y-5">
          <div className="flex items-center justify-between pb-2 dark:border-b dark:border-[rgba(255,255,255,0.06)] border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
              <h2 className="text-sm font-bold uppercase tracking-wider dark:text-[#F8FAFC] text-slate-900 font-mono">
                Flagship Engineering Deliverables
              </h2>
            </div>
            <span className="text-[11px] font-mono dark:text-[#94A3B8] text-slate-600">
              2 Verified Production Platforms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectsData.map((project) => (
              <div 
                key={project.id}
                className="p-5 rounded-xl dark:bg-[#111827] bg-slate-50 dark:border-[rgba(255,255,255,0.06)] border-slate-200 border flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-600 dark:bg-[#2563EB] text-white">
                      {project.category}
                    </span>
                    {project.period && (
                      <span className="text-[10px] font-mono dark:text-[#94A3B8] text-slate-600">
                        {project.period}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-display text-base font-bold dark:text-[#F8FAFC] text-slate-900">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs dark:text-[#94A3B8] text-slate-700 mt-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-3 space-y-1.5">
                    {project.keyOutcomes?.slice(0, 2).map((outcome, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] dark:text-[#94A3B8] text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {project.tags.slice(0, 5).map((t) => (
                      <span key={t} className="px-1.5 py-0.5 text-[10px] font-mono rounded dark:bg-[#0B0F17] bg-white dark:text-[#94A3B8] text-slate-700 dark:border-[rgba(255,255,255,0.06)] border-slate-300 border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 dark:border-t dark:border-[rgba(255,255,255,0.06)] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md dark:bg-[#0B0F17] bg-white dark:text-[#F8FAFC] text-slate-800 text-[11px] font-mono font-semibold dark:border-[rgba(255,255,255,0.08)] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB] transition-colors"
                      >
                        <Github className="w-3 h-3 text-blue-600 dark:text-[#06B6D4]" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.video && (
                      <a
                        href={project.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-600/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-mono font-semibold transition-colors"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Drive Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => onOpenProjectModal(project)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-[#06B6D4] hover:underline cursor-pointer"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Experience & Internships */}
        <div className="p-6 rounded-2xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-lg space-y-4">
          <div className="flex items-center gap-2 pb-2 dark:border-b dark:border-[rgba(255,255,255,0.06)] border-b border-slate-100">
            <Briefcase className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
            <h2 className="text-sm font-bold uppercase tracking-wider dark:text-[#F8FAFC] text-slate-900 font-mono">
              Professional Apprenticeships & Industrial Training
            </h2>
          </div>

          <div className="space-y-4">
            {experienceData.map((exp) => (
              <div key={exp.id} className="p-4 rounded-xl dark:bg-[#111827] bg-slate-50 dark:border-[rgba(255,255,255,0.06)] border-slate-200 border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold dark:text-[#F8FAFC] text-slate-900">
                      {exp.role} <span className="text-blue-600 dark:text-[#06B6D4]">@ {exp.company}</span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono dark:text-[#94A3B8] text-slate-600">
                      {exp.period}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-50 dark:bg-[#2563EB]/20 text-blue-700 dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/30">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 mb-3">
                  {exp.description.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs dark:text-[#94A3B8] text-slate-700">
                      <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-[#06B6D4] mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                {exp.certificateUrl && (
                  <div className="pt-2 dark:border-t dark:border-[rgba(255,255,255,0.06)] border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                      ✓ Verified Completion Certificate Available
                    </span>
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Open on Drive</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 5. Education & Academic Pedigree */}
        <div className="p-6 rounded-2xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-lg space-y-4">
          <div className="flex items-center gap-2 pb-2 dark:border-b dark:border-[rgba(255,255,255,0.06)] border-b border-slate-100">
            <GraduationCap className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
            <h2 className="text-sm font-bold uppercase tracking-wider dark:text-[#F8FAFC] text-slate-900 font-mono">
              Academic Background & Scores
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {educationData.map((edu) => (
              <div key={edu.id} className="p-4 rounded-xl dark:bg-[#111827] bg-slate-50 dark:border-[rgba(255,255,255,0.06)] border-slate-200 border flex flex-col justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-600 text-white">
                    {edu.grade}
                  </span>
                  <h3 className="font-display text-xs sm:text-sm font-bold dark:text-[#F8FAFC] text-slate-900 mt-2">
                    {edu.degree}
                  </h3>
                  <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                    {edu.institution}
                  </p>
                </div>
                <p className="text-[10px] font-mono dark:text-[#94A3B8] text-slate-600 mt-3 pt-2 dark:border-t dark:border-[rgba(255,255,255,0.06)] border-t border-slate-200">
                  {edu.period}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Leadership & Community Volunteering */}
        <div className="p-6 rounded-2xl dark:bg-[#151C2B] bg-white dark:border-[rgba(255,255,255,0.08)] border-slate-200 border shadow-lg space-y-4">
          <div className="flex items-center gap-2 pb-2 dark:border-b dark:border-[rgba(255,255,255,0.06)] border-b border-slate-100">
            <Users className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider dark:text-[#F8FAFC] text-slate-900 font-mono">
              Leadership & Community Engagement
            </h2>
          </div>

          <div className="p-4 rounded-xl dark:bg-[#111827] bg-slate-50 dark:border-[rgba(255,255,255,0.06)] border-slate-200 border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  2024 – Present
                </span>
                <h3 className="font-display text-xs sm:text-sm font-bold dark:text-[#F8FAFC] text-slate-900">
                  Student Volunteer — Computer Society of India (CSI)
                </h3>
              </div>
              <p className="text-[11px] font-semibold text-blue-600 dark:text-[#06B6D4] mt-1">
                CSI College Chapter
              </p>
              <p className="text-xs dark:text-[#94A3B8] text-slate-600 mt-1">
                Volunteered in college chapter activities supporting technical engagement, student collaboration, and professional development.
              </p>
            </div>
            <span className="self-start sm:self-center px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 whitespace-nowrap">
              Active Chapter Volunteer
            </span>
          </div>
        </div>

        {/* 7. Footer Close Action */}
        <div className="text-center pt-4 pb-8">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-xl transition-all cursor-pointer"
          >
            <span>Return to Complete Interactive Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
