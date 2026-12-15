import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { projectsData } from '../data/portfolio';
import { Project } from '../types';
import { 
  Github, 
  ExternalLink, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  CheckCircle2, 
  Sparkles, 
  Play, 
  Target, 
  Cpu, 
  UserCheck, 
  Trophy 
} from 'lucide-react';
import { Card3D } from './Card3D';

interface ProjectsProps {
  selectedProject?: Project | null;
  onSelectProject?: (project: Project | null) => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  selectedProject: externalSelected,
  onSelectProject: setExternalSelected,
}) => {
  const [internalSelected, setInternalSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const selectedModalProject = externalSelected !== undefined ? externalSelected : internalSelected;

  const closeModal = () => {
    setInternalSelected(null);
    if (setExternalSelected) {
      setExternalSelected(null);
    }
  };

  const openModal = (project: Project) => {
    setInternalSelected(project);
    if (setExternalSelected) {
      setExternalSelected(project);
    }
  };

  // Close modal when Escape key is pressed
  useEffect(() => {
    if (!selectedModalProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedModalProject]);

  // Lock body scroll while modal is active
  useEffect(() => {
    if (selectedModalProject) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [selectedModalProject]);

  // Support Browser Back button navigation
  useEffect(() => {
    if (!selectedModalProject) return;

    const handlePopState = () => {
      closeModal();
    };

    window.history.pushState({ modalOpen: true }, '');
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [selectedModalProject]);

  const categories = ['All', 'Full Stack', 'Hardware / IoT'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 relative dark:border-[#1F2937] border-slate-200 border-t dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-bold text-blue-700 dark:text-[#06B6D4] px-2.5 py-1 rounded-md dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border font-mono">
                02
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold dark:text-[#F8FAFC] text-slate-900 tracking-tight flex items-center gap-2">
                <span>Featured Engineering Projects</span>
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
              </h2>
            </div>
            <p className="dark:text-[#94A3B8] text-slate-700 text-sm font-medium">
              Production-ready platforms, full-stack systems, and verified hardware IoT prototypes
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? 'bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/30 border border-blue-500/40 dark:border-[#2563EB]/50 scale-105'
                    : 'dark:bg-[#111827] bg-white dark:text-[#94A3B8] text-slate-800 hover:text-blue-600 dark:hover:text-[#F8FAFC] dark:hover:bg-[#1F2937] hover:bg-slate-100 dark:border-[#1F2937] border-slate-300 border shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {filteredProjects.map((project) => (
            <Card3D
              key={project.id}
              intensity={12}
              depth={25}
              onClick={() => openModal(project)}
              className="w-full h-full cursor-pointer"
            >
              <div className="dark:bg-[#111827] bg-blue-50/30 rounded-2xl overflow-hidden dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 transition-all duration-300 flex flex-col justify-between group shadow-md hover:shadow-xl h-full">
                <div>
                  {/* Image Preview with Badge */}
                  <div 
                    className="relative aspect-[16/10] overflow-hidden bg-[#0B1020] dark:border-[#1F2937] border-slate-200 border-b"
                    style={{ transform: 'translateZ(25px)' }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-600 dark:bg-[#2563EB] text-white backdrop-blur-md shadow">
                        {project.category}
                      </span>
                    </div>
                    {project.video ? (
                      <div className="absolute top-3 right-3">
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-2.5 py-1 text-xs font-bold rounded-lg bg-red-600 hover:bg-red-500 text-white shadow-md flex items-center gap-1.5 backdrop-blur-md transition-all hover:scale-105"
                          title="Watch Working Project Video (Google Drive)"
                        >
                          <Play className="w-3 h-3 fill-current text-white" />
                          <span>Watch Video Demo</span>
                        </a>
                      </div>
                    ) : project.period ? (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-[#0B1020]/90 text-white backdrop-blur-md border dark:border-[#1F2937] border-slate-700 font-mono">
                          {project.period}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 
                      style={{ transform: 'translateZ(18px)' }}
                      className="font-display text-base sm:text-lg font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors"
                    >
                      {project.title}
                    </h3>
                    <p 
                      style={{ transform: 'translateZ(12px)' }}
                      className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 mt-2 line-clamp-2 leading-relaxed font-normal"
                    >
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div 
                      style={{ transform: 'translateZ(15px)' }}
                      className="flex flex-wrap gap-1.5 mt-4"
                    >
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[11px] rounded-md dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-800 dark:border-[#1F2937] border-slate-200 border font-mono font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="px-1.5 py-0.5 text-[10px] dark:text-[#94A3B8] text-slate-600 font-mono font-medium">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div 
                  style={{ transform: 'translateZ(14px)' }}
                  className="px-5 py-3 dark:border-[#1F2937] border-slate-100 border-t flex items-center justify-between dark:bg-[#0B1020]/60 bg-slate-50/70"
                >
                  <span className="text-xs dark:text-[#94A3B8] text-slate-700 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors flex items-center gap-1 font-semibold">
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.video && (
                      <a
                        href={project.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-lg bg-red-600/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                        title="Watch Working Project Video (Google Drive)"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Video Demo</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg dark:bg-[#0B1020] bg-slate-200 hover:bg-blue-600 dark:hover:bg-[#2563EB] text-slate-700 dark:text-[#06B6D4] dark:hover:text-white hover:text-white dark:border-[#1F2937] border-slate-300 border transition-colors"
                        title="GitHub Repository"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg dark:bg-[#0B1020] bg-slate-200 hover:bg-blue-600 dark:hover:bg-[#2563EB] text-slate-700 dark:text-[#06B6D4] dark:hover:text-white hover:text-white dark:border-[#1F2937] border-slate-300 border transition-colors"
                        title="Live Preview"
                        aria-label="Live Preview"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>

        {/* Project Case-Study Modal Dialog (Mounted via Portal at Body Level) */}
        {selectedModalProject && typeof document !== 'undefined' && createPortal(
          <div 
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div 
              className="dark:bg-[#111827] bg-white dark:border-[#1F2937] border-slate-300 border rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sticky Top Header Bar with Back and Close Buttons */}
              <div className="sticky top-0 z-30 flex items-center justify-between px-5 py-3.5 dark:bg-[#111827]/95 bg-white/95 backdrop-blur-md dark:border-b dark:border-[#1F2937] border-b border-slate-200">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeModal();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-700 hover:text-blue-600 dark:hover:text-[#06B6D4] hover:bg-slate-200 dark:hover:bg-[#1F2937] text-xs font-semibold transition-colors cursor-pointer dark:border-[#1F2937] border-slate-200 border shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                  <span>Back to Projects</span>
                </button>

                <span className="hidden sm:inline-block text-xs font-bold dark:text-[#F8FAFC] text-slate-800 truncate max-w-[260px]">
                  {selectedModalProject.title}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeModal();
                  }}
                  aria-label="Close modal"
                  title="Close (or press Esc)"
                  className="p-2 rounded-xl dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-700 hover:text-white hover:bg-rose-600 dark:hover:bg-rose-600 dark:border-[#1F2937] border-slate-200 border transition-all cursor-pointer shadow-sm group"
                >
                  <X className="w-5 h-5 group-hover:scale-110 transition-transform text-rose-500 group-hover:text-white" />
                </button>
              </div>

              {/* Modal Banner Image */}
              <div className="relative aspect-[16/9] w-full bg-[#0B1020] dark:border-[#1F2937] border-slate-200 border-b overflow-hidden shrink-0">
                <img
                  src={selectedModalProject.image}
                  alt={selectedModalProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-blue-600 dark:bg-[#2563EB] text-white shadow-md">
                    {selectedModalProject.category}
                  </span>
                  {selectedModalProject.period && (
                    <span className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#0B1020]/90 text-white backdrop-blur-md border dark:border-[#1F2937] border-slate-700">
                      {selectedModalProject.period}
                    </span>
                  )}
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Title & Category Header */}
                <div>
                  <h3 id="modal-project-title" className="font-display text-2xl sm:text-3xl font-black dark:text-[#F8FAFC] text-slate-900 leading-tight">
                    {selectedModalProject.title}
                  </h3>
                  <p className="text-sm dark:text-[#94A3B8] text-slate-700 mt-2 leading-relaxed font-normal">
                    {selectedModalProject.longDescription || selectedModalProject.description}
                  </p>
                </div>

                {/* Case Study Grid: Problem & Architecture */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedModalProject.problemStatement && (
                    <div className="p-4 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border">
                      <div className="flex items-center gap-2 mb-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                        <Target className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        <span>The Problem</span>
                      </div>
                      <p className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 leading-relaxed font-normal">
                        {selectedModalProject.problemStatement}
                      </p>
                    </div>
                  )}

                  {selectedModalProject.solutionArchitecture && (
                    <div className="p-4 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border">
                      <div className="flex items-center gap-2 mb-2 text-blue-600 dark:text-[#06B6D4] font-bold text-xs uppercase tracking-wider">
                        <Cpu className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                        <span>Solution & Architecture</span>
                      </div>
                      <p className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 leading-relaxed font-normal">
                        {selectedModalProject.solutionArchitecture}
                      </p>
                    </div>
                  )}
                </div>

                {/* Role / Leadership */}
                {selectedModalProject.myRole && (
                  <div className="p-4 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border flex items-start gap-3">
                    <UserCheck className="w-5 h-5 text-blue-600 dark:text-[#06B6D4] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-[#06B6D4] mb-1">
                        My Engineering Role
                      </h4>
                      <p className="text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 font-normal">
                        {selectedModalProject.myRole}
                      </p>
                    </div>
                  </div>
                )}

                {/* Key Outcomes / Metrics */}
                {selectedModalProject.keyOutcomes && selectedModalProject.keyOutcomes.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-[#06B6D4] mb-3 flex items-center gap-1.5 font-display">
                      <Trophy className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                      <span>Key Measurable Outcomes</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedModalProject.keyOutcomes.map((outcome, i) => (
                        <div 
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-lg dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border text-xs sm:text-sm dark:text-[#94A3B8] text-slate-800 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-[#06B6D4] shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Technical Highlights */}
                {selectedModalProject.highlights && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider dark:text-[#94A3B8] text-slate-700 mb-3">
                      Architectural Highlights & Implementation
                    </h4>
                    <div className="space-y-2">
                      {selectedModalProject.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm dark:text-[#94A3B8] text-slate-700 font-normal">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-[#06B6D4] mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider dark:text-[#94A3B8] text-slate-700 mb-2.5 font-display">
                    Technologies & Frameworks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedModalProject.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs rounded-lg dark:bg-[#0B1020] bg-blue-50 dark:border-[#1F2937] border-blue-200 border text-blue-700 dark:text-[#06B6D4] font-mono font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Working Video Demo Embed */}
                {selectedModalProject.video && (
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 flex items-center gap-1.5 font-display">
                        <Play className="w-3.5 h-3.5 fill-current text-red-600 dark:text-red-400" />
                        <span>Working Project Video Demonstration</span>
                      </h4>
                      <a
                        href={selectedModalProject.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 dark:text-[#06B6D4] hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>Open on Drive</span>
                        <ExternalLink className="w-3 h-3 text-blue-600 dark:text-[#06B6D4]" />
                      </a>
                    </div>
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-[#0B1020] dark:border-[#1F2937] border-slate-300 border shadow-xl">
                      <iframe
                        src="https://drive.google.com/file/d/1Ep-j5x89prbVUvlOyEvRXBZMslkdbedh/preview"
                        title="Automatic Solar Tracking Device Video Demonstration"
                        className="w-full h-full border-0"
                        allow="autoplay"
                      />
                    </div>
                  </div>
                )}

                {/* Action Links & Back Button */}
                <div className="pt-4 dark:border-[#1F2937] border-slate-200 border-t flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedModalProject.video && (
                      <a
                        href={selectedModalProject.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 transition-all hover:scale-105 active:scale-95"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Watch Video (Drive)</span>
                      </a>
                    )}
                    {selectedModalProject.github && (
                      <a
                        href={selectedModalProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-100 hover:bg-slate-200 dark:hover:bg-[#1F2937] dark:text-[#F8FAFC] text-slate-800 text-xs font-semibold dark:border-[#1F2937] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 transition-colors"
                      >
                        <Github className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                        <span>View GitHub Repository</span>
                      </a>
                    )}
                    {selectedModalProject.live && (
                      <a
                        href={selectedModalProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-md shadow-blue-500/25 dark:shadow-[#2563EB]/25 transition-colors border border-blue-500/40 dark:border-[#2563EB]/50"
                      >
                        <ExternalLink className="w-4 h-4 text-white" />
                        <span>Open Live Application</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeModal();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-100 hover:bg-slate-200 dark:hover:bg-[#1F2937] text-slate-700 dark:text-[#94A3B8] hover:text-blue-600 dark:hover:text-[#06B6D4] text-xs font-semibold transition-colors cursor-pointer dark:border-[#1F2937] border-slate-300 border"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Projects</span>
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      </div>
    </section>
  );
};