import React, { useState } from 'react';
import { personalInfo, projectsData, experienceData, educationData, skillCategories } from '../data/portfolio';
import { 
  Download, 
  ExternalLink, 
  FileText, 
  Sparkles,
  GraduationCap,
  Briefcase,
  Code2,
  Users,
  Copy,
  Check,
  FileCheck,
  Globe,
  Layers,
  Cpu,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { Card3D } from './Card3D';

const roleFitProfiles = [
  {
    id: 'fullstack',
    title: 'Full-Stack Developer',
    icon: Layers,
    badge: 'Core Focus',
    stack: ['React.js', 'Python', 'SQL / MySQL', 'REST APIs', 'Tailwind CSS', 'Vercel'],
    internshipEvidence: 'UptoSkills Web Full-Stack Internship',
    projectEvidence: 'HRMS — Enterprise Resource Platform',
    summary: 'Engineered modular component architecture, integrated RESTful API endpoints, handled database CRUD operations, and managed production deployments on Vercel.',
  },
  {
    id: 'frontend',
    title: 'Frontend / UI Engineer',
    icon: Globe,
    badge: 'UI / UX',
    stack: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'HTML5/CSS3'],
    internshipEvidence: 'Mobomo India & UptoSkills Internships',
    projectEvidence: 'HRMS Portal & Interactive Dashboards',
    summary: 'Delivered accessible, cross-browser responsive interfaces with fast render cycles, reusable UI component patterns, and modern CSS frameworks.',
  },
  {
    id: 'aiml',
    title: 'AI & Data Foundations',
    icon: Code2,
    badge: 'Specialization',
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'Prompt Engineering'],
    internshipEvidence: 'B.Tech CSE (AI & ML) Curriculum & Labs',
    projectEvidence: 'Predictive Modeling & Feature Engineering',
    summary: 'Applied supervised machine learning algorithms, dataset exploratory analysis, data transformation pipelines, and model evaluation routines.',
  },
  {
    id: 'hardware',
    title: 'Hardware & IoT Prototyping',
    icon: Cpu,
    badge: 'Hardware Basis',
    stack: ['LM324 Op-Amp IC', 'LDR Sensors', 'DC Motors', 'Circuit Testing', 'Analog Design'],
    internshipEvidence: 'Resolute Skyquad Electronics & Holy Mary ECE',
    projectEvidence: 'Dual-Axis Automatic Solar Tracking Device',
    summary: 'Designed analog comparator feedback loops, calibrated differential light sensors, assembled DC drive circuits, and verified solar energy harvesting efficiency.',
  },
];

export const ResumeSection: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState(roleFitProfiles[0].id);
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [viewMode, setViewMode] = useState<'pdf' | 'digital'>('pdf');

  const activeProfile = roleFitProfiles.find((p) => p.id === selectedRole) || roleFitProfiles[0];

  const handleCopyPitch = () => {
    const pitchText = `Candidate: ${personalInfo.fullName}
Role Target: Full-Stack Developer | Software Engineer | CSE (AI & ML)
Academic: 8.94 B.Tech CGPA (St. Peter's) | 8.12 ECE Diploma CGPA (Holy Mary)
Internships: Mobomo India (Web Dev), UptoSkills (Web Full-Stack), Resolute Skyquad (Electronics)
Core Technologies: React.js, Python, SQL, JavaScript (ES6+), Tailwind CSS, REST APIs
Email: ${personalInfo.email}
Phone: ${personalInfo.phone}
GitHub: ${personalInfo.github}
LinkedIn: ${personalInfo.linkedin}`;

    navigator.clipboard.writeText(pitchText);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2500);
  };

  return (
    <section id="resume" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#2563EB]/15 bg-blue-50 dark:border-[#2563EB]/30 border-blue-200 border font-mono">
            09
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
            <span>Curriculum Vitae / Official Resume</span>
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
          </h2>
        </div>
        <p className="dark:text-[#94A3B8] text-slate-700 text-sm mb-10 font-medium">
          Comprehensive single-page technical profile highlighting engineering competencies, verified internships, and academic milestones.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Details & Interactive Toolkit (Col span 6) */}
          <div className="lg:col-span-6 space-y-6">
            <Card3D intensity={6} depth={18} className="w-full">
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-6 sm:p-8 dark:border-[#1F2937] border-slate-300 border shadow-md space-y-6">
                
                {/* Header Profile Strip */}
                <div 
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 dark:border-[#1F2937] border-slate-200 border-b"
                  style={{ transform: 'translateZ(18px)' }}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border text-blue-600 dark:text-[#06B6D4] shadow-xs">
                      <FileCheck className="w-7 h-7 text-blue-600 dark:text-[#06B6D4]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold dark:text-[#F8FAFC] text-slate-900">
                        {personalInfo.fullName}
                      </h3>
                      <p className="text-xs text-blue-700 dark:text-[#06B6D4] font-mono font-bold mt-0.5">
                        {personalInfo.title}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyPitch}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold dark:bg-[#0B1020] bg-white dark:hover:bg-[#1F2937] hover:bg-slate-100 text-slate-800 dark:text-[#F8FAFC] dark:border-[#1F2937] border-slate-300 border transition-all cursor-pointer shadow-xs self-start sm:self-center"
                    title="Copy 1-click candidate summary for recruiter submissions"
                  >
                    {copiedPitch ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                        <span>Copy Recruiter Pitch</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 4 Core Evidence Highlights */}
                <div 
                  style={{ transform: 'translateZ(14px)' }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <div className="p-3 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border space-y-1 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-[#06B6D4]">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Academic Excellence</span>
                    </div>
                    <p className="text-[11px] dark:text-[#94A3B8] text-slate-600 leading-snug">
                      8.94 B.Tech CGPA at St. Peter's & 8.12 Diploma CGPA at Holy Mary.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border space-y-1 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-[#06B6D4]">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>3 Industry Internships</span>
                    </div>
                    <p className="text-[11px] dark:text-[#94A3B8] text-slate-600 leading-snug">
                      Mobomo India (Web Dev), UptoSkills (Full-Stack), Resolute Skyquad (Hardware).
                    </p>
                  </div>

                  <div className="p-3 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border space-y-1 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-[#06B6D4]">
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Modern Tech Stack</span>
                    </div>
                    <p className="text-[11px] dark:text-[#94A3B8] text-slate-600 leading-snug">
                      React.js, TypeScript, Python, SQL, REST APIs, Tailwind CSS, NumPy/Pandas.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border space-y-1 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-[#06B6D4]">
                      <Users className="w-3.5 h-3.5" />
                      <span>Leadership & Volunteering</span>
                    </div>
                    <p className="text-[11px] dark:text-[#94A3B8] text-slate-600 leading-snug">
                      Student Volunteer with Computer Society of India (CSI) College Chapter.
                    </p>
                  </div>
                </div>

                {/* Unique Feature: Interactive Role Alignment & Skill Evidence Matrix */}
                <div 
                  style={{ transform: 'translateZ(15px)' }}
                  className="space-y-3 pt-3 dark:border-[#1F2937] border-slate-100 border-t"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                      <h4 className="text-xs font-bold dark:text-[#F8FAFC] text-slate-900 uppercase tracking-wider font-mono">
                        Role Competency & Proof Matrix
                      </h4>
                    </div>
                    <span className="text-[10px] dark:text-[#94A3B8] text-slate-500 font-mono">
                      Select target domain
                    </span>
                  </div>

                  {/* Role Selector Tabs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl dark:bg-[#0B1020] bg-slate-100 dark:border-[#1F2937] border-slate-200 border">
                    {roleFitProfiles.map((profile) => {
                      const Icon = profile.icon;
                      const isSelected = selectedRole === profile.id;
                      return (
                        <button
                          key={profile.id}
                          onClick={() => setSelectedRole(profile.id)}
                          className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-blue-600 dark:bg-[#2563EB] text-white shadow-sm'
                              : 'text-slate-700 dark:text-[#94A3B8] hover:text-blue-600 dark:hover:text-[#F8FAFC]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{profile.title.split(' ')[0]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Role Evidence Card */}
                  <div className="p-4 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold dark:text-[#F8FAFC] text-slate-900">
                          {activeProfile.title}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-100 dark:bg-[#2563EB]/20 text-blue-700 dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/30">
                          {activeProfile.badge}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs dark:text-[#94A3B8] text-slate-700 leading-relaxed">
                      {activeProfile.summary}
                    </p>

                    <div className="space-y-2 pt-1 border-t dark:border-[#1F2937] border-slate-200">
                      <div className="text-[11px] flex flex-wrap items-baseline gap-1.5">
                        <span className="font-semibold text-slate-700 dark:text-[#F8FAFC]">Demonstrated Stack:</span>
                        <div className="flex flex-wrap gap-1">
                          {activeProfile.stack.map((tech) => (
                            <span 
                              key={tech}
                              className="px-1.5 py-0.5 rounded text-[10px] font-mono dark:bg-[#111827] bg-white dark:text-[#06B6D4] text-blue-700 dark:border-[#1F2937] border-slate-200 border font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-[11px] flex items-center gap-1.5 text-slate-600 dark:text-[#94A3B8]">
                        <span className="font-semibold text-slate-700 dark:text-[#F8FAFC]">Resume Proof:</span>
                        <span>{activeProfile.internshipEvidence} • {activeProfile.projectEvidence}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div 
                  style={{ transform: 'translateZ(16px)' }}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  <a
                    href={personalInfo.resumePath}
                    download="Vamshi_Chandra_Resume.pdf"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/30 transition-all hover:scale-105 active:scale-95 border border-blue-500/40 dark:border-[#2563EB]/50 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>Download CV (Official PDF)</span>
                  </a>

                  <a
                    href={personalInfo.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl dark:bg-[#0B1020] bg-slate-100 hover:bg-slate-200 dark:hover:bg-[#1F2937] dark:text-[#F8FAFC] text-slate-800 hover:text-blue-600 dark:hover:text-[#06B6D4] font-semibold text-xs sm:text-sm dark:border-[#1F2937] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 transition-all cursor-pointer shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                    <span>Open in New Tab</span>
                  </a>
                </div>

              </div>
            </Card3D>
          </div>

          {/* Right: Embedded Interactive Frame / Digital View (Col span 6) */}
          <div className="lg:col-span-6 space-y-4">
            <Card3D intensity={6} depth={18} className="w-full">
              <div className="dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-4 sm:p-5 dark:border-[#1F2937] border-slate-300 border shadow-md relative overflow-hidden group">
                
                {/* Document Top Bar with Dual Mode Switcher */}
                <div 
                  className="flex items-center justify-between px-2 pb-3 mb-2 dark:border-[#1F2937] border-slate-100 border-b text-xs dark:text-[#94A3B8] text-slate-700 font-medium"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                    <span className="font-mono text-[11px] text-blue-700 dark:text-[#06B6D4] font-bold">
                      Vamshi_Chandra_Resume.pdf
                    </span>
                  </div>

                  {/* Mode Toggle Pills */}
                  <div className="flex items-center gap-1 p-0.5 rounded-lg dark:bg-[#0B1020] bg-slate-100 dark:border-[#1F2937] border-slate-200 border">
                    <button
                      onClick={() => setViewMode('pdf')}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                        viewMode === 'pdf'
                          ? 'bg-blue-600 dark:bg-[#2563EB] text-white shadow-xs'
                          : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      PDF Viewer
                    </button>
                    <button
                      onClick={() => setViewMode('digital')}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                        viewMode === 'digital'
                          ? 'bg-blue-600 dark:bg-[#2563EB] text-white shadow-xs'
                          : 'text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      Digital Sheet
                    </button>
                  </div>
                </div>

                {/* Viewport: Either PDF iframe OR Fast Digital ATS Sheet */}
                {viewMode === 'pdf' ? (
                  <div 
                    className="relative w-full h-[520px] rounded-xl overflow-hidden dark:bg-[#0B1020] bg-slate-100 dark:border-[#1F2937] border-slate-300 border shadow-inner"
                    style={{ transform: 'translateZ(10px)' }}
                  >
                    <iframe
                      src={`${personalInfo.resumePath}#toolbar=0`}
                      title="Vuddemarri Chandra Vamshi Resume Preview"
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div 
                    className="relative w-full h-[520px] overflow-y-auto p-5 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-300 border shadow-inner space-y-4 text-xs font-sans"
                    style={{ transform: 'translateZ(10px)' }}
                  >
                    {/* Digital Resume Header */}
                    <div className="pb-3 border-b dark:border-[#1F2937] border-slate-200">
                      <h4 className="font-display text-base font-bold dark:text-[#F8FAFC] text-slate-900">
                        {personalInfo.fullName}
                      </h4>
                      <p className="text-[11px] text-blue-700 dark:text-[#06B6D4] font-mono mt-0.5">
                        {personalInfo.title} • {personalInfo.location}
                      </p>
                      <div className="flex flex-wrap gap-2 text-[10px] text-slate-600 dark:text-[#94A3B8] mt-1 font-mono">
                        <span>✉ {personalInfo.email}</span>
                        <span>•</span>
                        <span>☎ {personalInfo.phone}</span>
                      </div>
                    </div>

                    {/* Digital Resume Education */}
                    <div className="space-y-2">
                      <h5 className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-[#06B6D4] flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5" />
                        Education
                      </h5>
                      {educationData.map((edu, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg dark:bg-[#111827] bg-white dark:border-[#1F2937] border-slate-200 border space-y-0.5">
                          <div className="flex items-center justify-between font-bold dark:text-[#F8FAFC] text-slate-900">
                            <span>{edu.degree}</span>
                            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{edu.grade}</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] dark:text-[#94A3B8] text-slate-600">
                            <span>{edu.institution}</span>
                            <span className="text-[10px] font-mono">{edu.period}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Digital Resume Experience */}
                    <div className="space-y-2 pt-1">
                      <h5 className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-[#06B6D4] flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        Industry Internships
                      </h5>
                      {experienceData.map((exp, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg dark:bg-[#111827] bg-white dark:border-[#1F2937] border-slate-200 border space-y-1">
                          <div className="flex items-center justify-between font-bold dark:text-[#F8FAFC] text-slate-900">
                            <span>{exp.role}</span>
                            <span className="text-[10px] font-mono dark:text-[#94A3B8] text-slate-500">{exp.period}</span>
                          </div>
                          <div className="text-[11px] text-blue-700 dark:text-[#06B6D4] font-medium">
                            {exp.company} • {exp.location}
                          </div>
                          <ul className="list-disc list-inside text-[11px] dark:text-[#94A3B8] text-slate-600 space-y-0.5 pl-1">
                            {exp.description.slice(0, 2).map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Digital Resume Projects */}
                    <div className="space-y-2 pt-1">
                      <h5 className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-[#06B6D4] flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5" />
                        Flagship Engineering Projects
                      </h5>
                      {projectsData.map((proj, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg dark:bg-[#111827] bg-white dark:border-[#1F2937] border-slate-200 border space-y-1">
                          <div className="flex items-center justify-between font-bold dark:text-[#F8FAFC] text-slate-900">
                            <span>{proj.title}</span>
                            <span className="text-[10px] font-mono text-blue-600 dark:text-[#06B6D4] font-semibold">{proj.category}</span>
                          </div>
                          <p className="text-[11px] dark:text-[#94A3B8] text-slate-600">
                            {proj.description}
                          </p>
                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* Footer metadata strip */}
                <div 
                  className="mt-3 pt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] dark:text-[#94A3B8] text-slate-600 font-mono"
                  style={{ transform: 'translateZ(12px)' }}
                >
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Single-Page Verified PDF</span>
                  </span>
                  <span>100% Verifiable Credentials</span>
                </div>
              </div>
            </Card3D>
          </div>

        </div>

      </div>
    </section>
  );
};
