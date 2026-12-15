import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Command, 
  FileText, 
  FolderGit2, 
  Briefcase, 
  GraduationCap, 
  Wrench, 
  Mail, 
  Linkedin, 
  Github, 
  Sun, 
  Moon, 
  ArrowRight,
  Play,
  X
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolio';

interface CommandItem {
  id: string;
  label: string;
  category: 'Navigation' | 'Actions' | 'Social';
  icon: React.ReactNode;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const commands: CommandItem[] = [
    {
      id: 'resume',
      label: 'Download Resume (Official PDF)',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-[#06B6D4]" />,
      hint: 'PDF',
      action: () => {
        onClose();
        const a = document.createElement('a');
        a.href = personalInfo.resumePath;
        a.download = 'Vamshi_Chandra_Resume.pdf';
        a.target = '_blank';
        a.click();
      },
    },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      category: 'Actions',
      icon: theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-600" />,
      hint: 'Toggle',
      action: () => {
        toggleTheme();
        onClose();
      },
    },
    {
      id: 'projects',
      label: 'Jump to Flagship Projects',
      category: 'Navigation',
      icon: <FolderGit2 className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />,
      hint: '02',
      action: () => scrollTo('projects'),
    },
    {
      id: 'solar-video',
      label: 'Watch Solar Tracker Demo Video',
      category: 'Actions',
      icon: <Play className="w-4 h-4 text-red-500" />,
      hint: 'Google Drive',
      action: () => {
        onClose();
        window.open('https://drive.google.com/file/d/1Ep-j5x89prbVUvlOyEvRXBZMslkdbedh/view?usp=sharing', '_blank');
      },
    },
    {
      id: 'internships',
      label: 'Jump to Internships & Experience',
      category: 'Navigation',
      icon: <Briefcase className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />,
      hint: '03',
      action: () => scrollTo('internships'),
    },
    {
      id: 'skills',
      label: 'Jump to Technical Skills & Stack',
      category: 'Navigation',
      icon: <Wrench className="w-4 h-4 text-amber-400" />,
      hint: '04',
      action: () => scrollTo('skills'),
    },
    {
      id: 'education',
      label: 'Jump to Education & CGPA (8.94)',
      category: 'Navigation',
      icon: <GraduationCap className="w-4 h-4 text-blue-600 dark:text-[#06B6D4]" />,
      hint: '05',
      action: () => scrollTo('education'),
    },
    {
      id: 'contact',
      label: 'Jump to Contact Channels',
      category: 'Navigation',
      icon: <Mail className="w-4 h-4 text-[#06B6D4]" />,
      hint: '10',
      action: () => scrollTo('contact'),
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn Profile',
      category: 'Social',
      icon: <Linkedin className="w-4 h-4 text-[#06B6D4]" />,
      hint: 'External',
      action: () => {
        onClose();
        window.open(personalInfo.linkedin, '_blank');
      },
    },
    {
      id: 'github',
      label: 'Open GitHub Profile',
      category: 'Social',
      icon: <Github className="w-4 h-4 text-[#06B6D4]" />,
      hint: 'External',
      action: () => {
        onClose();
        window.open(personalInfo.github, '_blank');
      },
    },
    {
      id: 'email',
      label: 'Compose Direct Email',
      category: 'Social',
      icon: <Mail className="w-4 h-4 text-rose-400" />,
      hint: 'Email',
      action: () => {
        onClose();
        window.location.href = `mailto:${personalInfo.email}`;
      },
    },
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase()) ||
    (cmd.hint && cmd.hint.toLowerCase().includes(query.toLowerCase()))
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (filteredCommands.length || 1)) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-xl dark:bg-[#111827] bg-white rounded-2xl dark:border-[#1F2937] border-slate-200 border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 dark:border-[#1F2937] border-slate-200 border-b gap-3 dark:bg-[#0B1020] bg-slate-50">
          <Search className="w-5 h-5 text-[#06B6D4] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, project, or section... (e.g. 'resume', 'video', 'skills')"
            className="w-full bg-transparent text-sm dark:text-[#F8FAFC] text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-[#F8FAFC]"
          >
            <X className="w-4 h-4 text-[#06B6D4]" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y dark:divide-[#1F2937]/50 divide-slate-100">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-xs dark:text-[#94A3B8] text-slate-500">
              No matching actions found for "{query}".
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors text-left ${
                    isSelected
                      ? 'dark:bg-[#2563EB]/20 bg-blue-50 text-blue-700 dark:text-[#06B6D4] border border-blue-200 dark:border-[#2563EB]/40'
                      : 'dark:text-[#94A3B8] text-slate-700 hover:bg-slate-50 dark:hover:bg-[#0B1020] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg dark:bg-[#0B1020] bg-slate-100 dark:border-[#1F2937] border-slate-200 border shrink-0">
                      {cmd.icon}
                    </div>
                    <span>{cmd.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {cmd.hint && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded dark:bg-[#0B1020] bg-slate-100 dark:text-[#94A3B8] text-slate-500 dark:border-[#1F2937] border-slate-200 border">
                        {cmd.hint}
                      </span>
                    )}
                    <ArrowRight className={`w-3.5 h-3.5 text-[#06B6D4] transition-transform ${isSelected ? 'translate-x-0.5 opacity-100' : 'opacity-0'}`} />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 dark:bg-[#0B1020] bg-slate-50 dark:border-[#1F2937] border-slate-200 border-t flex items-center justify-between text-[11px] dark:text-[#94A3B8] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-mono dark:bg-[#111827] bg-white px-1.5 py-0.5 rounded text-[10px] text-[#06B6D4] dark:border-[#1F2937] border-slate-200 border">↑↓</span>
            <span>Navigate</span>
            <span className="font-mono dark:bg-[#111827] bg-white px-1.5 py-0.5 rounded text-[10px] text-[#06B6D4] dark:border-[#1F2937] border-slate-200 border ml-2">↵</span>
            <span>Select</span>
          </div>
          <div className="flex items-center gap-1">
            <Command className="w-3 h-3 text-[#06B6D4]" />
            <span>Esc to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
