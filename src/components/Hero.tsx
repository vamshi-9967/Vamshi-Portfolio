import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  Globe, 
  CodeXml, 
  Layers, 
  Briefcase, 
  Award,
  Sparkles,
  Bot,
  Play,
  Download,
  GraduationCap
} from 'lucide-react';
import { personalInfo, heroStats, techStackBadges, projectsData } from '../data/portfolio';
import { Card3D } from './Card3D';

const STAT_ICONS: Record<string, React.ReactNode> = {
  projects: <CodeXml className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />,
  tech: <Layers className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />,
  internships: <Briefcase className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />,
  certifications: <Award className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />,
};

interface HeroProps {
  onSelectProject?: (project: typeof projectsData[0]) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectProject }) => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  // Rotating target roles cycler
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = personalInfo.targetRoles && personalInfo.targetRoles.length > 0 
    ? personalInfo.targetRoles 
    : [personalInfo.title];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);

    setGlare({
      x: (mouseX / rect.width) * 100,
      y: (mouseY / rect.height) * 100,
      opacity: 0.35,
    });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 2);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden dark:bg-[#0B1020] bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Hero Layout: 3 Columns (Bio | Centerpiece | Stats) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* Left Column: Greeting, Title, Rotating Role, Bio, Buttons, Socials (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-5 text-left order-2 lg:order-1">
            {/* Small Greeting Label Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-blue-700 dark:text-[#06B6D4] dark:bg-[#111827] bg-blue-50 dark:border-[#1F2937] border-blue-200 border backdrop-blur-sm shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4] animate-pulse" />
              <span>{personalInfo.greeting}</span>
            </motion.div>

            {/* Main Name Heading with Gradient highlights */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-[-0.03em] dark:text-[#F8FAFC] text-slate-900 leading-[1.15]"
            >
              Vuddemarri <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 dark:from-[#2563EB] dark:via-[#3B82F6] dark:to-[#0EA5E9]">
                Chandra Vamshi
              </span>
            </motion.h1>

            {/* Dynamic Rotating Role Reveal */}
            <div className="h-8 flex items-center overflow-hidden">
              <span className="text-sm sm:text-base font-bold dark:text-[#94A3B8] text-slate-700 mr-2">
                Specializing as:
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-extrabold text-blue-600 dark:text-[#06B6D4] font-mono"
                >
                  <span>{roles[roleIndex]}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-[#06B6D4] animate-ping" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* High-Contrast Clear Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="dark:text-[#94A3B8] text-slate-700 text-sm sm:text-base font-normal leading-relaxed max-w-lg"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* Clear CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto"
            >
              {/* Primary Main Button */}
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-lg shadow-blue-500/25 dark:shadow-[#2563EB]/30 hover:scale-[1.03] active:scale-[0.98] border border-blue-500/40 dark:border-[#2563EB]/50 cursor-pointer overflow-hidden"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span>View Flagship Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary Button */}
              <a
                href={personalInfo.resumePath}
                download="Vamshi_Chandra_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl dark:bg-[#111827] bg-white dark:text-[#F8FAFC] text-slate-900 hover:text-blue-600 dark:hover:text-[#06B6D4] font-semibold text-xs sm:text-sm dark:border-[#1F2937] border-slate-300 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 hover:shadow-md transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />
                <span>Download CV</span>
              </a>

              {/* Tertiary: Contact */}
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl dark:bg-[#111827] bg-white dark:hover:bg-[#1F2937] hover:bg-slate-50 dark:text-[#94A3B8] text-slate-800 hover:text-blue-600 dark:hover:text-[#F8FAFC] font-semibold text-xs sm:text-sm dark:border-[#1F2937] border-slate-300 border transition-all cursor-pointer shadow-sm"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                <span>Contact</span>
              </button>
            </motion.div>

            {/* Social Profile Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-3 pt-2 dark:text-[#94A3B8] text-slate-700"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl dark:bg-[#111827] bg-white hover:bg-slate-50 dark:hover:bg-[#1F2937] text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] dark:border-[#1F2937] border-slate-300 border transition-all hover:scale-110 shadow-sm"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl dark:bg-[#111827] bg-white hover:bg-slate-50 dark:hover:bg-[#1F2937] text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] dark:border-[#1F2937] border-slate-300 border transition-all hover:scale-110 shadow-sm"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl dark:bg-[#111827] bg-white hover:bg-slate-50 dark:hover:bg-[#1F2937] text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] dark:border-[#1F2937] border-slate-300 border transition-all hover:scale-110 shadow-sm"
                title="Email Me"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl dark:bg-[#111827] bg-white hover:bg-slate-50 dark:hover:bg-[#1F2937] text-slate-700 dark:text-[#06B6D4] hover:text-blue-600 dark:hover:text-[#F8FAFC] dark:border-[#1F2937] border-slate-300 border transition-all hover:scale-110 shadow-sm"
                title="Code Repositories"
                aria-label="Code Repositories"
              >
                <Globe className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Center Column: Interactive 3D Hero Portrait Centerpiece (Col span 4) */}
          <div className="lg:col-span-4 flex items-center justify-center order-1 lg:order-2">
            <motion.div
              ref={portraitRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-64 sm:w-72 lg:w-80 aspect-[4/5] rounded-3xl cursor-pointer perspective-1000 group"
            >
              {/* Deep ambient 3D halo aura (borderless) */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], opacity: [0.65, 0.9, 0.65] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(-25px)' }}
                className="absolute -inset-4 bg-gradient-to-tr from-[#2563EB]/30 via-[#3B82F6]/20 to-[#0EA5E9]/35 rounded-full blur-3xl pointer-events-none"
              />

              {/* Secondary subtle top-right cyan ambient accent */}
              <div
                style={{ transform: 'translateZ(-15px)' }}
                className="absolute -top-6 -right-6 w-36 h-36 bg-[#0EA5E9]/25 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none"
              />

              {/* Portrait Image Container — Clean Borderless 3D Floating Frame */}
              <div 
                className="relative w-full h-full rounded-3xl overflow-hidden dark:bg-[#0B1020] bg-slate-100 shadow-[0_25px_60px_-15px_rgba(37,99,235,0.45)] dark:shadow-[0_30px_70px_-15px_rgba(14,165,233,0.35)] flex items-center justify-center"
                style={{ transform: 'translateZ(20px)' }}
              >
                <img
                  src={personalInfo.portraitImage}
                  alt={`${personalInfo.fullName} — ${personalInfo.title}`}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                {/* Subtle diagonal studio light-sweep on hover */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                {/* Dynamic Cursor Specular Glare Layer */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    opacity: glare.opacity,
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.32), transparent 58%)`,
                  }}
                />

                {/* Subtle soft edge feather at very bottom */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t dark:from-[#0B1020]/55 from-slate-900/20 to-transparent pointer-events-none" />
              </div>

              {/* 3D Floating Badge 1: AI & ML (Rendered in foreground plane) */}
              {/* <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(55px)' }}
                className="absolute -top-3 -right-3 z-30 px-3 py-1.5 rounded-xl dark:bg-[#111827]/95 bg-white/95 dark:border-[#1F2937] border-blue-200 border backdrop-blur-md shadow-lg shadow-blue-500/20 dark:shadow-[#2563EB]/25 flex items-center gap-1.5 text-[11px] font-bold text-blue-700 dark:text-[#06B6D4]"
              >
                <Bot className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                <span>AI & ML</span>
              </motion.div> */}

              {/* 3D Floating Badge 2: Full-Stack (Rendered in foreground plane) */}
              {/* <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(50px)' }}
                className="absolute -bottom-3 -left-3 z-30 px-3 py-1.5 rounded-xl dark:bg-[#111827]/95 bg-white/95 dark:border-[#1F2937] border-blue-200 border backdrop-blur-md shadow-lg shadow-blue-500/20 dark:shadow-[#06B6D4]/25 flex items-center gap-1.5 text-[11px] font-bold text-blue-700 dark:text-[#06B6D4]"
              >
                <CodeXml className="w-3.5 h-3.5 text-blue-600 dark:text-[#06B6D4]" />
                <span>Full-Stack</span>
              </motion.div> */}

              {/* 3D Floating Badge 3: 8.94 CGPA (Rendered in foreground plane) */}
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(45px)' }}
                className="absolute top-1/2 -left-4 z-30 px-2.5 py-1 rounded-xl dark:bg-[#111827]/95 bg-white/95 dark:border-[#1F2937] border-slate-200 border backdrop-blur-md shadow-lg flex items-center gap-1 text-[10px] font-bold text-blue-700 dark:text-[#06B6D4]"
              >
                <GraduationCap className="w-3 h-3 text-blue-600 dark:text-[#06B6D4]" />
                <span>8.94 CGPA</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: 4 Factually Verified Metric Cards (Col span 3) */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 order-3">
            {heroStats.map((stat) => (
              <Card3D
                key={stat.id}
                intensity={12}
                depth={25}
                className="w-full"
              >
                <div className="dark:bg-[#111827] bg-blue-50/40 hover:bg-blue-50/70 dark:hover:bg-[#1F2937]/50 rounded-2xl p-4 dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/40 transition-all duration-200 shadow-md group">
                  <div className="flex items-center gap-3">
                    <div 
                      className="p-2.5 rounded-xl dark:bg-[#0B1020] bg-white dark:border-[#1F2937] border-slate-300 border group-hover:border-blue-500 dark:group-hover:border-[#2563EB]/40 transition-colors shadow-xs"
                      style={{ transform: 'translateZ(20px)' }}
                    >
                      {STAT_ICONS[stat.id] || <Award className="w-5 h-5 text-blue-600 dark:text-[#06B6D4]" />}
                    </div>
                    <div style={{ transform: 'translateZ(15px)' }}>
                      <div className="font-display text-2xl font-black dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors">
                        {stat.value}
                      </div>
                      <div className="text-xs font-semibold dark:text-[#94A3B8] text-slate-700">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>

        </div>

        {/* Lower Row: Tech Stack & Featured Projects Gallery */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tech Stack Bar (Col span 5) */}
          <div className="lg:col-span-5 dark:bg-[#111827] bg-white rounded-2xl p-5 dark:border-[#1F2937] border-slate-200 border shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-wider dark:text-[#94A3B8] text-slate-800 uppercase flex items-center gap-1.5 font-display">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#06B6D4]" />
                Verified Tech Stack
              </span>
              <button
                onClick={() => scrollToSection('skills')}
                className="text-xs font-semibold text-blue-600 dark:text-[#06B6D4] hover:underline transition-colors cursor-pointer"
              >
                All skills
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
              {techStackBadges.map((tech) => (
                <Card3D
                  key={tech.name}
                  intensity={14}
                  className="w-full h-full"
                >
                  <div className="flex flex-col items-center justify-center p-2.5 rounded-xl dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border hover:border-blue-400 dark:hover:border-[#2563EB]/50 dark:hover:bg-[#111827] hover:bg-slate-100 transition-all duration-200 group cursor-default shadow-sm h-full">
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      style={{ transform: 'translateZ(15px)' }}
                      className={`w-7 h-7 object-contain mb-1.5 transition-transform duration-200 group-hover:scale-110 drop-shadow-md ${tech.name === 'Vercel' ? 'dark:invert' : ''}`}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%232563EB" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>';
                      }}
                    />
                    <span 
                      style={{ transform: 'translateZ(10px)' }}
                      className="text-[10px] sm:text-[11px] font-semibold dark:text-[#94A3B8] text-slate-800 group-hover:text-blue-600 dark:group-hover:text-[#F8FAFC] transition-colors text-center leading-tight"
                    >
                      {tech.name}
                    </span>
                  </div>
                </Card3D>
              ))}
            </div>
          </div>

          {/* Featured Projects Gallery (Col span 7) */}
          <div className="lg:col-span-7 dark:bg-[#111827] bg-blue-50/40 rounded-2xl p-5 dark:border-[#1F2937] border-slate-300 border shadow-md relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-wider dark:text-[#94A3B8] text-slate-800 uppercase flex items-center gap-1.5 font-display">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#2563EB]" />
                Featured Flagship Projects
              </span>
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-[#06B6D4] hover:underline transition-colors cursor-pointer"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuredProjects.map((project) => (
                <Card3D
                  key={project.id}
                  intensity={10}
                  depth={20}
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="w-full h-full cursor-pointer"
                >
                  <div className="dark:bg-[#0B1020] bg-white rounded-xl p-3 dark:border-[#1F2937] border-slate-300 border hover:border-blue-500 dark:hover:border-[#2563EB]/50 dark:hover:bg-[#111827] hover:bg-slate-50 transition-all duration-200 flex flex-col justify-between h-full group shadow-xs">
                    <div>
                      {/* Thumbnail */}
                      <div 
                        className="relative aspect-[16/10] rounded-lg overflow-hidden mb-2.5 bg-[#0B1020] dark:border-[#1F2937] border-slate-200 border"
                        style={{ transform: 'translateZ(20px)' }}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                        <div className="absolute top-1.5 left-1.5">
                          <span className="px-2 py-0.5 text-[9px] font-semibold rounded-md bg-blue-600 dark:bg-[#2563EB] text-white backdrop-blur-sm shadow">
                            {project.category}
                          </span>
                        </div>
                        {project.video ? (
                          <div className="absolute top-1.5 right-1.5">
                            <span className="px-2 py-0.5 text-[9px] font-bold rounded-md bg-red-600 text-white shadow-md flex items-center gap-1 backdrop-blur-sm">
                              <Play className="w-2 h-2 fill-current" />
                              <span>Working Demo</span>
                            </span>
                          </div>
                        ) : null}
                      </div>

                      {/* Title */}
                      <h3 
                        style={{ transform: 'translateZ(15px)' }}
                        className="text-sm font-bold dark:text-[#F8FAFC] text-slate-900 group-hover:text-blue-600 dark:group-hover:text-[#06B6D4] transition-colors truncate"
                      >
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p 
                        style={{ transform: 'translateZ(10px)' }}
                        className="text-[11px] dark:text-[#94A3B8] text-slate-700 mt-1 line-clamp-2 leading-relaxed font-normal"
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Footer Actions */}
                    <div 
                      style={{ transform: 'translateZ(12px)' }}
                      className="mt-3 pt-2 dark:border-[#1F2937] border-slate-200 border-t flex items-center justify-between"
                    >
                      {project.video ? (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-600/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 text-[10px] font-semibold transition-all hover:scale-105"
                          title="Open Working Project Video (Google Drive)"
                        >
                          <Play className="w-2.5 h-2.5 fill-current" />
                          <span>Watch Demo</span>
                        </a>
                      ) : (
                        <span className="text-[10px] dark:text-[#94A3B8] text-slate-600 font-medium">Case study</span>
                      )}
                      
                      <div className="flex items-center gap-1 text-[10px] text-blue-600 dark:text-[#06B6D4] font-semibold">
                        <span>Details</span>
                        <div className="p-1 rounded-md dark:bg-[#111827] bg-slate-200 group-hover:bg-blue-600 dark:group-hover:bg-[#2563EB] group-hover:text-white dark:text-[#94A3B8] text-slate-700 transition-colors">
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card3D>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
